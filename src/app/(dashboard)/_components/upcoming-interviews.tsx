"use client";

import { useTranslations } from "next-intl";
import { formatDistanceToNow, format } from "date-fns";
import { Calendar, Building2 } from "lucide-react";
import { useUpcomingInterviews } from "@/hooks/queries/use-analytics";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ContentSkeleton } from "./content-skeleton";

export function UpcomingInterviews() {
  const t = useTranslations("Pages.dashboard.upcomingInterviews");
  const { data, isLoading } = useUpcomingInterviews();

  if (isLoading) {
    return <ContentSkeleton />
  }
  const interviews = data?.data || [];

  return (
    <Card className="border-border/60 shadow-sm">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4 text-sky-500" />
          <CardTitle className="text-base font-semibold">{t("title")}</CardTitle>
        </div>
        <CardDescription>
          {t("scheduledCount", { count: interviews.length })}
        </CardDescription>
      </CardHeader>
      <CardContent>
        {interviews.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <p className="text-sm text-muted-foreground">{t("empty")}</p>
          </div>
        ) : (
          <ul className="divide-y divide-border/60">
            {interviews.map((job: any) => {
              const date = new Date(job.interview_date);
              return (
                <li key={job.id} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/50">
                    <Building2 className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-foreground">
                      {job.title}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      {job.company_name} {job.location ? `· ${job.location}` : ""}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-semibold text-foreground uppercase">
                      {format(date, "MMM d")}
                    </p>
                    <Badge 
                      variant="secondary" 
                      className="mt-1 h-5 px-1.5 text-[10px] font-normal text-sky-600 bg-sky-50 dark:bg-sky-500/10 border-none"
                    >
                      {formatDistanceToNow(date, { addSuffix: true })}
                    </Badge>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}