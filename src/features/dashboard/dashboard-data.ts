import type { Note, NoteStats } from "../notes/types";
import type { TaskStats } from "../tasks/types";

export { createDemoData, type DemoData } from "../../shared/lib/demo-data";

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
