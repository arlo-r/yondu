import { useTranslations } from "next-intl";
import { Card, CardContent } from "@/components/ui/card";
import { RefreshCcw, Lightbulb } from "lucide-react";

interface ActionPlanCardProps {
  top_adjustment?: string;
  interview_tip?: string;
}

export function ActionPlanCard({
  top_adjustment,
  interview_tip,
}: ActionPlanCardProps) {
  const t = useTranslations("Common.analyze");
  if (!top_adjustment && !interview_tip) return null;
  return (
    <Card className="overflow-hidden border-border/40 bg-linear-to-b from-card to-card/50 shadow-sm">
      <CardContent className="p-0">
        <div className="divide-y divide-border/40">
          {top_adjustment && (
            <div className="flex gap-4 p-6 transition-colors hover:bg-muted/10">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center text-primary">
                <RefreshCcw className="size-5" />
              </div>
              <div className="space-y-1">
                <span className="text-[11px] font-bold uppercase tracking-tight text-primary/80">
                  {t("topAdjustment")}
                </span>
                <p className="text-sm leading-relaxed text-foreground/90">
                  {top_adjustment}
                </p>
              </div>
            </div>
          )}
          {interview_tip && (
            <div className="flex gap-4 p-6 transition-colors hover:bg-muted/10">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center text-amber-600">
                <Lightbulb className="size-5" />
              </div>
              <div className="space-y-1">
                <span className="text-[11px] font-bold uppercase tracking-tight text-amber-600/80">
                  {t("interviewTip")}
                </span>
                <p className="text-sm leading-relaxed text-foreground/90">
                  {interview_tip}
                </p>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
