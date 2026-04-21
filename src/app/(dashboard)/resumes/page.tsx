"use client";
import { useTranslations } from "next-intl";
import { EmptyState } from "@/components/shared/empty-state";
import { useRouter } from "next/navigation";
import { FileText } from "lucide-react";
export default function Resumes() {
  const t = useTranslations("Resumes");
  const router = useRouter();
  return (
    <>
      <EmptyState
        title={t("emptyState.title")}
        description={t("emptyState.description")}
        actionText={t("emptyState.action")}
        icon={FileText}
        onAction={() => {
          router.push("/resumes/add");
        }}
      />
    </>
  );
}
