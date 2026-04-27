import { useEffect } from "react";
import { JobFormStore } from "@/store/job-form-store";
import { useTranslations } from "next-intl";
import { format } from "date-fns";
import { FileText, CalendarIcon, Globe } from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectItem,
  SelectPopup,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { Field, FieldLabel } from "@/components/ui/field";
import { Fieldset } from "@/components/ui/fieldset";
import { cn } from "@/lib/utils";
import { JOB_PLATFORMS } from "@/constants/platforms";
export default function ApplicationDetails({
  resumes,
}: {
  resumes: { id: string; name: string }[];
}) {
  const t = useTranslations("Pages.jobAddPage");

  const resumeId = JobFormStore((state) => state.resumeId);
  const platform = JobFormStore((state) => state.platform);
  const appliedDate = JobFormStore((state) => state.appliedDate);
  const setField = JobFormStore((state) => state.setField);
  useEffect(() => {
    if (resumes.length > 0 && resumeId) {
      const exists = resumes.some((r) => r.id === resumeId);
      if (!exists) {
        setField("resumeId", null);
      }
    }
  }, [resumes, resumeId, setField]);
  useEffect(() => {
    if (platform) {
      const exists = JOB_PLATFORMS.some((r) => r.value === platform);
      if (!exists) {
        setField("platform", null);
      }
    }
  }, [platform, setField]);

  return (
    <Card>
      <CardHeader className="pb-4">
        <CardTitle className="text-lg">
          {t("applicationDetails.title")}
        </CardTitle>
        <CardDescription>{t("applicationDetails.description")}</CardDescription>
      </CardHeader>
      <CardContent>
        <Fieldset className="max-w-full">
          <Field>
            <FieldLabel className="flex items-center gap-2">
              <FileText className="size-4 text-muted-foreground" />
              {t("fields.resume")}
            </FieldLabel>
            <Select
              items={resumes.map(({ id, name }) => ({
                value: id,
                label: name,
              }))}
              value={resumeId}
              onValueChange={(val) => setField("resumeId", val)}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder={t("placeholders.selectResume")} />
              </SelectTrigger>
              <SelectPopup>
                {resumes.map(({ name, id }) => (
                  <SelectItem key={id} value={id}>
                    {name}
                  </SelectItem>
                ))}
              </SelectPopup>
            </Select>
          </Field>

          <Field>
            <FieldLabel className="flex items-center gap-2">
              <Globe className="size-4 text-muted-foreground" />
              {t("fields.platform")}
            </FieldLabel>

            <Select
              items={JOB_PLATFORMS.map(({ value, label }) => ({
                value: value,
                label: t(label),
              }))}
              value={platform}
              onValueChange={(val) => setField("platform", val)}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder={t("placeholders.selectPlatform")} />
              </SelectTrigger>
              <SelectPopup>
                {JOB_PLATFORMS.map(({ label, value }) => (
                  <SelectItem key={value} value={value}>
                    {t(label)}
                  </SelectItem>
                ))}
              </SelectPopup>
            </Select>
          </Field>

          <Field>
            <FieldLabel className="flex items-center gap-2">
              <CalendarIcon className="size-4 text-muted-foreground" />
              {t("fields.appliedDate")}
            </FieldLabel>
            <Popover>
              <PopoverTrigger
                render={
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !appliedDate && "text-muted-foreground",
                    )}
                  >
                    <CalendarIcon className="mr-2 size-4" />
                    {appliedDate
                      ? format(appliedDate, "PPP")
                      : t("placeholders.pickDate")}
                  </Button>
                }
              />
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={appliedDate}
                  onSelect={(val) => setField("appliedDate", val)}
                />
              </PopoverContent>
            </Popover>
          </Field>
        </Fieldset>
      </CardContent>
    </Card>
  );
}
