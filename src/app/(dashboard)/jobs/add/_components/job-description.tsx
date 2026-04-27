"use client";

import { useTranslations } from "next-intl";
import { Briefcase, Sparkles } from "lucide-react";
import { JobFormStore } from "@/store/job-form-store";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";

export default function JobDescription() {
  const t = useTranslations("Pages.jobAddPage");

  const jobDescription = JobFormStore((state) => state.jobDescription);
  const setField = JobFormStore((state) => state.setField);

  return (
    <Card className="h-full">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Briefcase className="size-4 text-muted-foreground" />
          {t("jobDescription.title")}
          <div className="flex flex-col ">
            <span className="text-[10px] text-muted-foreground/50">
              {t("fields.optional")}
            </span>
            <span className="text-[9px] text-primary/70 font-medium flex items-center gap-1">
              <Sparkles className="size-2" />
              {t("fields.aiRequired")}
            </span>
          </div>
        </CardTitle>
        <CardDescription>
          {t("jobDescription.description")}{" "}
          <small className="text-muted-foreground italic">
            ({t("jobDescription.hint")})
          </small>
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col h-[calc(100%-8rem)]">
        <Textarea
          value={jobDescription}
          maxLength={10000}
          onChange={(e) => setField("jobDescription", e.target.value)}
          placeholder={t("placeholders.pasteDescription")}
          className="flex-1 min-h-100 resize-none p-4 leading-relaxed"
        />
      </CardContent>
    </Card>
  );
}
