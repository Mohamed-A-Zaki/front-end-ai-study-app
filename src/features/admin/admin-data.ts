import type { Note } from "../notes/types";
import type { Task } from "../tasks/types";

export type TaskStatusFilter = "all" | "active" | "completed";
export type TaskSort = "title-asc" | "title-desc" | "status";
export type NotePinFilter = "all" | "pinned" | "unpinned";
export type NoteSort = "updated-desc" | "updated-asc" | "title-asc";

export type TaskFilters = {
  query: string;
  status: TaskStatusFilter;
  sort: TaskSort;
};

export type NoteFilters = {
  query: string;
  pinned: NotePinFilter;
  sort: NoteSort;
};

export const taskStatusOptions = [
  { value: "all", label: "All statuses" },
  { value: "active", label: "Active" },
  { value: "completed", label: "Completed" },
];

export const taskSortOptions = [
  { value: "title-asc", label: "Title A-Z" },
  { value: "title-desc", label: "Title Z-A" },
  { value: "status", label: "Active first" },
];

export const notePinOptions = [
  { value: "all", label: "All notes" },
  { value: "pinned", label: "Pinned" },
  { value: "unpinned", label: "Unpinned" },
];

export const noteSortOptions = [
  { value: "updated-desc", label: "Newest first" },
  { value: "updated-asc", label: "Oldest first" },
  { value: "title-asc", label: "Title A-Z" },
];

export function filterTasks(tasks: Task[], filters: TaskFilters): Task[] {
  const query = filters.query.trim().toLowerCase();

  return tasks
    .filter((task) => {
      if (query && !task.title.toLowerCase().includes(query)) return false;
      if (filters.status === "active" && task.done) return false;
      if (filters.status === "completed" && !task.done) return false;

      return true;
    })
    .sort((a, b) => {
      if (filters.sort === "title-desc") return b.title.localeCompare(a.title);
      if (filters.sort === "status") {
        return Number(a.done) - Number(b.done) || a.title.localeCompare(b.title);
      }

      return a.title.localeCompare(b.title);
    });
}

export function filterNotes(notes: Note[], filters: NoteFilters): Note[] {
  const query = filters.query.trim().toLowerCase();

  return notes
    .filter((note) => {
      const matchesQuery =
        !query ||
        note.title.toLowerCase().includes(query) ||
        note.body.toLowerCase().includes(query);

      if (!matchesQuery) return false;
      if (filters.pinned === "pinned" && !note.pinned) return false;
      if (filters.pinned === "unpinned" && note.pinned) return false;

      return true;
    })
    .sort((a, b) => {
      if (filters.sort === "updated-asc") return a.updatedAt - b.updatedAt;
      if (filters.sort === "title-asc") return a.title.localeCompare(b.title);

      return b.updatedAt - a.updatedAt;
    });
}

export function formatUpdatedAt(timestamp: number): string {
  return new Date(timestamp).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
