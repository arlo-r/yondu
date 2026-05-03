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
import { RecentActivity } from "./_components/recent-activity";
import { UpcomingInterviews } from "./_components/upcoming-interviews";

export default function Dashboard() {
  const t = useTranslations("Pages.dashboard")
  return (
    <>
      <PageHeader
        title={t("header.title")}
        subtitle={t("header.subtitle")}
      />
      <main className="mx-auto space-y-6">
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <Suspense fallback={<StatsSkeleton />}>
            <Stats />
          </Suspense>
        </section>

        <section className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Suspense fallback={<ContentSkeleton />}>
              <ApplicationsChart />
            </Suspense>
          </div>
          <Suspense fallback={<ContentSkeleton />}>
            <StatusFunnel />
          </Suspense>
        </section>

        <section className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Suspense fallback={<ContentSkeleton />}>
              <MatchInsights />
            </Suspense>
          </div>
          <Suspense fallback={<ContentSkeleton />}>
            <UpcomingInterviews />
          </Suspense>
        </section>

        <section>
          <Suspense fallback={<ContentSkeleton />}>
            <RecentActivity />
          </Suspense>
        </section>
      </main>
    </>
  );
}
