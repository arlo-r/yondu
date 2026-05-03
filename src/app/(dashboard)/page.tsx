import { PageHeader } from "@/components/shared/page-header";
import { Suspense } from "react";
import { StatsSkeleton } from "./_components/stats-skeleton"
import { Stats } from "./_components/stats";
import { ContentSkeleton } from "./_components/content-skeleton";
import { MatchInsights } from "./_components/match-insights";
export default function Dashboard() {

  return (
    <>
      <PageHeader
        title="Dashboard"
        subtitle="Welcome back — here's how your search is going."
      />
      <main className="mx-auto space-y-6">
        <Suspense fallback={<StatsSkeleton />}>
          <Stats />
        </Suspense>
        <Suspense fallback={<ContentSkeleton />}>
          <MatchInsights />
        </Suspense>
      </main>
    </>
  );
}
