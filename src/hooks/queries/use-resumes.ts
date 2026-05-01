"use client";
import { useQuery } from "@tanstack/react-query";
import { getResumesAction } from "@/actions/resumes";
export function useResumes() {
  return useQuery({
    queryKey: ["resumes"],
    queryFn: () => getResumesAction(),
    placeholderData: (previousData) => previousData,
  });
}
