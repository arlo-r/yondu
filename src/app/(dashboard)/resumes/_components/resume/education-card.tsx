import { useTranslations } from "next-intl";
import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap, CalendarDays, School } from "lucide-react";

interface EducationCardProps {
  education: {
    degree: string;
    institution: string;
    graduation_year: string;
  }[];
}

export function EducationCard({ education }: EducationCardProps) {
  const t = useTranslations("Pages.addResumePage.analyze");

  return (
    <Card className="overflow-hidden border-border/40 bg-linear-to-b from-card to-card/50 shadow-sm">
      <CardContent className="p-6">
        <div className="mb-6 flex items-center gap-2">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-full border border-primary/20 bg-primary/5 shadow-inner">
            <div className="absolute inset-0 rounded-full bg-primary/10 blur-sm -z-10" />
            <div className="flex h-7 w-7 items-center justify-center rounded-full border border-primary/10 bg-background shadow-sm">
              <GraduationCap className="h-4 w-4" />
            </div>
          </div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-foreground/80">
            {t("education")}
          </h3>
        </div>

        <div className="space-y-6">
          {education.map((edu, index) => (
            <div
              key={`${edu.institution}-${index}`}
              className="group relative pl-6 before:absolute before:left-1.75 before:top-5.5 before:h-full before:w-px before:bg-border/40 last:before:hidden"
            >
              <div className="absolute left-0 top-1.5 h-3.5 w-3.5 rounded-full border-2 border-primary/20 bg-background transition-colors group-hover:border-primary" />

              <div className="flex flex-col gap-1.5">
                <h4 className="text-[15px] font-bold leading-none text-foreground group-hover:text-primary transition-colors">
                  {edu.degree}
                </h4>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-muted-foreground/80">
                  <div className="flex items-center gap-1.5">
                    <School className="h-3.5 w-3.5 opacity-50" />
                    <span>{edu.institution}</span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <CalendarDays className="h-3.5 w-3.5 opacity-50" />
                    <span className="font-medium">{edu.graduation_year}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
