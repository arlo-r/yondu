import { PageHeader } from "@/components/shared/page-header";
import { StatsSkeleton } from "./_components/statsSkeleton"
import { Stats } from "./_components/stats";

import { Suspense } from "react";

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

      </main>
    </>
  );
}
