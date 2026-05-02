"use client";

import { use } from "react";
import { useJob } from "@/hooks/queries/use-job";
import { useUpdateJob } from "@/hooks/queries/use-update-job";
import { ApplicationStatus } from "./_components/application-status";
import { ApplicationDescription } from "./_components/application-description";
import { PageLoader } from "@/components/shared/page-loader";
import { PageNotFound } from "@/components/shared/page-not-found";
import { PageError } from "@/components/shared/page-error";
import { CandidateHeader } from "@/components/shared/ai-analyze-ui/candidate-header";
import { ATSScoreCard } from "@/components/shared/ai-analyze-ui/ats-score-card";
import { AnalysisCard } from "@/components/shared/ai-analyze-ui/analysis-card";
import { CriticalMissingCard } from "@/components/shared/ai-analyze-ui/critical-missing-card";
import { HeadLineCard } from "@/components/shared/ai-analyze-ui/headline-card";
import { ActionPlanCard } from "@/components/shared/ai-analyze-ui/action-plan-card";
import { Footer } from "./_components/footer";
interface PageProps {
  params: Promise<{ id: string }>;
}

export default function JobPage({ params }: PageProps) {
  const { id } = use(params);
  const { data: job, isLoading, error } = useJob(id);
  const { mutate: updateJob, isPending: isUpdating } = useUpdateJob();

  if (isLoading) return <PageLoader />;
  if (error) return <PageError />;
  if (!job) {
    return <PageNotFound />;
  }

  const handleUpdate = (status: string, notes: string) => {
    updateJob({ id: job.id, status, notes });
  };

  return (
    <div className="space-y-6 mt-6 pb-14">
      <CandidateHeader
        name={job.title}
        role={job.remote_type as string}
        summary={job.analysis?.analysis.summary as string}
        location={job.location}
        company={job.company_name}
        language={job.analysis?.analysis.language_status}
        type="job"
      />
      <div className="grid gap-6 lg:grid-cols-[55fr_45fr]">
        <div className="space-y-6">
          <ApplicationStatus
            status={job.status}
            notes={job.notes}
            isUpdating={isUpdating}
            onUpdate={handleUpdate}
          />
          <ApplicationDescription description={job.job_description ?? ""} />
        </div>
        <div className="space-y-6">
          <ATSScoreCard score={job.analysis?.analysis.match_score} type="job" />
          <HeadLineCard
            value={job.analysis?.action_plan.resume_headline_suggestion}
          />
          <CriticalMissingCard
            keywords={job.analysis?.analysis.missing_critical_keywords}
          />
          <AnalysisCard
            analysis={{
              strengths: job.analysis?.analysis.strengths,
              areas_to_improve: job.analysis?.analysis.gaps,
            }}
          />
          <ActionPlanCard
            top_adjustment={job.analysis?.action_plan.top_adjustment}
            interview_tip={job.analysis?.action_plan.interview_tip}
          />
        </div>
      </div>
      <Footer />
    </div>
  );
}
