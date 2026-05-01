"use client";
import { useQuery } from "@tanstack/react-query";
import { getJobAction } from "@/actions/jobs";
export function useJob(id: string) {
  return useQuery({
    queryKey: ["job", id],
    queryFn: async () => {
      const { data, error } = await getJobAction(id);
      if (error) throw new Error(error);
      return data;
    },
    enabled: !!id,
  });
}
