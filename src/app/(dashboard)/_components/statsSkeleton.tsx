import { Card } from "@/components/ui/card";

export function StatsSkeleton() {
    return (
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {Array.from({ length: 5 }).map((_, i) => (
                <Card key={i} className="p-6 overflow-hidden">
                    <div className="flex items-center justify-between space-y-0 ">
                        <div className="h-4 w-24 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
                        <div className="size-5 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
                    </div>
                    <div className="mt-1">
                        <div className="h-7 w-16 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
                        <div className="mt-2 h-3 w-32 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
                    </div>
                </Card>
            ))}
        </section>
    );
}