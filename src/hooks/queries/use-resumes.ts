"use client";
import { useQuery } from "@tanstack/react-query";
import { getResumes } from "@/actions/resumes";
export function useResumes() {
  return useQuery({
    queryKey: ["resumes"],
    queryFn: () => getResumes(),
    placeholderData: (previousData) => previousData,
  });
}
