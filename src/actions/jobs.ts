"use server";
import { getSessionUser } from "@/lib/auth-utils";
import { getTranslations } from "next-intl/server";
import { revalidatePath } from "next/cache";
import {JobMatchAnalysisType} from "./analyze-job"
import { z } from "zod";
// --- Types ---
export type ActionResponse<T> = {
  data: T | null;
  error: string | null;
};

export type JobType = {
  id: string;
  title: string;
  company_name: string;
  location?: string;
  remote_type?: string;
  platform?: string;
  status: string;
  applied_at: string;
  updated_at: string;
  interview_date: string;
  rejection_date: string;
  salary_range?: string;
  notes?: string;
  job_description?: string;
  analysis?: JobMatchAnalysisType;
  user_id: string;
  resume_id: string;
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

  try {
    const { user, supabase } = await getSessionUser();

    const from = (page - 1) * pageSize;
    const to = from + pageSize - 1;

    let query = supabase
      .from("job")
      .select(
        "id,title,company_name,location,remote_type,platform,status,applied_at,updated_at",
        { count: "exact" },
      )
      .eq("user_id", user.id);
    if (filters?.search) {
      query = query.or(
        `title.ilike.%${filters.search}%,company_name.ilike.%${filters.search}%`,
      );
    }

    if (filters?.platform && filters.platform !== "all") {
      query = query.eq("platform", filters.platform);
    }

    if (filters?.status && filters.status !== "all") {
      query = query.eq("status", filters.status);
    }

    if (filters?.resume && filters.resume !== "all") {
      query = query.eq("resume_id", filters.resume);
    }

    if (filters?.type && filters.type !== "all") {
      query = query.eq("remote_type", filters.type);
    }

    const {
      data: jobs,
      count,
      error,
    } = await query.order("created_at", { ascending: false }).range(from, to);

    if (error) throw error;
    const totalCount = count || 0;

    return {
      data: {
        jobs,
        totalPages: Math.ceil(totalCount / pageSize),
        currentPage: page,
        totalCount,
      },
      error: null,
    };
  } catch (err) {
    console.error("Unexpected Error:", err);
    return { data: null, error: t("fetchError") };
  }
}

export async function removeJobAction(id: string): Promise<ActionResponse<string>> {
  const t = await getTranslations("Common.errors");
  try {
    const { user, supabase } = await getSessionUser();

    const { error } = await supabase
      .from("job")
      .delete()
      .eq("user_id", user.id)
      .eq("id", id);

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
  try {
    const { user, supabase } = await getSessionUser();

    const { data, error } = await supabase
      .from("job")
      .select()
      .eq("user_id", user.id)
      .eq("id", id)
      .single();

    if (error) throw error;
    return { data, error: null };
  } catch (err) {
    console.error("Unexpected Error:", err);
    return { data: null, error: t("unexpectedError") };
  }
}
