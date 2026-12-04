import type { Note, NoteStats } from "../notes/types";
import type { Task, TaskStats } from "../tasks/types";

export type DashboardStats = {
  task: TaskStats;
  note: NoteStats;
};

export type DonutDatum = {
  name: string;
  value: number;
  color: string;
};

export type WorkspaceTotal = {
  label: string;
  value: number;
};

export type ActivityPoint = {
  day: string;
  notes: number;
};

export type DemoData = {
  tasks: Task[];
  notes: Note[];
};

const DAY_MS = 86_400_000;

export function getCompletionRate(stats: TaskStats): number {
  if (stats.total === 0) return 0;

  return Math.round((stats.completed / stats.total) * 100);
}

export function getTaskCompletionData(stats: TaskStats): DonutDatum[] {
  if (stats.total === 0) {
    return [{ name: "No tasks", value: 1, color: "#e4e4e7" }];
  }

  return [
    { name: "Completed", value: stats.completed, color: "#09090b" },
    { name: "Active", value: stats.active, color: "#a1a1aa" },
  ];
}

export function getNoteStateData(stats: NoteStats): DonutDatum[] {
  if (stats.total === 0) {
    return [{ name: "No notes", value: 1, color: "#e4e4e7" }];
  }

  return [
    { name: "Pinned", value: stats.pinned, color: "#09090b" },
    { name: "Unpinned", value: stats.unpinned, color: "#a1a1aa" },
  ];
}

export function getWorkspaceTotals({
  task,
  note,
}: DashboardStats): WorkspaceTotal[] {
  return [
    { label: "Tasks", value: task.total },
    { label: "Done", value: task.completed },
    { label: "Notes", value: note.total },
    { label: "Pinned", value: note.pinned },
  ];
}

export function getNoteActivity(
  notes: Note[],
  now = Date.now(),
  days = 7,
): ActivityPoint[] {
  const today = new Date(now);
  today.setHours(0, 0, 0, 0);

  const buckets = Array.from({ length: days }, (_, index) => {
    const date = new Date(today);
    date.setDate(today.getDate() - (days - 1 - index));

    return {
      key: date.toDateString(),
      day: date.toLocaleDateString(undefined, { weekday: "short" }),
      notes: 0,
    };
  });

  const byDay = new Map(buckets.map((bucket) => [bucket.key, bucket]));

  for (const note of notes) {
    const date = new Date(note.updatedAt);
    date.setHours(0, 0, 0, 0);

    const bucket = byDay.get(date.toDateString());
    if (bucket) bucket.notes += 1;
  }

  return buckets.map(({ day, notes: count }) => ({ day, notes: count }));
}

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
