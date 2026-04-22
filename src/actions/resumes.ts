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
  fileUrl: z.string(),
  analysis: ResumeAnalysisSchema,
});
export async function addResume(rawData: {
  name: string;
  fileUrl: string;
  analysis?: ResumeAnalysisData;
}) {
  const t = await getTranslations("actions");
  const { user, supabase } = await getSessionUser();

  const validated = ResumeSchema.safeParse(rawData);
  if (!validated.success) {
    return { error: validated.error.message };
  }

  try {
    const fileName = validated.data.fileUrl;
    const oldPath = `${user.id}/pending/${fileName}`;
    const newPath = `${user.id}/processed/${fileName}`;

    const { error: copyError } = await supabase.storage
      .from("cvs")
      .copy(oldPath, newPath);

    if (copyError) {
      console.error("Copy Error", copyError);
      return { error: t("errors.unexpectedError") };
    }

    const { error: removeError } = await supabase.storage
      .from("cvs")
      .remove([oldPath]);

    if (removeError) {
      console.error("Remove Error:", removeError);
    }
    await supabase.from("resume").insert({
      name: validated.data.name,
      analysis: validated.data.analysis,
      file_url: newPath,
      user_id: user.id,
    });

    revalidatePath("/resumes");
    return { success: true };
  } catch (err) {
    console.error("Unexpected Error:", err);
    return { error: t("errors.unexpectedError") };
  }
}

export async function getResumes(page: number = 1, pageSize: number = 16) {
  const t = await getTranslations("actions");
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
      return { error: t("errors.fetchError") };
    }

    const totalCount = count || 0;

    return {
      resumes,
      totalPages: Math.ceil(totalCount / pageSize),
      currentPage: page,
      totalCount,
    };
  } catch (error) {
    console.error("Get Resumes Error:", error);
    return { resumes: [], totalPages: 0, error: t("errors.fetchError") };
  }
}
