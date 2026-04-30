"use client";

// import { useRouter, usePathname, useSearchParams } from "next/navigation";
// import { useCallback } from "react";

// export function useJobFilters() {
//   const router = useRouter();
//   const pathname = usePathname();
//   const searchParams = useSearchParams();

//   const updateFilter = useCallback(
//     (name: string, value: string) => {
//       const params = new URLSearchParams(searchParams.toString());
//       if (value === "all" || !value) {
//         params.delete(name);
//       } else {
//         params.set(name, value);
//       }

//       if (name !== "search") {
//         params.delete("page");
//       }

//       router.push(`${pathname}?${params.toString()}`, { scroll: false });
//     },
//     [pathname, router, searchParams],
//   );

//   const isFilterActive = useCallback(() => {
//     const filterKeys = [
//       "search",
//       "platform",
//       "status",
//       "resume",
//       "type",
//     ];

//     return filterKeys.some((key) => {
//       const value = searchParams.get(key);
//       return value && value !== "all" && value !== "";
//     });
//   }, [searchParams]);
//   const resetFilters = useCallback(() => {
//     router.push(pathname);
//   }, [pathname, router]);

//   return {
//     updateFilter,
//     resetFilters,
//     isFilterActive: isFilterActive(),
//     currentFilters: {
//       search: searchParams.get("search") || "",
//       platform: searchParams.get("platform") || "all",
//       status: searchParams.get("status") || "all",
//       resume: searchParams.get("resume_name") || "all",
//       type: searchParams.get("type") || "all",
//     },
//   };
// }


// "use client";

import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

export function useJobFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [searchTerm, setSearchTerm] = useState(searchParams.get("search") || "");

  const updateFilter = useCallback(
    (name: string, value: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value === "all" || !value) {
        params.delete(name);
      } else {
        params.set(name, value);
      }

      if (name !== "search") {
        params.delete("page");
      }

      router.push(`${pathname}?${params.toString()}`, { scroll: false });
    },
    [pathname, router, searchParams],
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchTerm !== (searchParams.get("search") || "")) {
        updateFilter("search", searchTerm);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [searchTerm, updateFilter, searchParams]);

  const isFilterActive = useCallback(() => {
    const filterKeys = ["search", "platform", "status", "resume", "type"];

    return filterKeys.some((key) => {
      const value = searchParams.get(key);
      return value && value !== "all" && value !== "";
    });
  }, [searchParams]);

  const resetFilters = useCallback(() => {
    setSearchTerm("");
    router.push(pathname);
  }, [pathname, router]);

  return {
    updateFilter,
    resetFilters,
    setSearchTerm,
    isFilterActive: isFilterActive(),
    currentFilters: {
      search: searchTerm,
      platform: searchParams.get("platform") || "all",
      status: searchParams.get("status") || "all",
      resume: searchParams.get("resume") || "all",
      type: searchParams.get("type") || "all",
    },
  };
}