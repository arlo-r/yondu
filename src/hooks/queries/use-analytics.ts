import { useQuery } from "@tanstack/react-query";
import { 
  getDashboardStatsAction
} from "@/actions/analytics";

const DASHBOARD_STALE_TIME = 5 * 60 * 1000; 

export function useDashboardStats() {
  return useQuery({
    queryKey: ["dashboard-stats"],
    queryFn: () => getDashboardStatsAction(),
    staleTime: DASHBOARD_STALE_TIME,
  });
}