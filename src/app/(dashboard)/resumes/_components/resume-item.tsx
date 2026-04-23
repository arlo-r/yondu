import { useTranslations } from "next-intl";
import { FileText, Download, Eye, Trash2, FileEdit } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ConfirmModal } from "@/components/shared/confirm-modal";
import { Resume } from "./resume-list";
import { Tooltip, TooltipPopup, TooltipTrigger } from "@/components/ui/tooltip";

export function ResumeItem({
  resume,
  onRemove,
  onDownload,
  onShow,
  actionDisable
}: {
  resume: Resume;
  onRemove: (id: string) => void;
  onDownload: (id: string) => void;
  onShow: (id: string) => void;
  actionDisable:boolean
}) {
  const t = useTranslations("Pages.resumesPage");

  return (
    <div className="group flex items-center justify-between rounded-xl border border-border bg-card p-4 transition-all hover:border-foreground/20 hover:shadow-sm">
      <div className="flex items-center gap-4">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted">
          <FileText className="size-5 text-muted-foreground" />
        </div>
        <div className="min-w-0">
          <h3 className="truncate font-medium text-foreground">
            {resume.name}
          </h3>
          <div className="flex items-center gap-1 text-xs font-medium text-muted-foreground">
            <FileEdit className="h-3 w-3" />
            <time className="text-foreground/80">
              {new Date(resume.updated_at).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </time>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-1 opacity-0 transition-opacity group-hover:opacity-100 sm:opacity-100">
        <Tooltip>
          <TooltipTrigger
            render={
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={() => onShow(resume.id)}
                aria-label={t("actions.view")}
                disabled={actionDisable}
              >
                <Eye className="size-4" />
              </Button>
            }
          />
          <TooltipPopup>{t("tooltips.view")}</TooltipPopup>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger
            render={
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={() => onDownload(resume.id)}
                aria-label={t("actions.download")}
                disabled={actionDisable}
              >
                <Download className="size-4" />
              </Button>
            }
          />
          <TooltipPopup>{t("tooltips.download")}</TooltipPopup>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger
            render={
              <ConfirmModal
                trigger={<Trash2 className="size-4 text-destructive" />}
                title={t("deleteModal.title")}
                description={t("deleteModal.description", {
                  name: resume.name,
                })}
                cancelText={t("deleteModal.cancel")}
                confirmText={t("deleteModal.confirm")}
                onConfirm={() => onRemove(resume.id)}
              />
            }
          />
          <TooltipPopup>{t("tooltips.remove")}</TooltipPopup>
        </Tooltip>
      </div>
    </div>
  );
}
