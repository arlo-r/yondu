import { ResumeAnalysisData } from "@/actions/analyze-resume";

import { CandidateHeader } from "./candidate-header";
import { StabilityInsight } from "./stability-insight";
import { ATSScoreCard } from "./ats-score-card";
import { StatsCard } from "./stats-card";
import { SkillsCard } from "./skills-card";
import { LanguagesCard } from "./language-card";
import { CertificationsCard } from "./certification-card";
import { ExperienceCard } from "./experience-card";
import { EducationCard } from "./education-card";
import { AnalysisCard } from "./analysis-card";
import { RecommendationsCard } from "./recommendations-card";

export function ResumeInsights({ data }: { data: ResumeAnalysisData }) {
  return (
    <>
      <div className="mb-4">
        <CandidateHeader
          name={data.candidate_name}
          role={data.detected_role}
          summary={data.professional_summary}
          location={
            data.location
              ? `${data.location.city}, ${data.location.country}`
              : ""
          }
        />
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-1">
          <ATSScoreCard score={data.ats_score} />
          <StatsCard stats={data.stats} />
          <SkillsCard skills={data.skills} />
          <LanguagesCard languages={data.languages || []} />
          <EducationCard education={data.education} />
          <CertificationsCard certifications={data.certifications || []} />
        </div>
        <div className="space-y-6 lg:col-span-2">
          <StabilityInsight stability={data.career_path_stability || ""} />
          <ExperienceCard experience={data.work_experience} />
          <AnalysisCard analysis={data.analysis} />
          <RecommendationsCard recommendations={data.ai_recommendations} />
        </div>
      </div>
    </>
  );
}
