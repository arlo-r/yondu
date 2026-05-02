"use client";

import { useTranslations } from "next-intl";
import { ArrowLeft, LayoutList } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export function Footer() {
  const t = useTranslations("Pages.jobPage.footer");
  const router = useRouter();

  const handleBack = () => {
    const referrer = document.referrer;
    if (
      referrer &&
      referrer.includes("/jobs") &&
      !referrer.includes("/jobs/")
    ) {
      router.back();
    } else {
      router.push("/jobs");
    }
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 border-t bg-background/80 backdrop-blur-md py-4 z-50">
      <div className="container mx-auto flex justify-between items-center ">
        <p className="hidden sm:flex gap-2 text-muted-foreground text-xs items-center">
          <LayoutList className="size-3 shrink-0 text-primary/60" />
          {t("note")}
        </p>

        <div className="flex gap-3 w-full sm:w-auto">
          <Button
            variant="outline"
            onClick={handleBack}
            className="gap-2 px-6 hover:bg-primary/5 transition-colors w-full sm:w-auto"
          >
            <ArrowLeft className="size-4" />
            {t("backButton")}
          </Button>
        </div>
      </div>
    </div>
  );
}
