"use client";
import { useTranslations } from "next-intl";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Info } from "lucide-react";
interface ATSScoreCardProps {
  score?: number;
  type?: "resume" | "job";
}

export function ATSScoreCard({ score, type = "resume" }: ATSScoreCardProps) {
  const t = useTranslations("Common.analyze");
  if (!score) return null;
  const scoreColor =
    score >= 80
      ? "text-emerald-500"
      : score >= 60
        ? "text-amber-500"
        : "text-rose-500";
  const circumference = 2 * Math.PI * 42;
  const offset = circumference - (score / 100) * circumference;
  if (score === undefined || score === null || isNaN(Number(score))) {
    return null;
  }
  return (
    <Card className="group overflow-hidden border-border/40 bg-linear-to-b from-card to-card/50 shadow-sm">
      <CardContent className="flex flex-col items-center p-8">
        <div className="relative flex items-center justify-center">
          <svg className="h-32 w-32 -rotate-90">
            <circle
              cx="64"
              cy="64"
              r="42"
              fill="none"
              stroke="currentColor"
              strokeWidth="4"
              className="text-muted/10"
            />
            <circle
              cx="64"
              cy="64"
              r="42"
              fill="none"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="round"
              style={{
                strokeDasharray: circumference,
                strokeDashoffset: offset,
              }}
              className={cn(
                "transition-all duration-1000 ease-in-out",
                scoreColor,
              )}
            />
          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span
              className={cn("text-3xl font-light tracking-tighter", scoreColor)}
            >
              {score}
              <span className="text-sm opacity-50">%</span>
            </span>
          </div>
        </div>

        <div className="mt-4 text-center">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground/60">
            {t(type === "resume" ? "atsScore" : "matchScore")}
          </p>
        </div>
        <div className="mt-6 flex items-start gap-2 px-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <Info className="mt-0.5 w-3 shrink-0 text-muted-foreground/50" />
          <p className="text-[10px] leading-relaxed text-muted-foreground/70 italic">
            {t("scoreNotic")}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
