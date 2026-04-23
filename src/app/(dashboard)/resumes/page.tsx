"use client";
import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ResumeList } from "./_components/resume-list";
import { useResumes } from "@/hooks/queries/use-resumes";
import { useRemoveResume } from "@/hooks/queries/use-remove-resume";
import { useSearchParams, usePathname, useRouter } from "next/navigation";
import { toastManager } from "@/components/ui/toast";

export default function ResumePage() {
  const t = useTranslations("Pages.resumesPage");
  const tc = useTranslations("Common");

  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  const currentPage = Number(searchParams.get("page")) || 1;
  const { data, isLoading, isError } = useResumes(currentPage);
  const { mutate: deleteResume, isPending: isDeleting,variables: deletingId } = useRemoveResume();

  useEffect(() => {
    if (isError) {
      toastManager.add({
        description: tc("errors.fetchError"),
        type: "error",
      });
    }
  }, [isError, tc]);


  const handleDownload = (id: string) => {
    // Implement download logic
  };

  const handleShow = (id: string) => {
    // Implement show/preview logic
  };

  const handlePageChange = (newPage: number) => {
    const params = new URLSearchParams(searchParams);
    params.set("page", newPage.toString());
    router.push(`${pathname}?${params.toString()}`);
  };
  return (
    <>
      <header className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            {t("header.title")}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {t("header.subtitle")}
          </p>
        </div>
        <Button className="gap-2" onClick={() => router.push("/resumes/add")}>
          <Plus className="size-4" />
          <span className="hidden sm:inline">{t("header.addNew")}</span>
        </Button>
      </header>
      <ResumeList
        resumes={data?.resumes || []}
        isLoading={isLoading}
        currentPage={data?.currentPage || currentPage}
        totalPages={data?.totalPages || 0}
        onPageChange={handlePageChange}
        onRemove={deleteResume}
        deletingResumeId={isDeleting ? deletingId : null}
        onDownload={handleDownload}
        onShow={handleShow}
      />
    </>
  );
}
