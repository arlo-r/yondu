"use client"
import { useTranslations } from "next-intl";
import { PageHeader } from "@/components/shared/page-header";
import { Suspense } from "react";
import { StatsSkeleton } from "./_components/stats-skeleton"
import { Stats } from "./_components/stats";
import { ContentSkeleton } from "./_components/content-skeleton";
import { MatchInsights } from "./_components/match-insights";
import { ApplicationsChart } from "./_components/applications-chart";
import { StatusFunnel } from "./_components/status-funnel";

export default function Dashboard() {
  const t = useTranslations("Pages.dashboard")
  return (
    <>
      <PageHeader
        title={t("header.title")}
        subtitle={t("header.subtitle")}
      />
      <main className="mx-auto space-y-6">
        <Suspense fallback={<StatsSkeleton />}>
          <Stats />
        </Suspense>
        <Suspense fallback={<ContentSkeleton />}>
          <MatchInsights />
        </Suspense>

        <Suspense fallback={<ContentSkeleton />}>
          <ApplicationsChart />
        </Suspense>
        <Suspense fallback={<ContentSkeleton />}>
          <StatusFunnel />
        </Suspense>
      </main>
    </>
  );
}
