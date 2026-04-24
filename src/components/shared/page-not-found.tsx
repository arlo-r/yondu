"use client";

import { useTranslations } from "next-intl";
import { FileQuestion, Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface PageNotFoundProps {
  title?: string;
  message?: string;
  backHref?: string;
  backLabel?: string;
  className?: string;
}

export function PageNotFound({
  title,
  message,
  backHref = "/",
  backLabel,
  className,
}: PageNotFoundProps) {
  const t = useTranslations("Common.errors.notFound");

  return (
    <div
      className={cn(
        "flex min-h-100 w-full flex-col items-center justify-center bg-background py-12",
        className,
      )}
    >
      <div className="flex max-w-md flex-col items-center gap-6 px-6 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-muted animate-in fade-in slide-in-from-bottom-4 duration-500">
          <FileQuestion className="h-10 w-10 text-muted-foreground" />
        </div>

        <div className="space-y-2">
          <h2 className="text-2xl font-bold tracking-tight text-foreground">
            {title ?? t("title")}
          </h2>
          <p className="text-balance text-sm text-muted-foreground">
            {message ?? t("message")}
          </p>
        </div>

        <Button
          render={
            <Link href={backHref}>
              <Home className="h-4 w-4" />
              {backLabel ?? t("backLabel")}
            </Link>
          }
          variant="outline"
          className="mt-2 gap-2"
        ></Button>
      </div>
    </div>
  );
}
