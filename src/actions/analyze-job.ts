"use server";

import { GoogleGenerativeAI } from "@google/generative-ai";
import { getSessionUser } from "@/lib/auth-utils";
import { ResumeAnalysisData } from "./analyze-resume";
export type JobMatchAnalysisType = {
  job_info: {
    companyName: string;
    jobTitle: string;
    location: string;
    workType: "remote" | "hybrid" | "onsite" | "unknown";
  };
  analysis: {
    match_score: number;
    language_status: string;
    summary: string;
    strengths: string[];
    gaps: string[];
    missing_critical_keywords: string[];
  };
  action_plan: {
    resume_headline_suggestion: string;
    top_adjustment: string;
    interview_tip: string;
  };
};

const prepareResumeForAnalysis = (data: ResumeAnalysisData) => {
  return {
    role: data.detected_role,
    skills: data.skills.hard_skills.join(", "),
    experience: data.work_experience
      .map(
        (exp) =>
          `${exp.title} at ${exp.company}: ${exp.achievements.join(". ")}`,
      )
      .join(" | "),
    languages: data.languages
      ?.map((l) => `${l.language} (${l.level})`)
      .join(", "),
    education: data.education
      .map((e) => `${e.degree} from ${e.institution}`)
      .join(", "),
    certifications: data.certifications?.map((c) => c.name).join(", "),
  };
};

export async function JobMatchAction(
  resumeId: string,
  jobDescription: string,
): Promise<{
  success: boolean;
  data?: JobMatchAnalysisType;
  error?: string;
}> {
  try {
    const { user, supabase } = await getSessionUser();

    const genAI = new GoogleGenerativeAI(process.env.AI_API_KEY!);

    const model = genAI.getGenerativeModel({
      model: "gemini-3-flash-preview",
      generationConfig: {
        responseMimeType: "application/json",
      },
    });
    const { data: resume, error: resumeGetError } = await supabase
      .from("resume")
      .select("analysis")
      .eq("user_id", user.id)
      .eq("id", resumeId)
      .single();

    if (resumeGetError) throw resumeGetError;
    const resumeData = prepareResumeForAnalysis(resume.analysis);

    const prompt = `
    You are an expert ATS (Applicant Tracking System) and Senior Recruitment Manager specializing in the German and European job markets. 
    Analyze the provided Job Description (JD) and Candidate Resume Data with high precision.

    CRITICAL EVALUATION STEPS:
    1. JOB EXTRACTION: Identify Company, Title, and Location. For 'workType', look for keywords like 'Home Office', 'Präsenz', or 'Mobil'.
    2. ATS PARSING: Identify critical keywords (hard skills, certifications, tools) in the JD that are missing in the resume.
    3. LANGUAGE GAP: In Germany, if the JD is in German and the candidate lacks C1/Native proficiency, this is a CRITICAL mismatch.
    4. MATCH SCORE (0-100): 
       - 85-100: Exceptional match.
       - 70-84: Strong candidate, needs minor tweaks.
       - 50-69: Potential match, but significant gaps.
       - Below 50: Poor match.

    STRICT JSON OUTPUT FORMAT:
    Return ONLY the JSON object following this schema:
    {
      "job_info": { "companyName": "string", "jobTitle": "string", "location": "string", "workType": "remote|hybrid|onsite|unknown" },
      "analysis": { 
          "match_score": number, 
          "language_status": "Briefly state if language requirements are met (e.g., 'German C1 missing')", 
          "summary": "Professional overview of the fit", 
          "strengths": ["string"], 
          "gaps": ["Identify missing hard skills or experience years"], 
          "missing_critical_keywords": ["Specific ATS keywords to add"] 
      },
      "action_plan": { "resume_headline_suggestion": "string", "top_adjustment": "The single most important change to make", "interview_tip": "A tailored tip based on gaps" }
    }

    CANDIDATE DATA:
    ${JSON.stringify(resumeData)}

    JOB DESCRIPTION:
    """
    ${jobDescription}
    """
    `;

    const result = await model.generateContent([prompt]);

    const responseText = result.response.text();
    const parsedData = JSON.parse(responseText) as JobMatchAnalysisType;

    return { success: true, data: parsedData };
  } catch (error: unknown) {
    console.error("Unknown AI Error:", error);
    return { success: false, error: "An unexpected error occurred" };
  }
}
