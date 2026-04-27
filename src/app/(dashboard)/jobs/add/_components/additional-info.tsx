"use client";

import { useTranslations } from "next-intl";
import { DollarSign, StickyNote } from "lucide-react";
import { JobFormStore } from "@/store/job-form-store";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Field, FieldLabel } from "@/components/ui/field";
import { Fieldset } from "@/components/ui/fieldset";

export default function AdditionalInfo() {
  const t = useTranslations("Pages.jobAddPage");

  const salary = JobFormStore((state) => state.salary);
  const notes = JobFormStore((state) => state.notes);
  const setField = JobFormStore((state) => state.setField);

  return (
    <Card>
      <CardHeader className="pb-4">
        <CardTitle className="text-lg">{t("additionalInfo.title")}</CardTitle>
      </CardHeader>
      <CardContent>
        <Fieldset className="max-w-full">
          <Field>
            <FieldLabel className="flex items-center gap-2">
              <DollarSign className="size-4 text-muted-foreground" />
              {t("fields.salaryRange")}
              <span className="text-xs font-medium opacity-40 tracking-tighter">
                {t("fields.optional")}
              </span>
            </FieldLabel>
            <Input
              value={salary}
              onChange={(e) => setField("salary", e.target.value)}
              placeholder={t("placeholders.salaryExample")}
            />
          </Field>

          <Field>
            <FieldLabel className="flex items-center gap-2">
              <StickyNote className="size-4 text-muted-foreground" />
              {t("fields.notes")}
              <span className="text-xs font-medium opacity-40 tracking-tighter">
                {t("fields.optional")}
              </span>
            </FieldLabel>
            <Textarea
              value={notes}
              onChange={(e) => setField("notes", e.target.value)}
              placeholder={t("placeholders.notesHint")}
              className="min-h-24 resize-none"
            />
          </Field>
        </Fieldset>
      </CardContent>
    </Card>
  );
}
