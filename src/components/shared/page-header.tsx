import { Button } from "@/components/ui/button";
import { ReactElement } from "react";

export function PageHeader({
  title,
  subtitle,
  actionLink,
}: {
  title: string;
  subtitle: string;
  actionLink?: ReactElement;
}) {
  return (
    <div className="mb-8 flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          {title}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
      </div>
      {actionLink && <Button className="gap-2" render={actionLink} />}
    </div>
  );
}
