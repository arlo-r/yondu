"use client";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { Plus } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";

export default function JobsPage() {
  const t = useTranslations("Pages.dashboard");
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
    </>
  );
}

// title
// company_name
// location
// remote_type
// platform
// status
// applied_at
// updated_at
// interview_date
// rejection_date
// salary_range
// notes
