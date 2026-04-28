import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addJobAction } from "@/actions/jobs";
import { JobFormStore } from "@/store/job-form-store";
import { toastManager } from "@/components/ui/toast";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";

export function useAddJob() {
  const queryClient = useQueryClient();
  const tc = useTranslations("Common");

  const router = useRouter();
  const resetForm = JobFormStore((state) => state.resetForm);

  return useMutation({
    mutationFn: async () => {
      const state = JobFormStore.getState();

      const payload = {
        title: state.jobTitle,
        company_name: state.companyName,
        location: state.location,
        remote_type: state.workType || "unknown",
        platform: state.platform || "other",
        applied_at:
          state.appliedDate?.toISOString() || new Date().toISOString(),
        salary_range: state.salary,
        notes: state.notes,
        resume_id: state.resumeId || "",
        job_description: state.jobDescription,
        analysis: state.aiResult || undefined,
      };
      const result = await addJobAction(payload);

      if (result.error) throw new Error(result.error);
      return result.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["jobs"] });
      toastManager.add({
        description: tc("success.created"),
        type: "success",
      });
      resetForm();
      router.push("/jobs");
    },
    onError: (err) => {
      console.log(err);
      
      toastManager.add({
        description: tc("errors.createError"),
        type: "error",
      });
    },
  });
}
