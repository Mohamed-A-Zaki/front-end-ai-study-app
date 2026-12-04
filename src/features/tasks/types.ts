import type { FormEvent } from "react";

export type Task = {
  id: string;
  title: string;
  done: boolean;
};

export type TaskStats = {
  total: number;
  active: number;
  completed: number;
};

export type EditTaskDialog = {
  opened: boolean;
  title: string;
  canSave: boolean;
  open: (task: Task) => void;
  close: () => void;
  setTitle: (title: string) => void;
  submit: (event: FormEvent<HTMLFormElement>) => void;
};

export type DeleteTaskDialog = {
  opened: boolean;
  task: Task | null;
  open: (task: Task) => void;
  close: () => void;
  confirm: () => void;
};
