import { useTranslations } from "next-intl";
import { Card, CardContent } from "@/components/ui/card";
import { Briefcase, Building2, Calendar, Target } from "lucide-react";

interface ExperienceCardProps {
  experience: {
    title: string;
    company: string;
    duration: string;
    achievements: string[];
  }[];
}

export function ExperienceCard({ experience }: ExperienceCardProps) {
  const t = useTranslations("Pages.addResumePage.analyze");

  return (
    <Card className="overflow-hidden border-border/40 bg-linear-to-b from-card to-card/50 shadow-sm">
      <CardContent className="p-6">
        <div className="mb-8 flex items-center gap-2">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-full border border-primary/20 bg-primary/5 shadow-inner">
            <div className="absolute inset-0 rounded-full bg-primary/10 blur-sm -z-10" />
            <div className="flex h-7 w-7 items-center justify-center rounded-full border border-primary/10 bg-background shadow-sm">
              <Briefcase className="h-4 w-4" />
            </div>
          </div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-foreground/80">
            {t("experience")}
          </h3>
        </div>

        <div className="space-y-10">
          {experience.map((job, index) => (
            <div
              key={`${job.company}-${index}`}
              className="group relative pl-8 before:absolute before:left-1.75 before:top-6 before:h-[calc(100%+24px)] before:w-px before:bg-border/40 last:before:hidden"
            >
              <div className="absolute left-0 top-1.5 h-4 w-4 rounded-full border-2 border-primary/20 bg-background transition-all duration-300 group-hover:border-primary group-hover:scale-110" />

              <div className="flex flex-col gap-3">
                <div className="space-y-1">
                  <h4 className="text-[16px] font-bold leading-none text-foreground group-hover:text-primary transition-colors">
                    {job.title}
                  </h4>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-muted-foreground/70">
                    <div className="flex items-center gap-1.5">
                      <Building2 className="h-3.5 w-3.5 opacity-50" />
                      <span className="font-medium">{job.company}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 opacity-50" />
                      <span>{job.duration}</span>
                    </div>
                  </div>
                </div>

                {job.achievements.length > 0 && (
                  <div className="grid gap-2">
                    {job.achievements.map((achievement, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-3 rounded-lg border border-transparent p-2 transition-all hover:border-border/40 hover:bg-muted/30"
                      >
                        <Target className="mt-1 h-3 w-3 shrink-0 text-primary/40 group-hover:text-primary/60" />
                        <p className="text-[13px] leading-relaxed text-muted-foreground/90">
                          {achievement}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
