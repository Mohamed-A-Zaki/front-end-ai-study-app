import { useCallback, useMemo } from "react";
import { IconPin, IconPinFilled } from "@tabler/icons-react";
import { notify } from "../../shared/lib/notify";
import { useNoteStore } from "./note-store";
import { getNoteStats } from "./notes";
import type { NoteDraft } from "./types";

export function useNotes() {
  const notes = useNoteStore((state) => state.notes);
  const addNoteToStore = useNoteStore((state) => state.addNote);
  const updateNoteInStore = useNoteStore((state) => state.updateNote);
  const removeNoteFromStore = useNoteStore((state) => state.removeNote);
  const togglePinInStore = useNoteStore((state) => state.togglePin);

  const addNote = useCallback(
    (draft: NoteDraft) => {
      const title = draft.title.trim();
      if (!title) return;

      addNoteToStore(draft);
      notify({
        title: "Note created",
        message: `"${title}" was added to your notebook.`,
      });
    },
    [addNoteToStore],
  );

  const updateNote = useCallback(
    (id: string, draft: NoteDraft) => {
      const title = draft.title.trim();
      if (!title) return;

      updateNoteInStore(id, draft);
      notify({
        title: "Note updated",
        message: `"${title}" was saved.`,
      });
    },
    [updateNoteInStore],
  );

  const removeNote = useCallback(
    (id: string) => {
      const note = useNoteStore
        .getState()
        .notes.find((item) => item.id === id);

      removeNoteFromStore(id);
      if (!note) return;

      notify({
        title: "Note deleted",
        message: `"${note.title}" was removed.`,
        tone: "danger",
        autoClose: 5000,
      });
    },
    [removeNoteFromStore],
  );

  const togglePin = useCallback(
    (id: string) => {
      const note = useNoteStore
        .getState()
        .notes.find((item) => item.id === id);

      togglePinInStore(id);
      if (!note) return;

      const willPin = !note.pinned;

      notify({
        title: willPin ? "Note pinned" : "Note unpinned",
        message: willPin
          ? `"${note.title}" is pinned to the top.`
          : `"${note.title}" is back in the list.`,
        tone: "info",
        icon: willPin ? (
          <IconPinFilled size={18} stroke={2.2} />
        ) : (
          <IconPin size={18} stroke={2.2} />
        ),
      });
    },
    [togglePinInStore],
  );

  const stats = useMemo(() => getNoteStats(notes), [notes]);

  return { notes, stats, addNote, updateNote, removeNote, togglePin };
}
