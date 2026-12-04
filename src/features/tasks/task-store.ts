import { create } from "zustand";
import {
  addTask as addTaskToList,
  removeTask as removeTaskFromList,
  renameTask as renameTaskInList,
  toggleTask as toggleTaskInList,
} from "./tasks";
import type { Task } from "./types";

type TaskStore = {
  tasks: Task[];
  addTask: (title: string) => void;
  toggleTask: (id: string) => void;
  renameTask: (id: string, title: string) => void;
  removeTask: (id: string) => void;
};

export const useTaskStore = create<TaskStore>((set) => ({
  tasks: [],
  addTask: (title) =>
    set((state) => ({ tasks: addTaskToList(state.tasks, title) })),
  toggleTask: (id) =>
    set((state) => ({ tasks: toggleTaskInList(state.tasks, id) })),
  renameTask: (id, title) =>
    set((state) => ({ tasks: renameTaskInList(state.tasks, id, title) })),
  removeTask: (id) =>
    set((state) => ({ tasks: removeTaskFromList(state.tasks, id) })),
}));
