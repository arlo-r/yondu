import { useTranslations } from "next-intl";
import { Card, CardContent } from "@/components/ui/card";
import { Code2 } from "lucide-react";

interface SkillsCardProps {
  skills: {
    hard_skills: string[];
    soft_skills: string[];
  };
}

export function SkillsCard({ skills }: SkillsCardProps) {
  const t = useTranslations("Pages.addResumePage.analyze");

  return (
    <Card className="overflow-hidden border-border/40 bg-linear-to-b from-card to-card/50 shadow-sm">
      <CardContent className="p-6">
        <div className="mb-6 flex items-center gap-2">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-full border border-primary/20 bg-primary/5 shadow-inner">
            <div className="absolute inset-0 rounded-full bg-primary/10 blur-sm -z-10" />
            <div className="flex h-7 w-7 items-center justify-center rounded-full border border-primary/10 bg-background shadow-sm">
              <Code2 className="h-4 w-4" />
            </div>
          </div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-foreground/80">
            {t("skills")}
          </h3>
        </div>

        <div className="grid gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/50">
              <span className="h-px w-4 bg-primary/30" />
              {t("hardSkills")}
            </div>
            <div className="flex flex-wrap gap-2">
              {skills.hard_skills.map((skill) => (
                <div
                  key={skill}
                  className="rounded-full border border-border/50 bg-background/40 px-3 py-1 text-[12px] font-medium text-muted-foreground transition-all hover:border-primary/30 hover:text-primary hover:shadow-[0_4px_12px_rgba(0,0,0,0.03)]"
                >
                  {skill}
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/50">
              <span className="h-px w-4 bg-muted-foreground/30" />
              {t("softSkills")}
            </div>
            <div className="flex flex-wrap gap-2">
              {skills.soft_skills.map((skill) => (
                <div
                  key={skill}
                  className="rounded-full border border-border/40 bg-muted/5 px-3 py-1 text-[12px] font-medium text-muted-foreground/70 transition-all hover:border-foreground/20 hover:text-foreground"
                >
                  {skill}
                </div>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
