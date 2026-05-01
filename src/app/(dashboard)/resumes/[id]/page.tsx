"use client";

import { use, useTransition } from "react";
import { useResume } from "@/hooks/queries/use-resume";
import { getDownloadUrlAction } from "@/actions/resumes";
import { toastManager } from "@/components/ui/toast";
import { PageLoader } from "@/components/shared/page-loader";
import { PageNotFound } from "@/components/shared/page-not-found";
import { PageError } from "@/components/shared/page-error";
import { ResumeInsights } from "../_components/resume-insights";
import { ResumeDownloadCard } from "./_components/resume-download-card";
import { Footer } from "./_components/footer";
interface PageProps {
  params: Promise<{ id: string }>;
}

export default function ResumePage({ params }: PageProps) {
  const { id } = use(params);
  const [isPending, startTransition] = useTransition();

  const { data: resume, isLoading, error } = useResume(id);

  if (isLoading) return <PageLoader />;
  if (error) return <PageError />;
  if (!resume) {
    return <PageNotFound />;
  }
  const handleDownload = () => {
    startTransition(async () => {
      const { data: url, error } = await getDownloadUrlAction(resume?.file_name);

      if (error) {
        toastManager.add({ description: error, type: "error" });
        return;
      }
      if (url) {
        window.open(url, "_blank");
      }
    });
  };
  return (
    <div className="pb-24">
      <ResumeDownloadCard
        className=" mb-4"
        onClick={!isPending ? handleDownload : undefined}
      />
      <ResumeInsights data={resume.analysis} />
      <Footer />
    </div>
  );
}
