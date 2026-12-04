import { describe, expect, it } from "vitest";
import type { Note } from "../notes/types";
import {
  createDemoData,
  getCompletionRate,
  getNoteActivity,
  getNoteStateData,
  getTaskCompletionData,
  getWorkspaceTotals,
} from "./dashboard-data";

const taskStats = { total: 5, active: 3, completed: 2 };
const noteStats = { total: 5, pinned: 2, unpinned: 3 };

describe("dashboard data", () => {
  it("computes the task completion rate", () => {
    expect(getCompletionRate(taskStats)).toBe(40);
    expect(getCompletionRate({ total: 0, active: 0, completed: 0 })).toBe(0);
  });

  it("builds task completion chart data", () => {
    expect(getTaskCompletionData(taskStats)).toEqual([
      { name: "Completed", value: 2, color: "#09090b" },
      { name: "Active", value: 3, color: "#a1a1aa" },
    ]);
    expect(
      getTaskCompletionData({ total: 0, active: 0, completed: 0 }),
    ).toEqual([{ name: "No tasks", value: 1, color: "#e4e4e7" }]);
  });

  it("builds note state chart data", () => {
    expect(getNoteStateData(noteStats)).toEqual([
      { name: "Pinned", value: 2, color: "#09090b" },
      { name: "Unpinned", value: 3, color: "#a1a1aa" },
    ]);
    expect(getNoteStateData({ total: 0, pinned: 0, unpinned: 0 })).toEqual([
      { name: "No notes", value: 1, color: "#e4e4e7" },
    ]);
  });

  it("builds workspace totals", () => {
    expect(
      getWorkspaceTotals({ task: taskStats, note: noteStats }),
    ).toEqual([
      { label: "Tasks", value: 5 },
      { label: "Done", value: 2 },
      { label: "Notes", value: 5 },
      { label: "Pinned", value: 2 },
    ]);
  });

  it("buckets note activity into the last seven days", () => {
    const now = new Date(2026, 11, 4, 12).getTime();
    const day = 86_400_000;
    const notes: Note[] = [
      {
        id: "a",
        title: "Today",
        body: "",
        pinned: false,
        updatedAt: now,
      },
      {
        id: "b",
        title: "Yesterday",
        body: "",
        pinned: false,
        updatedAt: now - day,
      },
      {
        id: "c",
        title: "Too old",
        body: "",
        pinned: false,
        updatedAt: now - day * 8,
      },
    ];

    const activity = getNoteActivity(notes, now, 7);

    expect(activity).toHaveLength(7);
    expect(activity[6]?.notes).toBe(1);
    expect(activity[5]?.notes).toBe(1);
    expect(activity.reduce((total, point) => total + point.notes, 0)).toBe(2);
  });

  it("creates a demo dataset", () => {
    const now = 1_800_000_000_000;
    const data = createDemoData(now);

    expect(data.tasks).toHaveLength(5);
    expect(data.tasks.filter((task) => task.done)).toHaveLength(2);
    expect(data.notes).toHaveLength(5);
    expect(data.notes.filter((note) => note.pinned)).toHaveLength(2);
    expect(data.notes[0]?.updatedAt).toBe(now);
  });
});
