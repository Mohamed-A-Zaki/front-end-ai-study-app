import { createId } from "../../shared/lib/id";
import type { Note, NoteDraft, NoteStats } from "./types";

function normalizeDraft(draft: NoteDraft): NoteDraft | null {
  const title = draft.title.trim();
  if (!title) return null;

  return { title, body: draft.body.trim() };
}

function createNote(draft: NoteDraft, now: number): Note {
  return {
    id: createId(),
    title: draft.title,
    body: draft.body,
    pinned: false,
    updatedAt: now,
  };
}

export function addNote(
  notes: Note[],
  draft: NoteDraft,
  now = Date.now(),
): Note[] {
  const normalized = normalizeDraft(draft);
  if (!normalized) return notes;

  return [createNote(normalized, now), ...notes];
}

export function updateNote(
  notes: Note[],
  id: string,
  draft: NoteDraft,
  now = Date.now(),
): Note[] {
  const normalized = normalizeDraft(draft);
  if (!normalized) return notes;

  return notes.map((note) =>
    note.id === id
      ? {
          ...note,
          title: normalized.title,
          body: normalized.body,
          updatedAt: now,
        }
      : note,
  );
}

export function removeNote(notes: Note[], id: string): Note[] {
  return notes.filter((note) => note.id !== id);
}

export function togglePin(notes: Note[], id: string): Note[] {
  return notes.map((note) =>
    note.id === id ? { ...note, pinned: !note.pinned } : note,
  );
}

export function getNoteStats(notes: Note[]): NoteStats {
  const pinned = notes.reduce(
    (count, note) => (note.pinned ? count + 1 : count),
    0,
  );

  return {
    total: notes.length,
    pinned,
    unpinned: notes.length - pinned,
  };
}

export function sortNotes(notes: Note[]): Note[] {
  return [...notes].sort(
    (a, b) =>
      Number(b.pinned) - Number(a.pinned) ||
      b.updatedAt - a.updatedAt ||
      a.title.localeCompare(b.title),
  );
}

export function searchNotes(notes: Note[], rawQuery: string): Note[] {
  const query = rawQuery.trim().toLowerCase();

  const matches = query
    ? notes.filter(
        (note) =>
          note.title.toLowerCase().includes(query) ||
          note.body.toLowerCase().includes(query),
      )
    : notes;

  return sortNotes(matches);
}
