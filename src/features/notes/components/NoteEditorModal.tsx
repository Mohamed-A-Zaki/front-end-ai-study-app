import { IconPencil, IconPlus } from "@tabler/icons-react";
import { AppModal } from "../../../shared/ui/AppModal";
import { GhostButton } from "../../../shared/ui/GhostButton";
import { PrimaryButton } from "../../../shared/ui/PrimaryButton";
import { TextArea } from "../../../shared/ui/TextArea";
import { TextField } from "../../../shared/ui/TextField";
import type { NoteEditorDialog } from "../types";

type NoteEditorModalProps = {
  dialog: NoteEditorDialog;
};

export function NoteEditorModal({ dialog }: NoteEditorModalProps) {
  const isEditing = dialog.note !== null;

  return (
    <AppModal
      opened={dialog.opened}
      onClose={dialog.close}
      title={isEditing ? "Edit note" : "New note"}
    >
      <form onSubmit={dialog.submit} className="flex flex-col gap-4">
        <TextField
          id="note-title"
          data-autofocus
          label="Note title"
          placeholder="Give your note a title"
          value={dialog.title}
          onChange={(event) => dialog.setTitle(event.currentTarget.value)}
        />
        <TextArea
          id="note-body"
          label="Note body"
          placeholder="Write something worth remembering..."
          value={dialog.body}
          onChange={(event) => dialog.setBody(event.currentTarget.value)}
          autosize
          minRows={5}
          maxRows={10}
        />
        <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <GhostButton onClick={dialog.close}>Cancel</GhostButton>
          <PrimaryButton
            type="submit"
            disabled={!dialog.canSave}
            leftSection={
              isEditing ? (
                <IconPencil size={16} stroke={2.5} />
              ) : (
                <IconPlus size={16} stroke={2.5} />
              )
            }
          >
            {isEditing ? "Save changes" : "Add note"}
          </PrimaryButton>
        </div>
      </form>
    </AppModal>
  );
}
