import { IconPencil } from "@tabler/icons-react";
import { AppModal } from "../../../shared/ui/AppModal";
import { fieldLabelClasses } from "../../../shared/ui/classes";
import { GhostButton } from "../../../shared/ui/GhostButton";
import { PrimaryButton } from "../../../shared/ui/PrimaryButton";
import { TextField } from "../../../shared/ui/TextField";
import type { EditTaskDialog } from "../types";

type EditTaskModalProps = {
  dialog: EditTaskDialog;
};

export function EditTaskModal({ dialog }: EditTaskModalProps) {
  return (
    <AppModal opened={dialog.opened} onClose={dialog.close} title="Edit task">
      <form onSubmit={dialog.submit} className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <label htmlFor="edit-task-title" className={fieldLabelClasses}>
            Task title
          </label>
          <TextField
            id="edit-task-title"
            data-autofocus
            value={dialog.title}
            onChange={(event) => dialog.setTitle(event.currentTarget.value)}
            placeholder="Task title"
            aria-label="Edit task title"
          />
        </div>
        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <GhostButton onClick={dialog.close}>Cancel</GhostButton>
          <PrimaryButton
            type="submit"
            disabled={!dialog.canSave}
            leftSection={<IconPencil size={16} stroke={2.5} />}
          >
            Save changes
          </PrimaryButton>
        </div>
      </form>
    </AppModal>
  );
}
