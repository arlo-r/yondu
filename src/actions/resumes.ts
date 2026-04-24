"use server";
import { getSessionUser } from "@/lib/auth-utils";
import { getTranslations } from "next-intl/server";
import { z } from "zod";
import { revalidatePath } from "next/cache";
import { ResumeAnalysisData } from "./analyze";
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
export async function addResume(rawData: {
  name: string;
  file_name: string;
  analysis?: ResumeAnalysisData;
}) {
  const { user, supabase } = await getSessionUser();
  const t = await getTranslations("Common.errors");

  const validated = ResumeSchema.safeParse(rawData);
  if (!validated.success) {
    return { error: validated.error.message };
  }

  try {
    const fileName = validated.data.file_name;
    const oldPath = `${user.id}/pending/${fileName}`;
    const newPath = `${user.id}/processed/${fileName}`;

    const { error: copyError } = await supabase.storage
      .from("cvs")
      .copy(oldPath, newPath);

    if (copyError) {
      console.error("Copy Error", copyError);
      return { error: t("unexpectedError") };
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
    return { success: true };
  } catch (err) {
    console.error("Unexpected Error:", err);
    return { error: t("unexpectedError") };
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

    if (error) {
      console.error("Supabase Fetch Error:", error);
      return { error: t("fetchError") };
    }

    const totalCount = count || 0;

    return {
      resumes,
      totalPages: Math.ceil(totalCount / pageSize),
      currentPage: page,
      totalCount,
    };
  } catch (err) {
    console.error("Unexpected Error:", err);
    return { resumes: [], totalPages: 0, error: t("unexpectedError") };
  }
}

export async function removeResume(id: string) {
  const t = await getTranslations("Common.errors");
  try {
    const { user, supabase } = await getSessionUser();

    const { data: resume } = await supabase
      .from("resume")
      .select("file_name")
      .eq("user_id", user.id)
      .eq("id", id)
      .single();
    const { error } = await supabase
      .from("resume")
      .delete()
      .eq("user_id", user.id)
      .eq("id", id);

    if (error) {
      console.error("Delete Record Error:", error);
      return { error: t("deleteError") };
    }
    const { error: removeError } = await supabase.storage
      .from("cvs")
      .remove([`${user.id}/pending/${resume?.file_name}`]);

    if (removeError) {
      console.error("Remove Error:", removeError);
    }
    return {
      message: "success",
    };
  } catch (err) {
    console.error("Unexpected Error:", err);
    return { error: t("unexpectedError") };
  }
}
