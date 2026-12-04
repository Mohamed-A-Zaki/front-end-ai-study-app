import type { FormEvent } from "react";

export type Note = {
  id: string;
  title: string;
  body: string;
  pinned: boolean;
  updatedAt: number;
};

export type NoteDraft = {
  title: string;
  body: string;
};

export type NoteStats = {
  total: number;
  pinned: number;
  unpinned: number;
};

export type NoteEditorDialog = {
  opened: boolean;
  note: Note | null;
  title: string;
  body: string;
  canSave: boolean;
  openCreate: () => void;
  openEdit: (note: Note) => void;
  close: () => void;
  setTitle: (title: string) => void;
  setBody: (body: string) => void;
  submit: (event: FormEvent<HTMLFormElement>) => void;
};

export type DeleteNoteDialog = {
  opened: boolean;
  note: Note | null;
  open: (note: Note) => void;
  close: () => void;
  confirm: () => void;
};
