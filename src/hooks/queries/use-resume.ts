"use client"
import { useQuery } from "@tanstack/react-query";
import { getResumeAction } from "@/actions/resumes";
export function useResume(id: string) {
  return useQuery({
    queryKey: ["resume", id],
    queryFn: async () => {
      const { data, error } = await getResumeAction(id);
      if (error) throw new Error(error);
      return data;
    },
    enabled: !!id,
  });
}