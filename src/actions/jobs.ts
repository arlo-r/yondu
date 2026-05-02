"use server";
import { getSessionUser } from "@/lib/auth-utils";
import { getTranslations } from "next-intl/server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
// --- Types ---
export type ActionResponse<T> = {
  data: T | null;
  error: string | null;
};

// --- Schemas ---
const jobMatchAnalysisSchema = z.object({
  job_info: z.object({
    companyName: z.string().min(1, "Company name is required"),
    jobTitle: z.string().min(1, "Job title is required"),
    location: z.string().min(1, "Location is required"),
    workType: z.enum(["remote", "hybrid", "onsite", "unknown"]),
  }),
  analysis: z.object({
    match_score: z.number().min(0).max(100),
    language_status: z.string(),
    summary: z.string(),
    strengths: z.array(z.string()),
    gaps: z.array(z.string()),
    missing_critical_keywords: z.array(z.string()),
  }),
  action_plan: z.object({
    resume_headline_suggestion: z.string(),
    top_adjustment: z.string(),
    interview_tip: z.string(),
  }),
});

const AddJobSchema = z.object({
  title: z.string().min(3, "must be between 3 to 50 chars").max(50),
  company_name: z.string().optional(),
  location: z.string().optional(),
  remote_type: z.string().optional(),
  platform: z.string().min(3, "must be between 3 to 50 chars").max(50),
  status: z.string().optional(),
  applied_at: z.string().min(3, "must be between 3 to 50 chars").max(50),
  salary_range: z.string().optional(),
  notes: z.string().optional(),
  resume_id: z.string().min(3, "must be between 3 to 50 chars").max(50),
  job_description: z.string().optional(),
  analysis: jobMatchAnalysisSchema.optional(),
});

const UpdateJobSchema = z.object({
  status: z.string().min(1),
  notes: z.string().optional(),
});

const optionalStringSchema = z.preprocess(
  (value) => (value === null ? undefined : value),
  z.string().optional(),
);

const JobSchema = z.object({
  id: z.string().min(1),
  title: z.string(),
  company_name: z.string(),
  location: optionalStringSchema,
  remote_type: optionalStringSchema,
  platform: optionalStringSchema,
  status: z.string(),
  applied_at: z.string(),
  updated_at: z.string(),
  interview_date: optionalStringSchema,
  rejection_date: optionalStringSchema,
  salary_range: optionalStringSchema,
  notes: optionalStringSchema,
  job_description: optionalStringSchema,
  analysis: jobMatchAnalysisSchema.optional().nullable(),
  user_id: z.string(),
  resume_id: z.string(),
});

const JobListItemSchema = z.object({
  id: z.string().min(1),
  title: z.string(),
  company_name: z.string(),
  location: z.string(),
  remote_type: z.string(),
  platform: z.string(),
  status: z.string(),
  applied_at: z.string(),
  updated_at: z.string(),
});

const FiltersSchema = z
  .object({
    search: z.string().optional(),
    platform: z.string().optional(),
    status: z.string().optional(),
    resume: z.string().optional(),
    type: z.string().optional(),
  })
  .optional();

const PaginationSchema = z.object({
  page: z.number().int().min(1),
  pageSize: z.number().int().min(1).max(100),
});

const IdSchema = z.string().min(1);

export type JobType = z.infer<typeof JobSchema>;

// --- Actions ---

export async function addJobAction(
  rawData: z.infer<typeof AddJobSchema>,
): Promise<ActionResponse<boolean>> {
  const { user, supabase } = await getSessionUser();
  const t = await getTranslations("Common.errors");

  const validated = AddJobSchema.safeParse(rawData);
  if (!validated.success) return { data: null, error: validated.error.message };

  try {
    const { error: dbError } = await supabase.from("job").insert({
      ...validated.data,
      user_id: user.id,
    });

    if (dbError) {
      throw dbError;
    }

    revalidatePath("/jobs");
    return { data: true, error: null };
  } catch (err) {
    console.error("Unexpected Error:", err);
    return { data: null, error: t("unexpectedError") };
  }
}

