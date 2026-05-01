import { useMutation, useQueryClient } from "@tanstack/react-query";
import { removeResumeAction } from "@/actions/resumes";
import { toastManager } from "@/components/ui/toast";
import { useTranslations } from "next-intl";

export function useRemoveResume() {
  const queryClient = useQueryClient();
  const tc = useTranslations("Common");

  return useMutation({
    mutationFn: (id: string) => removeResumeAction(id),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["resumes"] });

      toastManager.add({
        description: tc("success.deleted"),
        type: "success",
      });
    },
    onError: () => {
      toastManager.add({
        description: tc("errors.unexpectedError"),
        type: "error",
      });
    },
  });
}
