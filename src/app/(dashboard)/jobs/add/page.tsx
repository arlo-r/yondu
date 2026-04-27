"use client";
import { useTranslations } from "next-intl";
import { PageHeader } from "@/components/shared/page-header";
import ApplicationDetails from "./_components/application-details";
import JobDetails from "./_components/job-details";
import AdditionalInfo from "./_components/additional-info";
import JobDescription from "./_components/job-description";
import { Footer } from "./_components/footer";
export default function JobAddPage() {
  const t = useTranslations("Pages.jobAddPage");
  const resumes = [
    { name: t("resumes.softwareEngineer"), id: "software-engineer" },
    { name: t("resumes.fullstack"), id: "fullstack" },
    { name: t("resumes.frontend"), id: "frontend" },
  ];
  return (
    <div  className="pb-24">
      <PageHeader title={t("title")} subtitle={t("subtitle")} />
      <div className="grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-2 space-y-6">
          <ApplicationDetails resumes={resumes} />
          <JobDetails />
          <AdditionalInfo />
        </div>
        <div className="lg:col-span-3">
          <JobDescription />
        </div>
      </div>
      <Footer
        onAnalyze={() => {}}
        onSave={() => {}}
        onCancel={() => {}}
        isLoading={false}
        isValid={false}
        isAIProcessing={false}
      />
    </div>
  );
}
