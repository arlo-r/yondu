"use client"
import { useQuery } from "@tanstack/react-query";
import { getResumes } from "@/actions/resumes";

export function useResumes(page: number) {
  return useQuery({
    queryKey: ["resumes", page], 
    queryFn: () => getResumes(page),
    placeholderData: (previousData) => previousData,
  });
}