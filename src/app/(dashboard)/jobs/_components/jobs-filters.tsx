"use client";
import { useState, useEffect } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useJobFilters } from "@/hooks/use-job-filters";
import { AppSelect } from "@/components/shared/app-select";
import { useTranslations } from "next-intl"; // اضافه شد

interface JobsFiltersProps {
  filterOptions: {
    platforms: { value: string; label: string }[];
    statuses: { value: string; label: string }[];
    resumes: { value: string; label: string }[];
    remote_type: { value: string; label: string }[];
  };
}

export function JobsFilters({ filterOptions }: JobsFiltersProps) {
  const t = useTranslations("Pages.jobsPage.filters");
  const { updateFilter, currentFilters, resetFilters, isFilterActive } =
    useJobFilters();
  const [localSearch, setLocalSearch] = useState(currentFilters.search);
  const [prevSearch, setPrevSearch] = useState(currentFilters.search);

  if (currentFilters.search !== prevSearch) {
    setLocalSearch(currentFilters.search);
    setPrevSearch(currentFilters.search);
  }
  useEffect(() => {
    const timer = setTimeout(() => {
      if (localSearch !== currentFilters.search) {
        updateFilter("search", localSearch);
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [localSearch, updateFilter, currentFilters.search]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground z-10" />
          <Input
            type="text"
            placeholder={t("searchPlaceholder")}
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            className="pl-9"
            size="lg"
          />
        </div>

        {isFilterActive && (
          <Button
            variant="ghost"
            size="sm"
            onClick={resetFilters}
            className="text-muted-foreground hover:text-foreground self-end sm:self-auto"
          >
            <X className="mr-1 size-4" />
            <span className="text-xs">{t("clearFilters")}</span>
          </Button>
        )}
      </div>

      <div className="group relative">
        <div className="flex items-center gap-3 overflow-x-auto pb-2 sm:overflow-visible sm:pb-0 no-scrollbar">
          <div className="flex shrink-0 items-center gap-2 text-sm text-muted-foreground">
            <SlidersHorizontal className="size-4" />
            <span className="hidden lg:inline">{t("label")}:</span>
          </div>

          <div className="shrink-0">
            <AppSelect
              options={[
                { value: "all", label: t("allPlatforms") },
                ...filterOptions.platforms,
              ]}
              value={currentFilters.platform}
              onValueChange={(value) =>
                value && updateFilter("platform", value)
              }
              className="w-36 sm:w-32"
            />
          </div>

          {/* Status Filter */}
          <div className="shrink-0">
            <AppSelect
              options={[
                { value: "all", label: t("allStatuses") },
                ...filterOptions.statuses,
              ]}
              value={currentFilters.status}
              onValueChange={(value) => value && updateFilter("status", value)}
              className="w-36 sm:w-32"
            />
          </div>

          <div className="shrink-0">
            <AppSelect
              options={[
                { value: "all", label: t("allResumes") },
                ...filterOptions.resumes,
              ]}
              value={currentFilters.resume}
              onValueChange={(value) => value && updateFilter("resume", value)}
              className="w-36 sm:w-32"
            />
          </div>

          <div className="shrink-0">
            <AppSelect
              options={[
                { value: "all", label: t("allTypes") },
                ...filterOptions.remote_type,
              ]}
              value={currentFilters.type}
              onValueChange={(value) => value && updateFilter("type", value)}
              className="w-36 sm:w-32"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
