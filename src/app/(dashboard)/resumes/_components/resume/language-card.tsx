import { useTranslations } from "next-intl";
import { Card, CardContent } from "@/components/ui/card";
import { Languages } from "lucide-react";

interface LanguagesCardProps {
  languages: {
    language: string;
    level: string;
  }[];
}

export function LanguagesCard({ languages }: LanguagesCardProps) {
  const t = useTranslations("Pages.addResumePage.analyze");
  if (!languages || languages.length === 0) return null;

  return (
    <Card className="overflow-hidden border-border/40 bg-linear-to-b from-card to-card/50 shadow-sm">
      <CardContent className="p-6">
        <div className="mb-6 flex items-center gap-2">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-full border border-primary/20 bg-primary/5 shadow-inner">
            <div className="absolute inset-0 rounded-full bg-primary/10 blur-sm -z-10" />
            <div className="flex h-7 w-7 items-center justify-center rounded-full border border-primary/10 bg-background shadow-sm">
              <Languages className="h-4 w-4 text-primary/80" />
            </div>
          </div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-foreground/80">
            {t("languages")}
          </h3>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4">
            {languages.map((item, index) => (
              <div
                key={index}
                className="group flex items-center justify-between rounded-lg border border-border/30 bg-background/30 p-3 transition-colors hover:border-primary/20 hover:bg-background/50"
              >
                <div className="flex flex-col">
                  <span className="text-sm font-semibold text-foreground/90">
                    {item.language}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-black uppercase tracking-tighter text-muted-foreground/40">
                    {t("level")}
                  </span>
                  <div className="rounded-md bg-primary/10 px-2 py-0.5 text-[11px] font-bold text-primary">
                    {item.level}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
