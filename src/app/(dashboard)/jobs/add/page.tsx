"use client";
import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { useResumes } from "@/hooks/queries/use-resumes";
import { PageHeader } from "@/components/shared/page-header";
import ApplicationDetails from "./_components/application-details";
import JobDetails from "./_components/job-details";
import AdditionalInfo from "./_components/additional-info";
import JobDescription from "./_components/job-description";
import { Footer } from "./_components/footer";
import { AiResult } from "./_components/ai-result";
import { JobFormStore } from "@/store/job-form-store";

export default function JobAddPage() {
  const t = useTranslations("Pages.jobAddPage");
  const { data } = useResumes();
  const resetForm = JobFormStore((state) => state.resetForm);
  useEffect(() => {
    return () => {
      resetForm();
    };
  }, [resetForm]);
  
  return (
    <div className="pb-24">
      <PageHeader title={t("title")} subtitle={t("subtitle")} />
      <div className="grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-2 space-y-6">
          <ApplicationDetails resumes={data?.data?.resumes || []} />
          <JobDetails />
          <AdditionalInfo />
        </div>
        <div className="lg:col-span-3">
          <JobDescription />
        </div>
      </div>
      <Footer />
      <AiResult />
    </div>
  );
}
