import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogPopup,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

import { Button } from "@/components/ui/button";

interface ConfirmModalProps {
  trigger: React.ReactNode;
  title: string;
  description?: string;
  cancelText: string;
  confirmText: string;
  onConfirm: () => void;
  disable?: boolean;
}

export function ConfirmModal({
  trigger,
  title,
  description,
  cancelText,
  confirmText,
  onConfirm,
  disable,
}: ConfirmModalProps) {
  return (
    <AlertDialog>
      <AlertDialogTrigger
        render={<Button variant="destructive-outline" disabled={disable} />}
      >
        {trigger}
      </AlertDialogTrigger>
      <AlertDialogPopup>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogClose render={<Button variant="ghost" />}>
            {cancelText}
          </AlertDialogClose>
          <AlertDialogClose
            onClick={onConfirm}
            render={<Button variant="destructive" />}
          >
            {confirmText}
          </AlertDialogClose>
        </AlertDialogFooter>
      </AlertDialogPopup>
    </AlertDialog>
  );
}
