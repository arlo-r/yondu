
"use client";

import { useTranslations } from "next-intl";
import { StatCard } from "./stat-card";
import { Briefcase, CalendarCheck, Trophy, XCircle, Percent } from "lucide-react";
import { useDashboardStats } from "@/hooks/queries/use-analytics";
import { StatsSkeleton } from "./stats-skeleton";

export function Stats() {
    const t = useTranslations("Pages.dashboard.stats");
    const { data, isLoading } = useDashboardStats();
    if (isLoading) {
        return <StatsSkeleton />
    }

    const total = data?.data?.total ?? 0;
    const interviews = data?.data?.interviews ?? 0;
    const offers = data?.data?.offers ?? 0;
    const rejected = data?.data?.rejections ?? 0;
    const responseRate = data?.data?.responseRate ?? 0;

    return (
        <>
            <StatCard
                label={t("applications")}
                value={total}
                delta={t("recentActivity")}
                trend="neutral"
                icon={Briefcase}
                accent="primary"
            />
            <StatCard
                label={t("interviews")}
                value={interviews}
                delta={t("scheduled")}
                trend="up"
                icon={CalendarCheck}
                accent="info"
            />
            <StatCard
                label={t("offers")}
                value={offers}
                delta={t("keepGoing")}
                trend="neutral"
                icon={Trophy}
                accent="success"
            />
            <StatCard
                label={t("rejections")}
                value={rejected}
                delta={t("learningOpportunity")}
                trend="down"
                icon={XCircle}
                accent="destructive"
            />
            <StatCard
                label={t("responseRate")}
                value={`${responseRate}%`}
                delta={t("marketBenchmark")}
                trend="up"
                icon={Percent}
                accent="warning"
            />
        </>
    );
}