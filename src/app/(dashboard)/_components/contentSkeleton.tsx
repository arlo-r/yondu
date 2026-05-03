import { Card, CardContent, CardHeader } from "@/components/ui/card";
export function ContentSkeleton() {
  return (
    <Card className="border-border/60 shadow-sm animate-pulse">
      <CardHeader className="h-[90px] bg-slate-50/50 dark:bg-slate-900/50" />
      <CardContent className="h-[200px]" />
    </Card>
  );
}