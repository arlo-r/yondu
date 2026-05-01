import { useMutation, useQueryClient } from "@tanstack/react-query";
import { removeJobAction } from "@/actions/jobs";
import { toastManager } from "@/components/ui/toast";
import { useTranslations } from "next-intl";

export function useRemoveJob() {
  const queryClient = useQueryClient();
  const tc = useTranslations("Common");

  return useMutation({
    mutationFn: (id: string) => removeJobAction(id),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["jobs"] });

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
