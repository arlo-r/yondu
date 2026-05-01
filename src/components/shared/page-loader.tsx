"use client";

import { useTranslations } from "next-intl";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";

interface PageLoaderProps {
  message?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function PageLoader({ message, size = "lg", className }: PageLoaderProps) {
  const t = useTranslations("Common.loading");

  const sizeClasses = {
    sm: "size-6",
    md: "size-8",
    lg: "size-12",
  };

  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "flex min-h-100 w-full flex-col items-center justify-center bg-background",
        className
      )}
    >
      <div className="flex flex-col items-center gap-4 text-center">
        <Spinner className={cn("text-muted-foreground", sizeClasses[size])} />
        <p className="text-sm font-medium text-muted-foreground animate-pulse">
          {message ?? t("defaultMessage")}
        </p>
      </div>
      <span className="sr-only">Loading...</span>
    </div>
  );
}