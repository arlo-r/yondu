import { ResumeAnalysisData } from "@/actions/analyze-resume";

import { CandidateHeader } from "@/components/shared/ai-analyze-ui/candidate-header";
import { StabilityInsight } from "@/components/shared/ai-analyze-ui/stability-insight";
import { ATSScoreCard } from "@/components/shared/ai-analyze-ui/ats-score-card";
import { StatsCard } from "@/components/shared/ai-analyze-ui/stats-card";
import { SkillsCard } from "@/components/shared/ai-analyze-ui/skills-card";
import { LanguagesCard } from "@/components/shared/ai-analyze-ui/language-card";
import { CertificationsCard } from "@/components/shared/ai-analyze-ui/certification-card";
import { ExperienceCard } from "@/components/shared/ai-analyze-ui/experience-card";
import { EducationCard } from "@/components/shared/ai-analyze-ui/education-card";
import { AnalysisCard } from "@/components/shared/ai-analyze-ui/analysis-card";
import { RecommendationsCard } from "@/components/shared/ai-analyze-ui/recommendations-card";

export function ResumeInsights({ data }: { data: ResumeAnalysisData }) {
  return (
    <div className="space-y-6">
      <CandidateHeader
        name={data.candidate_name}
        role={data.detected_role}
        summary={data.professional_summary}
        location={
          data.location ? `${data.location.city}, ${data.location.country}` : ""
        }
      />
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
    </div>
  );
}
