import type { Note } from "../../features/notes/types";
import type { Task } from "../../features/tasks/types";

export type DemoData = {
  tasks: Task[];
  notes: Note[];
};

const DAY_MS = 86_400_000;

export function createDemoData(now = Date.now()): DemoData {
  return {
    tasks: [
      { id: "demo-task-1", title: "Review dashboard charts", done: true },
      { id: "demo-task-2", title: "Add empty states to notes", done: false },
      { id: "demo-task-3", title: "Wire up notifications", done: true },
      { id: "demo-task-4", title: "Polish chart colors", done: false },
      { id: "demo-task-5", title: "Write release notes", done: false },
    ],
    notes: [
      {
        id: "demo-note-1",
        title: "Chart ideas",
        body: "Compare bar, donut, and area charts.",
        pinned: true,
        updatedAt: now,
      },
      {
        id: "demo-note-2",
        title: "Design tokens",
        body: "Use the monochrome palette for chart series.",
        pinned: true,
        updatedAt: now - DAY_MS,
      },
      {
        id: "demo-note-3",
        title: "Dashboard copy",
        body: "Keep headings short and descriptive.",
        pinned: false,
        updatedAt: now - DAY_MS * 2,
      },
      {
        id: "demo-note-4",
        title: "Meeting notes",
        body: "Review the dashboard with the team.",
        pinned: false,
        updatedAt: now - DAY_MS * 3,
      },
      {
        id: "demo-note-5",
        title: "Release checklist",
        body: "Build, test, and screenshot the dashboard.",
        pinned: false,
        updatedAt: now - DAY_MS * 5,
      },
    ],
  };
}
