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
  SelectContent,
  SelectItem,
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
              value={resumeId}
              onValueChange={(val) => setField("resumeId", val)}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder={t("placeholders.selectResume")} />
              </SelectTrigger>
              <SelectContent>
                {resumes.map(({ name, id }) => (
                  <SelectItem key={id} value={id}>
                    {name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>

          <Field>
            <FieldLabel className="flex items-center gap-2">
              <Globe className="size-4 text-muted-foreground" />
              {t("fields.platform")}
            </FieldLabel>
            <Select
              value={platform}
              onValueChange={(val) => setField("platform", val)}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder={t("placeholders.selectPlatform")} />
              </SelectTrigger>
              <SelectContent>
                {JOB_PLATFORMS.map((item) => (
                  <SelectItem key={item.id} value={item.id}>
                    {t(item.labelKey)}
                  </SelectItem>
                ))}
              </SelectContent>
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
