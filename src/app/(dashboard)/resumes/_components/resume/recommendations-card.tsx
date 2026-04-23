import { useTranslations } from "next-intl";
import { Card, CardContent } from "@/components/ui/card";
import { Sparkles } from "lucide-react";

interface RecommendationsCardProps {
  recommendations: string[];
}

export function RecommendationsCard({
  recommendations,
}: RecommendationsCardProps) {
  const t = useTranslations("Pages.addResumePage.analyze");

  return (
    <Card className="overflow-hidden border-border/40 bg-linear-to-b from-card to-card/50 shadow-sm">
      <CardContent className="p-6">
        <div className="mb-8 flex items-center gap-3">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-full border border-primary/20 bg-primary/5 shadow-inner">
            <div className="absolute inset-0 rounded-full bg-primary/10 blur-sm -z-10" />
            <div className="flex h-7 w-7 items-center justify-center rounded-full border border-primary/10 bg-background shadow-sm">
              <Sparkles className="h-4 w-4" />
            </div>
          </div>
          <h3 className="text-[11px] font-black uppercase tracking-[0.3em] text-muted-foreground/80">
            {t("aiRecommendations")}
          </h3>
        </div>

        <div className="space-y-4">
          {recommendations.map((recommendation, index) => (
            <div
              key={index}
              className="group relative flex items-start gap-4 rounded-xl border border-transparent p-4 transition-all duration-300 hover:border-border/60 hover:bg-background/50 hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)]"
            >
              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-muted/50 text-[10px] font-bold text-muted-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                {index + 1}
              </div>
              <div className="flex-1">
                <p className="text-[13.5px] leading-[1.6] text-muted-foreground transition-colors group-hover:text-foreground">
                  {recommendation}
                </p>
              </div>
              <div className="mt-2 h-1 w-1 rounded-full bg-primary opacity-0 transition-opacity group-hover:opacity-100" />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
