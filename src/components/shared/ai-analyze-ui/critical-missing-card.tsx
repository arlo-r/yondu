import { useTranslations } from "next-intl";
import { Card, CardContent } from "@/components/ui/card";
import { Target } from "lucide-react";

interface CriticalMissingCardProps {
  keywords?: string[];
}

export function CriticalMissingCard({ keywords }: CriticalMissingCardProps) {
  const t = useTranslations("Common.analyze");
  if (!keywords) return null;
  return (
    <Card className="overflow-hidden border-border/40 bg-linear-to-b from-card to-card/50 shadow-sm">
      <CardContent className="p-6">
        <div className="mb-6 flex items-center gap-2 text-destructive">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-full border border-primary/20 bg-destructive/10 shadow-inner">
            <div className="absolute inset-0 rounded-full bg-primary/10 blur-sm -z-10" />
            <div className="flex h-7 w-7 items-center justify-center rounded-full border border-primary/10 bg-background shadow-sm">
              <Target className="h-4 w-4" />
            </div>
          </div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-destructive/80">
            {t("criticalKeywords")}
          </h3>
        </div>

        <div className="grid gap-8">
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {keywords.map((keyword) => (
                <div
                  key={keyword}
                  className="group flex items-center gap-1.5 rounded-full border border-border/50 bg-background/40 px-3 py-1 text-[12px] font-medium text-primary transition-all hover:border-primary/30 hover:shadow-[0_4px_12px_rgba(0,0,0,0.03)]"
                >
                  <span className="h-1 w-1 rounded-full bg-destructive/40 group-hover:bg-destructive group-hover:scale-125 transition-all" />
                  {keyword}
                </div>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
