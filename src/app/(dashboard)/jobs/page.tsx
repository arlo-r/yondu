"use client";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { Plus } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";

import { useState } from "react";
import { JobsTable } from "./_components/jobs-table";
import { JobsFilters } from "./_components/jobs-filters";
import { Job } from "./_components/types";
import { Pager } from "@/components/shared/pager";
const mockJobs: Job[] = [
  {
    id: "1",
    title: "Senior Frontend Developer",
    company_name: "TechCorp Inc.",
    location: "San Francisco, CA",
    remote_type: "Hybrid",
    platform: "LinkedIn",
    status: "Applied",
    applied_at: "2024-01-15",
    updated_at: "2024-01-16",
    resume_name: "Frontend_Resume_v2.pdf",
  },
  {
    id: "2",
    title: "Full Stack Engineer",
    company_name: "StartupXYZ",
    location: "New York, NY",
    remote_type: "remote",
    platform: "Indeed",
    status: "Interview",
    applied_at: "2024-01-12",
    updated_at: "2024-01-18",
    resume_name: "FullStack_Resume.pdf",
  },
  {
    id: "3",
    title: "React Developer",
    company_name: "Digital Agency Co",
    location: "Austin, TX",
    remote_type: "On-site",
    platform: "Glassdoor",
    status: "Rejected",
    applied_at: "2024-01-10",
    updated_at: "2024-01-14",
    resume_name: "Frontend_Resume_v2.pdf",
  },
  {
    id: "4",
    title: "Software Engineer II",
    company_name: "BigTech Corp",
    location: "Seattle, WA",
    remote_type: "remote",
    platform: "Company Website",
    status: "Offer",
    applied_at: "2024-01-08",
    updated_at: "2024-01-20",
    resume_name: "SWE_Resume.pdf",
  },
  {
    id: "5",
    title: "Frontend Architect",
    company_name: "Enterprise Solutions",
    location: "Chicago, IL",
    remote_type: "Hybrid",
    platform: "LinkedIn",
    status: "Applied",
    applied_at: "2024-01-05",
    updated_at: "2024-01-06",
    resume_name: "Architect_Resume.pdf",
  },
  {
    id: "6",
    title: "UI Engineer",
    company_name: "Design Studio",
    location: "Los Angeles, CA",
    remote_type: "remote",
    platform: "AngelList",
    status: "Interview",
    applied_at: "2024-01-03",
    updated_at: "2024-01-17",
    resume_name: "Frontend_Resume_v2.pdf",
  },
  {
    id: "7",
    title: "JavaScript Developer",
    company_name: "WebDev Agency",
    location: "Denver, CO",
    remote_type: "On-site",
    platform: "Indeed",
    status: "Applied",
    applied_at: "2024-01-02",
    updated_at: "2024-01-02",
    resume_name: "JS_Developer_Resume.pdf",
  },
  {
    id: "8",
    title: "Next.js Developer",
    company_name: "Modern Stack Inc",
    location: "Portland, OR",
    remote_type: "remote",
    platform: "LinkedIn",
    status: "Applied",
    applied_at: "2024-01-01",
    updated_at: "2024-01-01",
    resume_name: "FullStack_Resume.pdf",
  },
];

import { WORK_TYPES } from "@/constants/work-types";
import { JOB_PLATFORMS } from "@/constants/platforms";
import { APPLICATION_STATUS } from "@/constants/application-status";
export default function JobsPage() {
  const t = useTranslations("Pages.jobsPage");
  const tc = useTranslations("Common");

  const [currentPage, setCurrentPage] = useState(1);
  
  // Get unique filter options
  const filterOptions = {
    platforms: JOB_PLATFORMS.map(({ value, label }) => ({
      value: value,
      label: tc(label),
    })),
    statuses: APPLICATION_STATUS.map(({ value, label }) => ({
      value: value,
      label: tc(label),
    })),
    resumes: [{ value: "ee3", label: "first resume" }],
    remote_type: WORK_TYPES.map(({ value, label }) => ({
      value: value,
      label: tc(label),
    })),
  };

  

  
  const handleDelete = (id:string) => {
    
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
          jobs={mockJobs}
          onRemove={handleDelete}
          actionDisable={false}
        />
      </div>
      <Pager
        currentPage={currentPage}
        totalPages={5}
        onPageChange={setCurrentPage}
      />

      {/* Results count */}
      {/* <div className="mt-4 text-center text-sm text-muted-foreground">
        Showing {paginatedJobs.length} of {filteredJobs.length} applications
      </div> */}

    </>
  );
}
