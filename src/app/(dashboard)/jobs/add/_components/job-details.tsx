"use client";
import { useTranslations } from "next-intl";
import { Building2, Briefcase, MapPin, Sparkles, Laptop } from "lucide-react";
import { JobFormStore } from "@/store/job-form-store";
import { WORK_TYPES } from "@/constants/work-types";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { AppSelect } from "@/components/shared/app-select";
import { Field, FieldLabel } from "@/components/ui/field";
import { Fieldset } from "@/components/ui/fieldset";

export default function JobDetails() {
  const t = useTranslations("Pages.jobAddPage");
  const tc = useTranslations("Common");

  const companyName = JobFormStore((state) => state.companyName);
  const jobTitle = JobFormStore((state) => state.jobTitle);
  const location = JobFormStore((state) => state.location);
  const workType = JobFormStore((state) => state.workType);
  const setField = JobFormStore((state) => state.setField);

  return (
    <Card className="border-dashed border-primary/30 bg-primary/2">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Sparkles className="size-4 text-primary" />
              {t("jobDetails.title")}
            </CardTitle>
            <CardDescription className="mt-1">
              {t("jobDetails.description")}
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Fieldset className="max-w-full">
          <Field>
            <FieldLabel className="flex items-center gap-2">
              <Briefcase className="size-4 text-muted-foreground" />
              {t("fields.jobTitle")}
            </FieldLabel>
            <Input
              value={jobTitle}
              onChange={(e) => setField("jobTitle", e.target.value)}
              placeholder={t("placeholders.jobTitleExample")}
            />
          </Field>
          <Field>
            <FieldLabel className="flex items-center gap-2">
              <Building2 className="size-4 text-muted-foreground" />
              {t("fields.companyName")}
              <span className="text-xs font-medium opacity-40 tracking-tighter">
                {t("fields.optional")}
              </span>
            </FieldLabel>
            <Input
              value={companyName}
              onChange={(e) => setField("companyName", e.target.value)}
              placeholder={t("placeholders.companyExample")}
            />
          </Field>

          <Field>
            <FieldLabel className="flex items-center gap-2">
              <MapPin className="size-4 text-muted-foreground" />
              {t("fields.location")}
              <span className="text-xs font-medium opacity-40 tracking-tighter">
                {t("fields.optional")}
              </span>
            </FieldLabel>
            <Input
              value={location}
              onChange={(e) => setField("location", e.target.value)}
              placeholder={t("placeholders.locationExample")}
            />
          </Field>

          <Field>
            <FieldLabel className="flex items-center gap-2">
              <Laptop className="size-4 text-muted-foreground" />
              {t("fields.workType")}
              <span className="text-xs font-medium opacity-40 tracking-tighter">
                {t("fields.optional")}
              </span>
            </FieldLabel>
            <AppSelect
              options={WORK_TYPES.map(({ value, label }) => ({
                value: value,
                label: tc(label),
              }))}
              value={workType}
              onValueChange={(val) => setField("workType", val)}
              placeholder={t("placeholders.selectWorkType")}
            />
          </Field>
        </Fieldset>
      </CardContent>
    </Card>
  );
}
