"use client";
import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { Plus } from "lucide-react";
import { ResumeList } from "./_components/resume-list";
import { useResumes } from "@/hooks/queries/use-resumes";
import { useRemoveResume } from "@/hooks/queries/use-remove-resume";
import { useSearchParams, usePathname, useRouter } from "next/navigation";
import { toastManager } from "@/components/ui/toast";
import { PageHeader } from "@/components/shared/page-header";
import Link from "next/link";
export default function ResumePage() {
  const t = useTranslations("Pages.resumesPage");
  const tc = useTranslations("Common");

  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  const currentPage = Number(searchParams.get("page")) || 1;
  const { data, isLoading, isError } = useResumes(currentPage);
  const {
    mutate: deleteResume,
    isPending: isDeleting,
    variables: deletingId,
  } = useRemoveResume();

  useEffect(() => {
    if (isError) {
      toastManager.add({
        description: tc("errors.fetchError"),
        type: "error",
      });
    }
  }, [isError, tc]);

  const handlePageChange = (newPage: number) => {
    const params = new URLSearchParams(searchParams);
    params.set("page", newPage.toString());
    router.push(`${pathname}?${params.toString()}`);
  };
  return (
    <>
      <PageHeader
        title={t("header.title")}
        subtitle={t("header.subtitle")}
        actionLink={
          <Link href="/resumes/add">
            <Plus className="size-4" />
            <span className="hidden sm:inline">{t("header.addNew")}</span>
          </Link>
        }
      />
      <ResumeList
        resumes={data?.data?.resumes || []}
        isLoading={isLoading}
        currentPage={data?.data?.currentPage || currentPage}
        totalPages={data?.data?.totalPages || 0}
        onPageChange={handlePageChange}
        onRemove={deleteResume}
        deletingResumeId={isDeleting ? deletingId : null}
      />
    </>
  );
}
