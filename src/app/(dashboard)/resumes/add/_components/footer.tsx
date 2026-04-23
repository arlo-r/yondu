"use client";
import { useTranslations } from "next-intl";
import { CircleAlertIcon, Save } from "lucide-react";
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
export function Footer({
  saveAction,
  cancelAction,
  status,
  loading,
}: {
  saveAction: () => void;
  cancelAction: () => void;
  status: boolean;
  loading: boolean;
}) {
  const t = useTranslations("Pages.addResumePage");
  return (
    <div className="fixed bottom-0 left-0 right-0 border-t bg-background/80 backdrop-blur-md p-4 z-50">
      <div className="container mx-auto flex justify-between items-center">
        <p className="hidden sm:flex gap-2 text-muted-foreground text-xs items-center">
          <CircleAlertIcon className="size-3 shrink-0 text-primary/60" />
          {t("footerNote")}
        </p>

        <div className="flex gap-3 w-full sm:w-auto">
          <AlertDialog>
            <AlertDialogTrigger
              render={<Button variant="destructive-outline" />}
            >
              {t("cancelButton")}
            </AlertDialogTrigger>
            <AlertDialogPopup>
              <AlertDialogHeader>
                <AlertDialogTitle>
                  {t("cancelTitle")}
                </AlertDialogTitle>
                <AlertDialogDescription>
                  {t("cancelDescription")}
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogClose render={<Button variant="ghost" />}>
                  {t("cancelDismiss")}
                </AlertDialogClose>
                <AlertDialogClose
                  onClick={cancelAction}
                  render={<Button variant="destructive" />}
                >
                  {t("cancelConfirm")}
                </AlertDialogClose>
              </AlertDialogFooter>
            </AlertDialogPopup>
          </AlertDialog>
          <Button
            onClick={saveAction}
            loading={loading}
            className="px-8 shadow-lg shadow-primary/20 flex-1 sm:flex-none"
            disabled={status}
          >
            <Save className="mr-2 h-4 w-4" />
            {t("saveButton")}
          </Button>
        </div>
      </div>
    </div>
  );
}
