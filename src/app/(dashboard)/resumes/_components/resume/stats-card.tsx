
import { useTranslations } from "next-intl";
import { Card, CardContent } from "@/components/ui/card";
import {
  Briefcase,
  GraduationCap,
  Zap,
} from "lucide-react";

interface StatsCardProps {
  stats: {
    skills_count: number;
    roles_count: number;
    degrees_count: number;
  };
}

export function StatsCard({ stats }: StatsCardProps) {
  const t = useTranslations("Pages.addResumePage.analyze");

  const items = [
    { label: t("roles"), value: stats.roles_count, icon: Briefcase },
    { label: t("skills"), value: stats.skills_count, icon: Zap }, // Zap حس AI مدرن‌تری دارد
    { label: t("degrees"), value: stats.degrees_count, icon: GraduationCap },
  ];

  return (
    <Card className="overflow-hidden border-border/40 bg-linear-to-b from-card to-card/50 shadow-sm">
      <CardContent className="grid grid-cols-3 p-0">
        {items.map((item, index) => (
          <div
            key={item.label}
            className={`group relative flex flex-col items-center justify-center py-6 transition-all hover:bg-primary/[0.02] 
              ${index !== items.length - 1 ? "border-r border-border/30" : ""}`}
          >
            {/* آیکون بسیار کوچک و کمرنگ در پس‌زمینه (ظرافت سینیوری) */}
            <item.icon className="absolute top-2 right-2 h-3 w-3 opacity-0 transition-opacity group-hover:opacity-20" />

            <div className="flex flex-col items-center gap-1">
              <span className="text-3xl font-light tracking-tighter text-foreground">
                {item.value}
              </span>
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">
                {item.label}
              </span>
            </div>

            {/* یک خط رنگی بسیار ریز که در هاور زیر هر بخش می‌آید */}
            <div className="absolute bottom-0 h-0.5 w-0 bg-primary transition-all duration-300 group-hover:w-1/2" />
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
