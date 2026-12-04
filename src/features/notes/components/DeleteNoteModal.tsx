import { IconAlertTriangle, IconTrash } from "@tabler/icons-react";
import { AppModal } from "../../../shared/ui/AppModal";
import { GhostButton } from "../../../shared/ui/GhostButton";
import { PrimaryButton } from "../../../shared/ui/PrimaryButton";
import type { DeleteNoteDialog } from "../types";

type DeleteNoteModalProps = {
  dialog: DeleteNoteDialog;
};

export function DeleteNoteModal({ dialog }: DeleteNoteModalProps) {
  return (
    <AppModal opened={dialog.opened} onClose={dialog.close} title="Delete note">
      <div className="flex gap-3">
        <div className="ds-icon-box h-11 w-11 shrink-0 bg-danger text-paper">
          <IconAlertTriangle size={20} stroke={2.2} />
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold">
            This action can&apos;t be undone.
          </p>
          <p className="mt-1 break-words text-xs leading-5 text-muted">
            {dialog.note
              ? `"${dialog.note.title}" will be permanently removed from your notebook.`
              : ""}
          </p>
        </div>
      </div>
      <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <GhostButton onClick={dialog.close}>Cancel</GhostButton>
        <PrimaryButton
          tone="danger"
          onClick={dialog.confirm}
          leftSection={<IconTrash size={16} stroke={2.5} />}
        >
          Delete note
        </PrimaryButton>
      </div>
    </AppModal>
  );
}
