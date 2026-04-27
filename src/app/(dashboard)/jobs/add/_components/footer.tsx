"use client";
import { useTranslations } from "next-intl";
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
import { cn } from "@/lib/utils";
import Link from "next/link";

interface FooterProps {
  onSave: () => void;
  onAnalyze: () => void;
  onCancel: () => void;
  isLoading: boolean;
  isAIProcessing: boolean;
  isValid: boolean;
}
export function Footer({
  onSave,
  onAnalyze,
  onCancel,
  isLoading,
  isAIProcessing,
  isValid,
}: FooterProps) {
  const t = useTranslations("Pages.jobAddPage");

  return (
    <div className="fixed bottom-0 left-0 right-0 border-t bg-background/90 backdrop-blur-lg p-4 z-50 shadow-[0_-5px_20px_rgba(0,0,0,0.05)]">
      <div className="container max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
        {/* نوت راهنما - مخفی در موبایل‌های خیلی کوچک */}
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
              onClick={onAnalyze}
              loading={isAIProcessing}
              disabled={isAIProcessing || isLoading}
              variant="secondary" // یا outline برای اینکه وزن بصری کمتری نسبت به Save داشته باشد
              className="flex-1 sm:flex-none sm:px-6 bg-primary/5 hover:bg-primary/10 text-primary border-primary/20"
            >
              <Sparkles className="mr-2 h-4 w-4" />
              {t("analyzeButton")}
            </Button>

            {/* دکمه ذخیره - اقدام نهایی و اصلی */}
            <Button
              onClick={onSave}
              loading={isLoading}
              disabled={!isValid || isAIProcessing}
              className="flex-[1.5] sm:flex-none sm:px-10 shadow-lg shadow-primary/20"
            >
              <Save className="mr-2 h-4 w-4" />
              {t("saveButton")}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
