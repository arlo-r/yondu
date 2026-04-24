"use server";
import { getSessionUser } from "@/lib/auth-utils";
import { getTranslations } from "next-intl/server";
import { z } from "zod";
import { revalidatePath } from "next/cache";
import { ResumeAnalysisData } from "./analyze";

// --- Types ---
export type ActionResponse<T> = {
  data: T | null;
  error: string | null;
};

export type Resume = {
  id: string;
  name: string;
  file_name: string;
  analysis: ResumeAnalysisData;
  created_at: string;
  updated_at: string;
  user_id: string;
};

// --- Schemas ---
const ResumeAnalysisSchema = z
  .object({
    candidate_name: z.string().default("Unknown"),
    detected_role: z.string().default("Not Specified"),
    professional_summary: z.string().optional(),
    ats_score: z.number().min(0).max(100).default(0),
    skills: z
      .object({
        hard_skills: z.array(z.string()).default([]),
        soft_skills: z.array(z.string()).default([]),
      })
      .default({ hard_skills: [], soft_skills: [] }),
    work_experience: z
      .array(
        z.object({
          title: z.string(),
          company: z.string().optional(),
          duration: z.string().optional(),
          achievements: z.array(z.string()).default([]),
        }),
      )
      .default([]),
    education: z.array(z.any()).default([]),
    analysis: z
      .object({
        strengths: z.array(z.string()).default([]),
        areas_to_improve: z.array(z.string()).default([]),
      })
      .default({ strengths: [], areas_to_improve: [] }),
    ai_recommendations: z.array(z.string()).default([]),
  })
  .passthrough();

const ResumeSchema = z.object({
  name: z.string().min(3, "title must be between 3 to 50 chars").max(50),
  file_name: z.string(),
  analysis: ResumeAnalysisSchema,
});

// --- Actions ---

export async function addResume(rawData: {
  name: string;
  file_name: string;
  analysis?: ResumeAnalysisData;
}): Promise<ActionResponse<boolean>> {
  const { user, supabase } = await getSessionUser();
  const t = await getTranslations("Common.errors");

  const validated = ResumeSchema.safeParse(rawData);
  if (!validated.success) return { data: null, error: validated.error.message };

  try {
    const fileName = validated.data.file_name;
    const oldPath = `${user.id}/pending/${fileName}`;
    const newPath = `${user.id}/processed/${fileName}`;

    const { error: copyError } = await supabase.storage
      .from("cvs")
      .copy(oldPath, newPath);

    if (copyError) {
      console.error("Copy Error", copyError);
      return { data: null, error: t("unexpectedError") };
    }

    const { error: removeError } = await supabase.storage
      .from("cvs")
      .remove([oldPath]);

    if (removeError) {
      console.error("Remove Error:", removeError);
    }
    const { error: dbError } = await supabase.from("resume").insert({
      name: validated.data.name,
      analysis: validated.data.analysis,
      file_name: fileName,
      user_id: user.id,
    });

    if (dbError) {
      throw dbError;
    }

    revalidatePath("/resumes");
    return { data: true, error: null };
  } catch (err) {
    console.error("Unexpected Error:", err);
    return { data: null, error: t("unexpectedError") };
  }
}

export async function getResumes(page: number = 1, pageSize: number = 16) {
  const t = await getTranslations("Common.errors");
  try {
    const { user, supabase } = await getSessionUser();

    const from = (page - 1) * pageSize;
    const to = from + pageSize - 1;

    const {
      data: resumes,
      count,
      error,
    } = await supabase
      .from("resume")
      .select("*", { count: "exact" })
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .range(from, to);

    if (error) throw error;

    const totalCount = count || 0;

    return {
      data: {
        resumes,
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

export async function removeResume(
  id: string,
): Promise<ActionResponse<string>> {
  const t = await getTranslations("Common.errors");
  try {
    const { user, supabase } = await getSessionUser();

    // Get file_name first
    const { data: resume } = await supabase
      .from("resume")
      .select("file_name")
      .eq("user_id", user.id)
      .eq("id", id)
      .single();

    // Delete from DB
    const { error: dbError } = await supabase
      .from("resume")
      .delete()
      .eq("user_id", user.id)
      .eq("id", id);

    if (dbError) throw dbError;

    // Delete from Storage (Processed folder)
    if (resume?.file_name) {
      await supabase.storage
        .from("cvs")
        .remove([`${user.id}/processed/${resume.file_name}`]);
    }

    revalidatePath("/resumes");
    return { data: "deleted", error: null };
  } catch (err) {
    return { data: null, error: t("deleteError") };
  }
}

export async function getResume(id: string): Promise<ActionResponse<Resume>> {
  const t = await getTranslations("Common.errors");
  try {
    const { user, supabase } = await getSessionUser();

    const { data, error } = await supabase
      .from("resume")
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


export async function getDownloadUrl(fileName: string): Promise<ActionResponse<string>> {
  const t = await getTranslations("Common.errors");
  
  try {
    const { user, supabase } = await getSessionUser();

    const { data, error } = await supabase.storage
      .from("cvs")
      .createSignedUrl(`${user.id}/processed/${fileName}`, 60);

    if (error) throw error;

    return { data: data.signedUrl, error: null };
  } catch (err) {
    console.error("Download Error:", err);
    return { data: null, error: t("unexpectedError") };
  }
}