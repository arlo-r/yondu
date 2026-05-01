"use client";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { Plus } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { JobsTable } from "./_components/jobs-table";
import { JobsFilters } from "./_components/jobs-filters";
import { Pager } from "@/components/shared/pager";
import { WORK_TYPES } from "@/constants/work-types";
import { JOB_PLATFORMS } from "@/constants/platforms";
import { APPLICATION_STATUS } from "@/constants/application-status";
import { useJobs } from "@/hooks/queries/use-jobs";
import { useJobFilters } from "@/hooks/use-job-filters";
import { useResumes } from "@/hooks/queries/use-resumes";
import { useRemoveJob } from "@/hooks/queries/use-remove-job";
export default function JobsPage() {
  const t = useTranslations("Pages.jobsPage");
  const tc = useTranslations("Common");
  const pageSize = 16;
  const { currentFilters, updateFilter } = useJobFilters();
  const { data: resumesData } = useResumes();
  const { data, isLoading } = useJobs(
    Number(currentFilters.page) || 1,
    pageSize,
    currentFilters,
  );
  const {
    mutate: deleteResume,
    isPending: isDeleting,
    variables: deletingId,
  } = useRemoveJob();

  // Get unique filter options
  const resumeOptions =
    resumesData?.data?.resumes?.map((resume) => ({
      value: resume.id,
      label: resume.name || resume.name,
    })) || [];
  const filterOptions = {
    platforms: JOB_PLATFORMS.map(({ value, label }) => ({
      value: value,
      label: tc(label),
    })),
    statuses: APPLICATION_STATUS.map(({ value, label }) => ({
      value: value,
      label: tc(label),
    })),
    resumes: resumeOptions,
    remote_type: WORK_TYPES.map(({ value, label }) => ({
      value: value,
      label: tc(label),
    })),
  };

  return (
    <>
      <PageHeader
        title={t("header.title")}
        subtitle={t("header.subtitle")}
        actionLink={
          <Link href="/jobs/add">
            <Plus className="size-4" />
            <span className="hidden sm:inline">{t("header.addNew")}</span>
          </Link>
        }
      />

      {/* Filters */}
      <JobsFilters filterOptions={filterOptions} />

      {/* Table */}
      <div className="mt-6 rounded-lg border border-border bg-card">
        <JobsTable
          isLoading={isLoading}
          jobs={data?.data?.jobs || []}
          isDeleting={isDeleting}
          deletingId={isDeleting ? deletingId : undefined}
          onRemove={deleteResume}
          actionDisable={false}
        />
      </div>
      {/* Results count */}
      {Number(data?.data?.totalPages) > 1 && (
        <div className="mt-2 text-xs text-muted-foreground">
          Showing {(Number(data?.data?.currentPage) - 1) * pageSize + 1} to{" "}
          {Math.min(
            Number(data?.data?.currentPage) * pageSize,
            Number(data?.data?.totalCount),
          )}{" "}
          of {data?.data?.totalCount} applications
        </div>
      )}
      <Pager
        currentPage={data?.data?.currentPage || 1}
        totalPages={data?.data?.totalPages || 1}
        onPageChange={(val) => {
          updateFilter("page", val.toString());
        }}
      />
    </>
  );
}
