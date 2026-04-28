"use client";
import { useTranslations } from "next-intl";
import { AiLoader } from "@/components/shared/ai-loader";
import { JobFormStore } from "@/store/job-form-store";

export function AiResult() {
  const t = useTranslations("Pages.jobAddPage");

  const isAIProcessing = JobFormStore((state) => state.isAIProcessing);
  if (isAIProcessing)
    return <AiLoader title={t("aiLoader.title")} info={t("aiLoader.info")} />;

  return (
    <>
    Results
    </>
  );
}
