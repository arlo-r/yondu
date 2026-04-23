"use client";
import { useTranslations } from "next-intl";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ResumeList } from "./_components/resume-list";
import { useResumes } from "@/hooks/queries/use-resumes";
import { useSearchParams, usePathname, useRouter } from "next/navigation";
import { toastManager } from "@/components/ui/toast";

export default function ResumePage() {
  const t = useTranslations();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();

  const currentPage = Number(searchParams.get("page")) || 1;
  const { data, isLoading, isError } = useResumes(currentPage);
  if (isError) {
    toastManager.add({
      description: t("Actions.errors.fetchError"),
      type: "error",
    });
  }

  const handleRemove = (id: string) => {
    // Implement remove logic
  };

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
            {t("Resumes.header.title")}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {t("Resumes.header.subtitle")}
          </p>
        </div>
        <Button className="gap-2" onClick={() => router.push("/resumes/add")}>
          <Plus className="size-4" />
          <span className="hidden sm:inline">{t("Resumes.header.addNew")}</span>
        </Button>
      </header>
      <ResumeList
        resumes={data?.resumes || []}
        isLoading={isLoading}
        currentPage={data?.currentPage || currentPage}
        totalPages={data?.totalPages || 0}
        onPageChange={handlePageChange}
        onRemove={handleRemove}
        onDownload={handleDownload}
        onShow={handleShow}
      />
    </>
  );
}
