import { useMutation, useQueryClient } from "@tanstack/react-query";
import { removeResume } from "@/actions/resumes";
import { toastManager } from "@/components/ui/toast";
import { useTranslations } from "next-intl";

export function useRemoveResume() {
  const queryClient = useQueryClient();
  const tc = useTranslations("Common");

  return useMutation({
    mutationFn: (id: string) => removeResume(id),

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
