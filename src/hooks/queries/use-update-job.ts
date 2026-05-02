import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateJobAction } from "@/actions/jobs";
import { toastManager } from "@/components/ui/toast";
import { useTranslations } from "next-intl";

type UpdateJobPayload = {
  id: string;
  status: string;
  notes?: string;
};

export function useUpdateJob() {
  const queryClient = useQueryClient();
  const tc = useTranslations("Common");

  return useMutation({
    mutationFn: async ({ id, status, notes }: UpdateJobPayload) => {
      const result = await updateJobAction(id, { status, notes });
      if (result.error) {
        throw new Error(result.error);
      }
      return { ...result, id };
    },
    onSuccess: ({ id }) => {
      queryClient.invalidateQueries({ queryKey: ["jobs"] });
      queryClient.invalidateQueries({ queryKey: ["job", id] });
      toastManager.add({
        description: tc("success.saved"),
        type: "success",
      });
    },
    onError: () => {
      toastManager.add({
        description: tc("errors.updateError"),
        type: "error",
      });
    },
  });
}
