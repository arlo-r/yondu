import { useTranslations } from "next-intl";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Workflow,
  FileUser,
  BotMessageSquare,
  MapPin,
  FileText,
  Briefcase,
  Globe2,
} from "lucide-react";

interface CandidateHeaderProps {
  name: string;
  role: string;
  summary: string;
  location?: string;
  company?: string;
  language?: string;
  type?: "resume" | "job";
}

export function CandidateHeader({
  name,
  role,
  summary,
  location,
  company,
  language,
  type = "resume",
}: CandidateHeaderProps) {
  const t = useTranslations("Common.analyze");
  return (
    <Card className="overflow-hidden border-border/40 bg-linear-to-b from-card to-card/50 shadow-sm">
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-3">
                <div className="relative flex h-14 w-14 items-center justify-center rounded-full border border-primary/20 bg-primary/5 shadow-inner">
                  <div className="absolute inset-0 rounded-full bg-primary/10 blur-sm -z-10" />
                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-primary/10 bg-background shadow-sm">
                    {type === "resume" ? (
                      <FileUser className="size-5 text-primary/80" />
                    ) : (
                      <FileText className="size-5 text-primary/80" />
                    )}
                  </div>
                </div>
                <div>
                  <h1 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                    {name}
                  </h1>
                  <div className="flex items-center gap-1 mt-1">
                    {type === "resume" ? (
                      <>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Workflow aria-hidden="true" className="size-3.5" />
                          <span>{role}</span>
                        </div>
                        <Separator orientation="vertical" />
                        {location && (
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <MapPin aria-hidden="true" className="size-3.5" />
                            <span>{location}</span>
                          </div>
                        )}
                      </>
                    ) : (
                      <>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Briefcase aria-hidden="true" className="size-3.5" />
                          {company}
                        </div>
                        {location && (
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <MapPin aria-hidden="true" className="size-3.5" />
                            {location}
                          </div>
                        )}
                        {language && (
                          <div className="flex items-center gap-1 text-xs text-amber-600 font-medium">
                            <Globe2 aria-hidden="true" className="size-3.5" />
                            {language}
                          </div>
                        )}
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
            <div className="hidden items-center gap-1.5 rounded-full border border-border bg-secondary/50 px-2.5 py-1 text-secondary-foreground shadow-sm sm:flex">
              <BotMessageSquare className="size-3.5 text-muted-foreground" />
              <span className="text-xs font-medium">{t("aiInsights")}</span>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
            {summary}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
