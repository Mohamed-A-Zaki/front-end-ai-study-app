import { useCallback, useState, type FormEvent } from "react";
import type {
  DeleteNoteDialog,
  Note,
  NoteDraft,
  NoteEditorDialog,
} from "./types";

type UseNoteDialogsOptions = {
  onCreate: (draft: NoteDraft) => void;
  onUpdate: (id: string, draft: NoteDraft) => void;
  onRemove: (id: string) => void;
};

export function useNoteDialogs({
  onCreate,
  onUpdate,
  onRemove,
}: UseNoteDialogsOptions) {
  const [editorOpened, setEditorOpened] = useState(false);
  const [noteToEdit, setNoteToEdit] = useState<Note | null>(null);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [noteToDelete, setNoteToDelete] = useState<Note | null>(null);

  const openCreate = useCallback(() => {
    setNoteToEdit(null);
    setTitle("");
    setBody("");
    setEditorOpened(true);
  }, []);

  const openEdit = useCallback((note: Note) => {
    setNoteToEdit(note);
    setTitle(note.title);
    setBody(note.body);
    setEditorOpened(true);
  }, []);

  const closeEditor = useCallback(() => {
    setEditorOpened(false);
    setNoteToEdit(null);
    setTitle("");
    setBody("");
  }, []);

  const submitEditor = useCallback(
    (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();

      const draft: NoteDraft = { title, body };
      if (!draft.title.trim()) return;

      if (noteToEdit) {
        onUpdate(noteToEdit.id, draft);
      } else {
        onCreate(draft);
      }

      closeEditor();
    },
    [body, closeEditor, noteToEdit, onCreate, onUpdate, title],
  );

  const openDelete = useCallback((note: Note) => {
    setNoteToDelete(note);
  }, []);

  const closeDelete = useCallback(() => {
    setNoteToDelete(null);
  }, []);

  const confirmDelete = useCallback(() => {
    if (!noteToDelete) return;

    onRemove(noteToDelete.id);
    setNoteToDelete(null);
  }, [noteToDelete, onRemove]);

  const editorDialog: NoteEditorDialog = {
    opened: editorOpened,
    note: noteToEdit,
    title,
    body,
    canSave: title.trim().length > 0,
    openCreate,
    openEdit,
    close: closeEditor,
    setTitle,
    setBody,
    submit: submitEditor,
  };

  const deleteDialog: DeleteNoteDialog = {
    opened: noteToDelete !== null,
    note: noteToDelete,
    open: openDelete,
    close: closeDelete,
    confirm: confirmDelete,
  };

  return { editorDialog, deleteDialog };
}
