"use client"
import { useSuspenseQuery } from "@tanstack/react-query";
import {
  getDashboardStatsAction,
  getAiInsightsAction,
  getUpcomingInterviewsAction,
  getApplicationsTimelineAction,
  getStatusFunnelAction,
  getRecentActivityAction
} from "@/actions/analytics";

const DASHBOARD_STALE_TIME = 5 * 60 * 1000;

export function useDashboardStats() {
  return useSuspenseQuery({
    queryKey: ["dashboard-stats"],
    queryFn: () => getDashboardStatsAction(),
    staleTime: DASHBOARD_STALE_TIME,
  });
}

export function useAiInsights() {
  return useSuspenseQuery({
    queryKey: ["ai-insights"],
    queryFn: () => getAiInsightsAction(),
    staleTime: DASHBOARD_STALE_TIME,
  });
}

export function useUpcomingInterviews() {
  return useSuspenseQuery({
    queryKey: ["upcoming-interviews"],
    queryFn: () => getUpcomingInterviewsAction(),
    staleTime: 2 * 60 * 1000,
  });
}

export function useApplicationsTimeline() {
  return useSuspenseQuery({
    queryKey: ["applications-timeline"],
    queryFn: () => getApplicationsTimelineAction(),
    staleTime: DASHBOARD_STALE_TIME,
  });
}

export function useStatusFunnel() {
  return useSuspenseQuery({
    queryKey: ["status-funnel"],
    queryFn: () => getStatusFunnelAction(),
    staleTime: DASHBOARD_STALE_TIME,
  });
}

export function useRecentActivity() {
  return useSuspenseQuery({
    queryKey: ["recent-activity"],
    queryFn: () => getRecentActivityAction(),
    staleTime: 2 * 60 * 1000, // ۲ دقیقه برای فعالیت‌های اخیر کافی است
  });
}