export async function getJobsAction(
  page: number = 1,
  pageSize: number = 16,
  filters?: {
    search?: string;
    platform?: string;
    status?: string;
    resume?: string;
    type?: string;
  },
) {
  const t = await getTranslations("Common.errors");
  const parsedPagination = PaginationSchema.safeParse({ page, pageSize });
  const parsedFilters = FiltersSchema.safeParse(filters);

  if (!parsedPagination.success || !parsedFilters.success) {
    return { data: null, error: t("invalidData") };
  }

  const validatedPage = parsedPagination.data.page;
  const validatedPageSize = parsedPagination.data.pageSize;
  const validatedFilters = parsedFilters.data;

  try {
    const { user, supabase } = await getSessionUser();

    const from = (validatedPage - 1) * validatedPageSize;
    const to = from + validatedPageSize - 1;

    let query = supabase
      .from("job")
      .select(
        "id,title,company_name,location,remote_type,platform,status,applied_at,updated_at",
        { count: "exact" },
      )
      .eq("user_id", user.id);
    if (validatedFilters?.search) {
      query = query.or(
        `title.ilike.%${validatedFilters.search}%,company_name.ilike.%${validatedFilters.search}%`,
      );
    }

    if (validatedFilters?.platform && validatedFilters.platform !== "all") {
      query = query.eq("platform", validatedFilters.platform);
    }

    if (validatedFilters?.status && validatedFilters.status !== "all") {
      query = query.eq("status", validatedFilters.status);
    }

    if (validatedFilters?.resume && validatedFilters.resume !== "all") {
      query = query.eq("resume_id", validatedFilters.resume);
    }

    if (validatedFilters?.type && validatedFilters.type !== "all") {
      query = query.eq("remote_type", validatedFilters.type);
    }

    const {
      data: jobs,
      count,
      error,
    } = await query.order("created_at", { ascending: false }).range(from, to);

    if (error) throw error;
    const parsedJobs = z.array(JobListItemSchema).safeParse(jobs ?? []);
    if (!parsedJobs.success) {
      return { data: null, error: t("invalidData") };
    }
    const totalCount = count || 0;

    return {
      data: {
        jobs,
        totalPages: Math.ceil(totalCount / validatedPageSize),
        currentPage: validatedPage,
        totalCount,
      },
      error: null,
    };
  } catch (err) {
    console.error("Unexpected Error:", err);
    return { data: null, error: t("fetchError") };
  }
}

export async function removeJobAction(
  id: string,
): Promise<ActionResponse<string>> {
  const t = await getTranslations("Common.errors");
  const parsedId = IdSchema.safeParse(id);
  if (!parsedId.success) {
    return { data: null, error: t("invalidData") };
  }

  try {
    const { user, supabase } = await getSessionUser();

    const { error } = await supabase
      .from("job")
      .delete()
      .eq("user_id", user.id)
      .eq("id", parsedId.data);

    if (error) throw error;

    revalidatePath("/jobs");
    return { data: "deleted", error: null };
  } catch {
    return { data: null, error: t("deleteError") };
  }
}

export async function getJobAction(
  id: string,
): Promise<ActionResponse<JobType>> {
  const t = await getTranslations("Common.errors");
  const parsedId = IdSchema.safeParse(id);
  if (!parsedId.success) {
    return { data: null, error: t("invalidData") };
  }

  try {
    const { user, supabase } = await getSessionUser();

    const { data, error } = await supabase
      .from("job")
      .select()
      .eq("user_id", user.id)
      .eq("id", parsedId.data)
      .single();

    if (error) throw error;
    const parsedJob = JobSchema.safeParse(data);
    if (!parsedJob.success) {
      return { data: null, error: t("invalidData") };
    }

    return { data: parsedJob.data, error: null };
  } catch (err) {
    console.error("Unexpected Error:", err);
    return { data: null, error: t("unexpectedError") };
  }
}

export async function updateJobAction(
  id: string,
  data: z.infer<typeof UpdateJobSchema>,
): Promise<ActionResponse<boolean>> {
  const t = await getTranslations("Common.errors");
  const parsedId = IdSchema.safeParse(id);
  const parsedData = UpdateJobSchema.safeParse(data);
  if (!parsedId.success || !parsedData.success) {
    return { data: null, error: t("invalidData") };
  }

  try {
    const { user, supabase } = await getSessionUser();

    const { error } = await supabase
      .from("job")
      .update(parsedData.data)
      .eq("user_id", user.id)
      .eq("id", parsedId.data);
    if (error) throw error;
    return { data: true, error: null };
  } catch (err) {
    console.error("Unexpected Error:", err);
    return { data: null, error: t("unexpectedError") };
  }
}
