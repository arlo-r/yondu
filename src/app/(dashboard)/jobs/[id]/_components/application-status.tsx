import { useTranslations } from "next-intl";
import { FileText, StickyNote, Edit } from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { AppSelect } from "@/components/shared/app-select";
import { Field, FieldLabel } from "@/components/ui/field";
import { Fieldset } from "@/components/ui/fieldset";
import { Textarea } from "@/components/ui/textarea";

import { APPLICATION_STATUS } from "@/constants/application-status";
import { useState } from "react";
import { Button } from "@/components/ui/button";
export function ApplicationStatus({
  status,
  notes,
  isUpdating,
  onUpdate,
}: {
  status: string;
  notes?: string;
  isUpdating?: boolean;
  onUpdate: (status: string, notes: string) => void;
}) {
  const t = useTranslations("Pages.jobPage.applicationStatus");
  const tc = useTranslations("Common");
  const [statusLocal, setStatusLocal] = useState(status);
  const [notesLocal, setNotesLocal] = useState(notes ?? "");

  return (
    <Card>
      <CardHeader className="pb-4">
        <CardTitle className="text-lg">{t("title")}</CardTitle>
        <CardDescription>{t("description")}</CardDescription>
      </CardHeader>
      <CardContent>
        <Fieldset className="max-w-full">
          <Field>
            <FieldLabel className="flex items-center gap-2">
              <FileText className="size-4 text-muted-foreground" />
              {t("fields.status")}
            </FieldLabel>
            <AppSelect
              options={APPLICATION_STATUS.map(({ value, label }) => ({
                value: value,
                label: tc(label),
              }))}
              value={statusLocal}
              onValueChange={(val) => {
                if (val !== null) {
                  setStatusLocal(val);
                }
              }}
              placeholder={t("placeholders.selectStatus")}
            />
          </Field>
          <Field>
            <FieldLabel className="flex items-center gap-2">
              <StickyNote className="size-4 text-muted-foreground" />
              {t("fields.notes")}
              <span className="text-xs font-medium opacity-40 tracking-tighter">
                {t("optional")}
              </span>
            </FieldLabel>
            <Textarea
              value={notesLocal}
              onChange={(e) => setNotesLocal(e.target.value)}
              placeholder={t("placeholders.notes")}
              className="min-h-24 resize-none"
            />
          </Field>
        </Fieldset>
        <Button

          onClick={() => onUpdate(statusLocal, notesLocal)}
          loading={isUpdating}
          disabled={statusLocal === status && notesLocal === (notes ?? "")}
          className="w-full mt-4 flex-[1.5] sm:flex-none sm:px-10 shadow-lg shadow-primary/20"
        >
          <Edit className="mr-2 h-4 w-4" />
          <span className=" hidden md:block">{tc("edit")}</span>
        </Button>
      </CardContent>
    </Card>
  );
}
