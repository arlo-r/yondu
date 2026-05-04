"use client";

import { useTranslations } from "next-intl";
import { formatDistanceToNow } from "date-fns";
import { useRecentActivity } from "@/hooks/queries/use-analytics";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { APPLICATION_STATUS } from "@/constants/application-status";
import { ContentSkeleton } from "./content-skeleton";

const statusStyles: Record<string, string> = {
  saved: "bg-slate-500/10 text-slate-600 border-slate-200",
  applied: "bg-blue-500/10 text-blue-600 border-blue-200",
  interviewing: "bg-amber-500/10 text-amber-600 border-amber-200",
  offered: "bg-emerald-500/10 text-emerald-600 border-emerald-200",
  rejected: "bg-rose-500/10 text-rose-600 border-rose-200",
  withdrawn: "bg-gray-500/10 text-gray-600 border-gray-200",
};

export function RecentActivity() {
  const tc = useTranslations("Common");
  const t = useTranslations("Pages.dashboard.recentActivity");
  const { data, isLoading } = useRecentActivity();

  if (isLoading) {
    return <ContentSkeleton />
  }


  const activities = data?.data || [];

  return (
    <Card className="border-border/60 shadow-sm">
      <CardHeader>
        <CardTitle className="text-base font-semibold">{t("title")}</CardTitle>
        <CardDescription>{t("description")}</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="divide-y divide-border/60">
          {activities.length > 0 ? (
            activities.map((job) => {
              const statusConfig = APPLICATION_STATUS.find(s => s.value === job.status);

              return (
                <li key={job.id} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-foreground">{job.title}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      {job.company_name} · {job.platform}
                    </p>
                  </div>
                  <Badge
                    variant="outline"
                    className={cn("font-normal px-2 py-0 h-5 text-[10px]", statusStyles[job.status])}
                  >
                    {statusConfig ? tc(statusConfig.label) : job.status}
                  </Badge>
                  <span className="w-24 text-right text-[11px] text-muted-foreground">
                    {formatDistanceToNow(new Date(job.updated_at), { addSuffix: true })}
                  </span>
                </li>
              );
            })
          ) : (
            <p className="py-4 text-center text-sm text-muted-foreground">{t("noActivity")}</p>
          )}
        </ul>
      </CardContent>
    </Card>
  );
}