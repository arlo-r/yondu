"use server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { ResumeAnalysisData } from "./analyze";
import { Prisma } from "../../generated/prisma/browser";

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
  }).passthrough();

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
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return { error: "Unauthorized" };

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
      return { error: "Could not create resume" };
    }

    const { error: removeError } = await supabase.storage
      .from("cvs")
      .remove([oldPath]);

    if (removeError) {
      console.error("Remove Error:", removeError);
    }

    await prisma.resume.create({
      data: {
        name: validated.data.name,
        analysis: validated.data.analysis as Prisma.InputJsonValue,
        fileUrl: newPath,
        userId: user.id,
      },
    });
    revalidatePath("/resumes");
    return { success: true };
  } catch {
    return { error: "Could not create resume" };
  }
}
