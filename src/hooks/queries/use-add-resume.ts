import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addResumeAction } from "@/actions/resumes";
import { ResumeAnalysisData } from "@/actions/analyze-resume";
import { toastManager } from "@/components/ui/toast";
import { useTranslations } from "next-intl";

export function useAddResume() {
  const queryClient = useQueryClient();
  const tc = useTranslations("Common");

  return useMutation({
    mutationFn: async (data: {
      name: string;
      file_name: string;
      analysis?: ResumeAnalysisData;
    }) => {
      const result = await addResumeAction(data);
      if (result.error) {
        throw new Error(result.error);
      }
      return result;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["resumes"] });
      toastManager.add({
        description: tc("success.created"),
        type: "success",
      });
    },
    onError: () => {
      toastManager.add({
        description: tc("errors.createError"),
        type: "error",
      });
    },
  });
}
