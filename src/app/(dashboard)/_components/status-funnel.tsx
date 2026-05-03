"use client";

import { useTranslations } from "next-intl";
import { useStatusFunnel } from "@/hooks/queries/use-analytics";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import { APPLICATION_STATUS } from "@/constants/application-status";

const STATUS_COLORS: Record<string, string> = {
  saved: "bg-slate-400",
  applied: "bg-blue-500",
  interviewing: "bg-amber-500",
  offered: "bg-emerald-500",
  rejected: "bg-rose-500",
  withdrawn: "bg-gray-500",
};

export function StatusFunnel() {
  const t = useTranslations("Common");
  const d = useTranslations("Pages.dashboard.statusFunnel");
  const { data } = useStatusFunnel();


  const counts = data?.data?.counts || {};
  const total = data?.data?.total || 0;

  return (
    <Card className="border-border/60 shadow-sm">
      <CardHeader>
        <CardTitle className="text-base font-semibold">{d("title")}</CardTitle>
        <CardDescription>{d("description")}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        {APPLICATION_STATUS.map((status) => {
          const count = counts[status.value] || 0;
          const percentage = total > 0 ? Math.round((count / total) * 100) : 0;
          const colorClass = STATUS_COLORS[status.value] || "bg-primary";

          return (
            <div key={status.value} className="space-y-1.5">
              <div className="flex items-center justify-between text-sm">
                <span className={`${colorClass} font-medium text-foreground`}>
                  {t(status.label)}
                </span>
                <span className="text-muted-foreground tabular-nums">
                  {count} <span className="ml-1 text-xs opacity-70">({percentage}%)</span>
                </span>
              </div>
              <Progress value={percentage} className="h-2" />
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}

function StatusFunnelSkeleton() {
  return (
    <Card className="border-border/60 shadow-sm">
      <CardHeader className="space-y-2">
        <Skeleton className="h-5 w-1/2" />
        <Skeleton className="h-4 w-3/4" />
      </CardHeader>
      <CardContent className="space-y-6">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="space-y-2">
            <div className="flex justify-between">
              <Skeleton className="h-4 w-20" />
              <Skeleton className="h-4 w-12" />
            </div>
            <Skeleton className="h-2 w-full" />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}