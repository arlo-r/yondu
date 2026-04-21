"use server";

import { GoogleGenerativeAI } from "@google/generative-ai";
import { createClient } from "@/lib/supabase/server";

export type ResumeAnalysisData = {
  candidate_name: string;
  detected_role: string;
  professional_summary: string;
  ats_score: number;
  stats: {
    skills_count: number;
    roles_count: number;
    degrees_count: number;
  };
  skills: {
    hard_skills: string[];
    soft_skills: string[];
  };
  work_experience: {
    title: string;
    company: string;
    duration: string;
    achievements: string[];
  }[];
  education: {
    degree: string;
    institution: string;
    graduation_year: string;
  }[];
  analysis: {
    strengths: string[];
    areas_to_improve: string[];
  };
  ai_recommendations: string[];
  languages?: { language: string; level: string }[];
  location?: { city: string; country: string };
  certifications?: [{ name: string; issuer: string; year: string }];
  career_path_stability: string;
};

export async function analyzeResumeAction(filePath: string): Promise<{
  success: boolean;
  data?: ResumeAnalysisData;
  error?: string;
}> {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return { success: false, error: "Unauthorized" };
    const genAI = new GoogleGenerativeAI(process.env.AI_API_KEY!);

    const model = genAI.getGenerativeModel({
      model: "gemini-3-flash-preview",
      generationConfig: {
        responseMimeType: "application/json",
      },
    });

    const { data: fileData, error: downloadError } = await supabase.storage
      .from("cvs")
      .download(user.id + "/pending/" + filePath);

    if (downloadError) throw downloadError;

    const arrayBuffer = await fileData.arrayBuffer();
    const base64Data = Buffer.from(arrayBuffer).toString("base64");

    const prompt = ` 
      Role: Senior Technical Recruiter & ATS Expert.
      Task: Deep-scan the resume PDF and return a highly detailed JSON object for a Job Matching platform.
      
      Instructions:
      1. Role Identification: Determine the candidate's primary professional field and career level.
      2. Summary: Create a 2-line 'professional_summary' that highlights their unique value.
      3. Skills: Extract 'hard_skills' (tech/tools) and 'soft_skills' (interpersonal).
      4. Experience: For each role, extract 'achievements' focusing on results and keywords.
      5. Metadata for Matching: Extract 'languages' (with CEFR levels like B2, C1), current 'location', and 'certifications'.
      6. Scoring: Assign an 'ats_score' (0-100) based on industry standards, readability, keyword density, and achievement-oriented descriptions.
      7. Tips: In 'ai_recommendations', give 4 actionable steps for career growth and resume improvement.
      8. Gap & Stability: Analyze career stability and identify any significant 'red_flags' or employment gaps.

      Output JSON Schema:
      {
        "candidate_name": "string",
        "detected_role": "string",
        "professional_summary": "string",
        "ats_score": number,
        "stats": { "skills_count": number, "roles_count": number, "degrees_count": number },
        "skills": { "hard_skills": ["string"], "soft_skills": ["string"] },
        "work_experience": [{ "title": "string", "company": "string", "duration": "string", "achievements": ["string"] }],
        "education": [{ "degree": "string", "institution": "string", "graduation_year": "string" }],
        "analysis": { "strengths": ["string"], "areas_to_improve": ["string"] },
        "ai_recommendations": ["string"],
        "languages": [{ "language": "string", "level": "string" }],
        "location": { "city": "string", "country": "string" },
        "certifications": [{ "name": "string", "issuer": "string", "year": "string" }],
        "career_path_stability": "string"
      }
    `;

    const result = await model.generateContent([
      {
        inlineData: {
          data: base64Data,
          mimeType: "application/pdf",
        },
      },
      prompt,
    ]);

    const responseText = result.response.text();
    const parsedData = JSON.parse(responseText) as ResumeAnalysisData;

    return { success: true, data: parsedData };
  } catch (error: unknown) {
    const errorMessage =
      error instanceof Error
        ? error.message
        : "An unexpected error occurred during AI analysis";
    console.error("AI Analysis Error:", error);
    return { success: false, error: errorMessage };
  }
}
