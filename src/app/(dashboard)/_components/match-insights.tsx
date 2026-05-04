"use client";

import { useTranslations } from "next-intl";
import { useAiInsights } from "@/hooks/queries/use-analytics";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Sparkles, TrendingUp, AlertCircle } from "lucide-react";
import { ContentSkeleton } from "./content-skeleton";

export function MatchInsights() {
  const t = useTranslations("Pages.dashboard.insights");
  const { data, isLoading } = useAiInsights();
  if (isLoading) {
    return <ContentSkeleton />
  }
  if (!data?.data) return <></>;

  const { avgMatchScore, topStrengths, recurringGaps } = data.data;

  return (
    <Card className="border-border/60 shadow-sm">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-primary" />
          <CardTitle className="text-base font-semibold">{t("title")}</CardTitle>
        </div>
        <CardDescription>{t("description")}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="rounded-lg border border-border/60 bg-accent/40 p-4">
          <div className="flex items-baseline justify-between">
            <span className="text-sm font-medium text-muted-foreground">{t("averageScore")}</span>
            <span className="text-2xl font-semibold tabular-nums text-foreground">
              {avgMatchScore}%
            </span>
          </div>
          <Progress value={avgMatchScore} className="mt-3 h-2" />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <div className="mb-3 flex items-center gap-2 text-sm font-medium text-foreground">
              <TrendingUp className="h-4 w-4 text-emerald-500" />
              {t("topStrengths")}
            </div>
            <ul className="space-y-2">
              {topStrengths.length > 0 ? (
                topStrengths.map((s: any) => (
                  <li key={s.name} className="flex items-center justify-between text-sm">
                    <span className="text-foreground">{s.name}</span>
                    <span className="text-xs text-muted-foreground tabular-nums">×{s.count}</span>
                  </li>
                ))
              ) : (
                <li className="text-xs text-muted-foreground italic">{t("noData")}</li>
              )}
            </ul>
          </div>

          <div>
            <div className="mb-3 flex items-center gap-2 text-sm font-medium text-foreground">
              <AlertCircle className="h-4 w-4 text-orange-500" />
              {t("recurringGaps")}
            </div>
            <ul className="space-y-2">
              {recurringGaps.length > 0 ? (
                recurringGaps.map((g: any) => (
                  <li key={g.name} className="flex items-center justify-between text-sm">
                    <span className="text-foreground">{g.name}</span>
                    <span className="text-xs text-muted-foreground tabular-nums">×{g.count}</span>
                  </li>
                ))
              ) : (
                <li className="text-xs text-muted-foreground italic">{t("noData")}</li>
              )}
            </ul>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}