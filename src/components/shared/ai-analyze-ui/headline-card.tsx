import { useTranslations } from "next-intl";
import { Card, CardContent } from "@/components/ui/card";
import { Type } from "lucide-react";

export function HeadLineCard({ value }: { value?: string }) {
  const t = useTranslations("Common.analyze");
  if (!value) return null;
  return (
    <Card className="overflow-hidden border-border/40 bg-linear-to-b from-card to-card/50 shadow-sm">
      <CardContent className="p-6">
        <div className="mb-6 flex items-center gap-2">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-full border border-primary/20 bg-primary/5 shadow-inner">
            <div className="absolute inset-0 rounded-full bg-primary/10 blur-sm -z-10" />
            <div className="flex h-7 w-7 items-center justify-center rounded-full border border-primary/10 bg-background shadow-sm">
              <Type className="size-4" />
            </div>
          </div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-foreground/80">
            {t("suggestedHeadline")}
          </h3>
        </div>
        <div className="grid gap-8 font-bold">{value}</div>
      </CardContent>
    </Card>
  );
}
