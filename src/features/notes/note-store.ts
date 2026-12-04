import { create } from "zustand";
import {
  addNote as addNoteToList,
  removeNote as removeNoteFromList,
  togglePin as togglePinInList,
  updateNote as updateNoteInList,
} from "./notes";
import type { Note, NoteDraft } from "./types";

type NoteStore = {
  notes: Note[];
  addNote: (draft: NoteDraft) => void;
  updateNote: (id: string, draft: NoteDraft) => void;
  removeNote: (id: string) => void;
  togglePin: (id: string) => void;
};

export const useNoteStore = create<NoteStore>((set) => ({
  notes: [],
  addNote: (draft) =>
    set((state) => ({ notes: addNoteToList(state.notes, draft) })),
  updateNote: (id, draft) =>
    set((state) => ({ notes: updateNoteInList(state.notes, id, draft) })),
  removeNote: (id) =>
    set((state) => ({ notes: removeNoteFromList(state.notes, id) })),
  togglePin: (id) =>
    set((state) => ({ notes: togglePinInList(state.notes, id) })),
}));
