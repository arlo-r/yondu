"use client";

import { useTranslations } from "next-intl";
import { AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface PageErrorProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
  showRetry?: boolean;
  className?: string;
}

export function PageError({
  title,
  message,
  onRetry,
  showRetry = true,
  className,
}: PageErrorProps) {
  const t = useTranslations("Common.errors");

  return (
    <div
      className={cn(
        "flex min-h-100 w-full flex-col items-center justify-center bg-background py-12",
        className,
      )}
    >
      <div className="flex max-w-md flex-col items-center gap-6 px-6 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-destructive/10 animate-in fade-in zoom-in duration-300">
          <AlertCircle className="h-10 w-10 text-destructive" />
        </div>

        <div className="space-y-2">
          <h2 className="text-2xl font-bold tracking-tight text-foreground">
            {title ?? t("defaultTitle")}
          </h2>
          <p className="text-balance text-sm text-muted-foreground">
            {message ?? t("defaultMessage")}
          </p>
        </div>

        {showRetry && (
          <Button
            variant="outline"
            onClick={onRetry ?? (() => window.location.reload())}
            className="mt-2 gap-2"
          >
            <RefreshCw className="h-4 w-4" />
            {t("retryButton")}
          </Button>
        )}
      </div>
    </div>
  );
}
