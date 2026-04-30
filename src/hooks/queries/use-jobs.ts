"use client";

import { useQuery } from "@tanstack/react-query";
import { getJobsAction } from "@/actions/jobs";
export interface JobFilters {
  search?: string;
  platform?: string;
  status?: string;
  resume?: string;
  type?: string;
}

export function useJobs(page: number, pageSize: number, filters: JobFilters) {
  return useQuery({
    queryKey: ["jobs", page, pageSize, filters],
    queryFn: () => getJobsAction(page, pageSize, filters),
    placeholderData: (prev) => prev,
    staleTime: 60 * 1000,
  });
}
