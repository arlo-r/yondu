"use client";
import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { AiLoader } from "@/components/shared/ai-loader";
import { JobFormStore } from "@/store/job-form-store";
import { CandidateHeader } from "@/components/shared/ai-analyze-ui/candidate-header";
import { ATSScoreCard } from "@/components/shared/ai-analyze-ui/ats-score-card";
import { AnalysisCard } from "@/components/shared/ai-analyze-ui/analysis-card";
import { CriticalMissingCard } from "@/components/shared/ai-analyze-ui/critical-missing-card";
import { HeadLineCard } from "@/components/shared/ai-analyze-ui/headline-card";
import { ActionPlanCard } from "@/components/shared/ai-analyze-ui/action-plan-card";

export function AiResult() {
  const t = useTranslations("Pages.jobAddPage");
  const scrollRef = useRef<HTMLDivElement>(null);

  const isAIProcessing = JobFormStore((state) => state.isAIProcessing);
  const aiResult = JobFormStore((state) => state.aiResult);

  useEffect(() => {
    if (aiResult && !isAIProcessing) {
      const timer = setTimeout(() => {
        scrollRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [aiResult, isAIProcessing]);

  if (isAIProcessing)
    return <AiLoader title={t("aiLoader.title")} info={t("aiLoader.info")} />;
  if (!aiResult) return null;
  return (
    <div ref={scrollRef} className="space-y-6 mt-6 scroll-mt-18">
      <CandidateHeader
        name={aiResult.job_info.jobTitle}
        role={aiResult.job_info.workType}
        summary={aiResult.analysis.summary}
        location={aiResult.job_info.location}
        company={aiResult.job_info.companyName}
        language={aiResult.analysis.language_status}
        type="job"
      />
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-1">
          <ATSScoreCard score={aiResult.analysis.match_score} type="job" />
          <HeadLineCard
            value={aiResult.action_plan.resume_headline_suggestion}
          />
          <CriticalMissingCard
            keywords={aiResult.analysis.missing_critical_keywords}
          />
        </div>
        <div className="space-y-6 lg:col-span-2">
          <AnalysisCard
            analysis={{
              strengths: aiResult.analysis.strengths,
              areas_to_improve: aiResult.analysis.gaps,
            }}
          />
          <ActionPlanCard
            top_adjustment={aiResult.action_plan.top_adjustment}
            interview_tip={aiResult.action_plan.interview_tip}
          />
        </div>
      </div>
    </div>
  );
}
