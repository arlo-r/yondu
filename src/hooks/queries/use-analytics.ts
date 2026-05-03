import { useSuspenseQuery } from "@tanstack/react-query";
import {
  getDashboardStatsAction, getAiInsightsAction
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