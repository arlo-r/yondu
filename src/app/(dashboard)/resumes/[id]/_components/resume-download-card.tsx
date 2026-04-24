import { useTranslations } from "next-intl";
import { Download, FileText, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";

interface ResumeDownloadButtonProps {
  fileName?: string;
  onClick?: () => void;
  className?: string;
}

export function ResumeDownloadCard({
  onClick,
  className,
}: ResumeDownloadButtonProps) {
  const t = useTranslations("Pages.resumePage.downloadCard");

  return (
    <Card
      onClick={onClick}
      className={cn(
        "group relative cursor-pointer overflow-hidden border-border/40 bg-linear-to-b from-card to-card/50 shadow-sm transition-all duration-300 hover:border-primary/40 hover:shadow-md",
        className
      )}
    >
      <CardContent className="p-0">
        <div className="flex h-37.5 w-full items-center justify-between p-8">

          <div className="flex items-center gap-6">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-primary/5 text-primary transition-all duration-500 group-hover:scale-105 group-hover:bg-primary group-hover:text-primary-foreground">
              <FileText className="h-10 w-10" />
            </div>

            <div className="z-10 space-y-1">
              <h3 className="text-2xl font-bold tracking-tight text-foreground">
                {t("title")}
              </h3>
              <p className="text-sm font-medium text-muted-foreground opacity-80">
                {t("fileType")}
              </p>
            </div>
          </div>

          <div className="z-10 flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-border bg-background transition-all duration-300 group-hover:-translate-x-2 group-hover:border-primary group-hover:bg-primary/5">
              <Download className="h-5 w-5 text-muted-foreground group-hover:text-primary" />
            </div>
            <ArrowRight className="h-6 w-6 -translate-x-4 text-primary opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}