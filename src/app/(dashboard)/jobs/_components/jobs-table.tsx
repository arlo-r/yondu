"use client";

import { Eye, Trash2, Building2, MapPin, Calendar } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipPopup, TooltipTrigger } from "@/components/ui/tooltip";
import Link from "next/link";
import { ConfirmModal } from "@/components/shared/confirm-modal";
import { useTranslations } from "next-intl"; // اضافه شد
import { EmptyState } from "@/components/shared/empty-state";
import { PageLoader } from "@/components/shared/page-loader";
import { Job } from "./types";

interface JobsTableProps {
  isLoading: boolean;
  jobs: Job[];
  onRemove: (id: string) => void;
  actionDisable: boolean;
  isDeleting: boolean;
  deletingId?: string | number;
}

const statusColors: Record<Job["status"], string> = {
  Applied: "bg-secondary text-secondary-foreground",
  Interview: "bg-blue-500/15 text-blue-600 border-blue-500/20",
  Offer: "bg-emerald-500/15 text-emerald-600 border-emerald-500/20",
  Rejected: "bg-destructive/15 text-destructive border-destructive/20",
};

const remoteTypeColors: Record<Job["remote_type"], string> = {
  remote: "bg-teal-500/15 text-teal-600 border-teal-500/20",
  "On-site": "bg-amber-500/15 text-amber-600 border-amber-500/20",
  Hybrid: "bg-indigo-500/15 text-indigo-600 border-indigo-500/20",
};

function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function JobsTable({
  isLoading,
  jobs,
  onRemove,
  actionDisable,
  isDeleting,
  deletingId,
}: JobsTableProps) {
  const t = useTranslations("Pages.jobsPage.table");
  const tc = useTranslations("Common");

  if (isLoading) {
    return <PageLoader />;
  }
  if (jobs.length === 0) {
    return (
      <EmptyState
        title={t("empty.title")}
        description={t("empty.description")}
        icon={Building2}
      />
    );
  }

  return (
    <Table>
      <TableHeader>
        <TableRow className="hover:bg-transparent">
          <TableHead className="w-70">{t("columns.position")}</TableHead>
          <TableHead className="w-37.5">{t("columns.location")}</TableHead>
          <TableHead className="w-20">{t("columns.type")}</TableHead>
          <TableHead className="w-30">{t("columns.platform")}</TableHead>
          <TableHead className="w-20">{t("columns.status")}</TableHead>
          <TableHead className="w-30">{t("columns.applied")}</TableHead>
          <TableHead className="w-10">{t("columns.actions")}</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {jobs.map((job) => (
          <TableRow key={job.id} className="group">
            <TableCell>
              <div className="space-y-1">
                <div className="font-medium text-foreground">{job.title}</div>
                <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  <Building2 className="size-3.5" />
                  {job.company_name}
                </div>
              </div>
            </TableCell>
            <TableCell>
              <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                <MapPin className="size-3.5 shrink-0" />
                <span className="truncate">{job.location}</span>
              </div>
            </TableCell>
            <TableCell>
              <Badge
                variant="outline"
                className={remoteTypeColors[job.remote_type]}
              >
                {tc(`workTypes.${job.remote_type}`)}
              </Badge>
            </TableCell>
            <TableCell>
              <span className="text-sm text-muted-foreground">
                {job.platform}
              </span>
            </TableCell>
            <TableCell>
              <Badge variant="outline" className={statusColors[job.status]}>
                {tc(`applicationStatus.${job.status}`)}
              </Badge>
            </TableCell>
            <TableCell>
              <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                <Calendar className="size-3.5" />
                {formatDate(job.applied_at)}
              </div>
            </TableCell>
            <TableCell>
              <div className="w-full flex items-center gap-1 ">
                <Tooltip>
                  <TooltipTrigger
                    render={
                      <Button
                        variant="ghost"
                        size="icon-sm"
                        render={<Link href={`/jobs/${job.id}`} />}
                        aria-label={t("actions.view")}
                        disabled={actionDisable}
                      >
                        <Eye className="size-4" />
                      </Button>
                    }
                  />
                  <TooltipPopup>{t("actions.view")}</TooltipPopup>
                </Tooltip>

                <Tooltip>
                  <TooltipTrigger
                    render={
                      <ConfirmModal
                        disable={isDeleting && deletingId === job.id}
                        trigger={<Trash2 className="size-4 text-destructive" />}
                        title={t("deleteModal.title")}
                        description={t("deleteModal.description", {
                          title: job.title,
                          company: job.company_name,
                        })}
                        cancelText={tc("cancel")}
                        confirmText={tc("confirm")}
                        onConfirm={() => onRemove(job.id)}
                      />
                    }
                  />
                  <TooltipPopup>{t("actions.remove")}</TooltipPopup>
                </Tooltip>
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
