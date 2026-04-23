import { useTranslations } from "next-intl";
import { Activity, CheckCircle2 } from "lucide-react";

interface StabilityInsightProps {
  stability: string;
}

export function StabilityInsight({ stability }: StabilityInsightProps) {
  const t = useTranslations("Pages.addResumePage.analyze");

  const isPositive =
    !stability.toLowerCase().includes("gap") &&
    !stability.toLowerCase().includes("frequent");

  return (
    <div className="flex items-start gap-3 rounded-lg border border-primary/10 bg-primary/5 p-3">
      {isPositive ? (
        <CheckCircle2 className="mt-0.5 h-4 w-4 text-emerald-500" />
      ) : (
        <Activity className="mt-0.5 h-4 w-4 text-amber-500" />
      )}
      <div className="space-y-1">
        <p className="text-[10px] font-black uppercase tracking-wider text-primary/70">
          {t("careerStability")}
        </p>
        <p className="text-xs leading-relaxed text-muted-foreground">
          {stability}
        </p>
      </div>
    </div>
  );
}
