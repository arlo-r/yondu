import { useTranslations } from "next-intl";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, CircleAlert, Sparkles } from "lucide-react";
import { Separator } from "@/components/ui/separator";

interface AnalysisCardProps {
  analysis: {
    strengths?: string[];
    areas_to_improve?: string[];
  };
}

export function AnalysisCard({ analysis }: AnalysisCardProps) {
  const t = useTranslations("Common.analyze");
  if (!analysis.areas_to_improve && !analysis.strengths) return null;
  return (
    <Card className="overflow-hidden border-border/40 bg-linear-to-b from-card to-card/50 shadow-sm">
      <CardContent className="p-0">
        <div className="flex flex-col md:flex-row gap-4 w-full">
          <div className="p-6 grow">
            <div className="mb-4 flex items-center gap-2">
              <div className="rounded-full bg-emerald-500/10 p-1.5 text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="h-4 w-4" />
              </div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-foreground/80">
                {t("strengths")}
              </h3>
            </div>
            {analysis.strengths && (
              <div className="space-y-2">
                {analysis.strengths.map((strength, index) => (
                  <div
                    key={index}
                    className="group relative flex items-center gap-3 rounded-xl border border-transparent bg-emerald-500/3 px-3 py-2.5 transition-all hover:border-emerald-500/20 hover:bg-emerald-500/[0.06]"
                  >
                    <Sparkles className="h-3 w-3 text-emerald-500/40 transition-colors group-hover:text-emerald-500" />
                    <p className="text-sm leading-relaxed text-muted-foreground group-hover:text-foreground">
                      {strength}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="relative">
            <Separator
              orientation="vertical"
              className="absolute inset-y-8 left-0 hidden md:block"
            />
            <Separator orientation="horizontal" className="block md:hidden" />
          </div>

          <div className="p-6 grow">
            <div className="mb-4 flex items-center gap-2">
              <div className="rounded-full bg-amber-500/10 p-1.5 text-amber-600 dark:text-amber-400">
                <CircleAlert className="h-4 w-4" />
              </div>
              <h3 className="text-sm font-bold uppercase tracking-wider text-foreground/80">
                {t("areasToImprove")}
              </h3>
            </div>
            {analysis.areas_to_improve && (
              <div className="space-y-2">
                {analysis.areas_to_improve.map((area, index) => (
                  <div
                    key={index}
                    className="group flex items-center gap-3 rounded-xl border border-transparent bg-amber-500/3 px-3 py-2.5 transition-all hover:border-amber-500/20 hover:bg-amber-500/[0.06]"
                  >
                    <div className="h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500/30 group-hover:bg-amber-500" />
                    <p className="text-sm leading-relaxed text-muted-foreground group-hover:text-foreground">
                      {area}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
