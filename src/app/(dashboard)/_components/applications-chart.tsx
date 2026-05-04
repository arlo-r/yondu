"use client";

import { useTranslations } from "next-intl";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useApplicationsTimeline } from "@/hooks/queries/use-analytics";
import { ContentSkeleton } from "./content-skeleton";

export function ApplicationsChart() {
  const t = useTranslations("Pages.dashboard.applicationsChart");
  const { data: timelineData, isLoading } = useApplicationsTimeline();
  if (isLoading) {
    return <ContentSkeleton />
  }
  const chartData = timelineData?.data || [];

  const totalApps = chartData.reduce((sum, item) => sum + (item.applications || 0), 0);
  const totalInterviews = chartData.reduce((sum, item) => sum + (item.interviews || 0), 0);

  if (isLoading && !chartData.length) {
    return <div className="h-[350px] w-full animate-pulse bg-accent/20 rounded-xl" />;
  }

  return (
    <Card className="border-border/60 shadow-sm">
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div>
            <CardTitle className="text-base font-semibold">{t("title")}</CardTitle>
            <CardDescription>
              {t("description", { total: totalApps, interviews: totalInterviews })}
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pl-2">
        <div className="h-[260px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="apps" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="ints" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(var(--info))" stopOpacity={0.25} />
                  <stop offset="100%" stopColor="hsl(var(--info))" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
              <XAxis
                dataKey="date"
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                width={32}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--popover))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                  fontSize: "12px",
                  color: "hsl(var(--popover-foreground))"
                }}
                cursor={{ stroke: "hsl(var(--border))", strokeWidth: 1 }}
              />
              <Area
                type="monotone"
                dataKey="applications"
                stroke="hsl(var(--primary))"
                strokeWidth={2}
                fill="url(#apps)"
                name={t("applications")}
              />
              <Area
                type="monotone"
                dataKey="interviews"
                stroke="hsl(var(--info))"
                strokeWidth={2}
                fill="url(#ints)"
                name={t("interviews")}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}