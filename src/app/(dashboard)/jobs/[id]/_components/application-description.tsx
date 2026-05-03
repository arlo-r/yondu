"use client";

import { useTranslations } from "next-intl";
import { Briefcase } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function ApplicationDescription({
  description,
}: {
  description: string;
}) {
  const t = useTranslations("Pages.jobPage");

  return (
    <Card>
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Briefcase className="size-4 text-muted-foreground" />
          {t("applicationDescription.title")}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col h-[calc(100%-8rem)]">
        <div className="whitespace-pre-line leading-relaxed">
          {description}
        </div>
      </CardContent>
    </Card>
  );
}
