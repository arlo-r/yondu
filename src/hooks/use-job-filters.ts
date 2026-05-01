"use client";

import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { useCallback } from "react";

export function useJobFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const currentFilters = {
    search: searchParams.get("search") || "",
    platform: searchParams.get("platform") || "all",
    status: searchParams.get("status") || "all",
    resume: searchParams.get("resume") || "all",
    type: searchParams.get("type") || "all",
    page: searchParams.get("page") || 1,
  };

  const updateFilter = useCallback(
    (name: string, value: string) => {
      const params = new URLSearchParams(window.location.search);
      if (value === "all" || !value) {
        params.delete(name);
      } else {
        params.set(name, value);
      }

      if (name !== "page") params.delete("page");

      router.push(`${pathname}?${params.toString()}`, { scroll: false });
    },
    [pathname, router],
  );

  const resetFilters = useCallback(() => {
    router.push(pathname);
  }, [pathname, router]);

  return {
    updateFilter,
    resetFilters,
    currentFilters,
    isFilterActive: searchParams.toString() !== "",
  };
}
