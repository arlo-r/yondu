"use client";
import { useTranslations } from "next-intl";
import { JobFormStore } from "@/store/job-form-store";
import { CircleAlertIcon, Save, Sparkles, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogPopup,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import Link from "next/link";
import { JobMatchAction } from "@/actions/analyze-job";
import { toastManager } from "@/components/ui/toast";
import { useAddJob } from "@/hooks/queries/use-add-job";

export function Footer() {
  const { mutate, isPending } = useAddJob();
  const t = useTranslations("Pages.jobAddPage");
  const tc = useTranslations("Common");
  const resumeId = JobFormStore((state) => state.resumeId);
  const jobDescription = JobFormStore((state) => state.jobDescription);
  const isAIProcessing = JobFormStore((state) => state.isAIProcessing);
  const setField = JobFormStore((state) => state.setField);
  const updateFields = JobFormStore((state) => state.updateFieldsIfEmpty);
  const isAiEnabled = JobFormStore((state) => {
    const hasResume = !!state.resumeId;
    const hasEnoughDescription = state.jobDescription.trim().length >= 50;
    return hasResume && hasEnoughDescription;
  });
  const isSaveEnabled = JobFormStore((state) => {
    return (
      !!state.appliedDate &&
      !!state.resumeId &&
      !!state.platform &&
      !!state.jobTitle
    );
  });
  const Analyze = async () => {
    if (!resumeId) return;
    setField("isAIProcessing", true);
    try {
      const result = await JobMatchAction(resumeId, jobDescription);

      if (result.success && result.data) {
        setField("aiResult", result.data);
        updateFields(result.data.job_info);
      } else {
        toastManager.add({
          description: result.error || tc("errors.aiAnalysisError"),
          type: "error",
        });
      }
    } catch {
      toastManager.add({
        description: tc("errors.unexpectedError"),
        type: "error",
      });
    } finally {
      setField("isAIProcessing", false);
    }
  };
  return (
    <div className="fixed bottom-0 left-0 right-0 border-t bg-background/90 backdrop-blur-lg p-4 z-50 shadow-[0_-5px_20px_rgba(0,0,0,0.05)]">
      <div className="container max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
        <p className="hidden md:flex gap-2 text-muted-foreground text-[10px] lg:text-xs items-center max-w-75">
          <CircleAlertIcon className="size-3 shrink-0 text-primary/60" />
          {t("footerNote")}
        </p>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <AlertDialog>
            <AlertDialogTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  className="shrink-0 sm:hidden"
                />
              }
            >
              <X className="size-5" />
            </AlertDialogTrigger>

            <AlertDialogTrigger
              className="hidden sm:inline-flex"
              render={<Button variant="ghost" />}
            >
              {t("cancelButton")}
            </AlertDialogTrigger>

            <AlertDialogPopup>
              <AlertDialogHeader>
                <AlertDialogTitle>{t("cancelTitle")}</AlertDialogTitle>
                <AlertDialogDescription>
                  {t("cancelDescription")}
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogClose render={<Button variant="ghost" />}>
                  {t("cancelDismiss")}
                </AlertDialogClose>
                <AlertDialogClose
                  render={
                    <Button
                      variant="destructive"
                      render={<Link href="/jobs">{t("cancelConfirm")}</Link>}
                    />
                  }
                />
              </AlertDialogFooter>
            </AlertDialogPopup>
          </AlertDialog>

          <div className="flex gap-2 w-full">
            <Button
              onClick={Analyze}
              loading={isAIProcessing}
              disabled={isAIProcessing || isPending || !isAiEnabled}
              variant="secondary"
              className="flex-1 sm:flex-none sm:px-6 bg-primary/5 hover:bg-primary/10 text-primary border-primary/20"
            >
              <Sparkles className="mr-2 h-4 w-4" />
              <span className=" hidden md:block">{t("analyzeButton")}</span>
            </Button>

            <Button
              onClick={() => mutate()}
              loading={isPending}
              disabled={!isSaveEnabled || isAIProcessing}
              className="flex-[1.5] sm:flex-none sm:px-10 shadow-lg shadow-primary/20"
            >
              <Save className="mr-2 h-4 w-4" />
              <span className=" hidden md:block">{t("saveButton")}</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
