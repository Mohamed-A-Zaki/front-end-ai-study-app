import { useMemo } from "react";
import { useNoteStore } from "./note-store";
import { getNoteStats } from "./notes";

export function useNotes() {
  const notes = useNoteStore((state) => state.notes);
  const addNote = useNoteStore((state) => state.addNote);
  const updateNote = useNoteStore((state) => state.updateNote);
  const removeNote = useNoteStore((state) => state.removeNote);
  const togglePin = useNoteStore((state) => state.togglePin);

  const stats = useMemo(() => getNoteStats(notes), [notes]);

  return { notes, stats, addNote, updateNote, removeNote, togglePin };
}
