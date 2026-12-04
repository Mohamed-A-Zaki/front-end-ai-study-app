import { describe, expect, it } from "vitest";
import {
  addTask,
  getTaskStats,
  removeTask,
  renameTask,
  toggleTask,
} from "./tasks";
import type { Task } from "./types";

const baseTasks: Task[] = [
  { id: "a", title: "First", done: false },
  { id: "b", title: "Second", done: true },
];

describe("tasks", () => {
  it("adds a trimmed task to the front", () => {
    const next = addTask(baseTasks, "  New task  ");

    expect(next).toHaveLength(3);
    expect(next[0]).toMatchObject({ title: "New task", done: false });
    expect(next[0]?.id).toEqual(expect.any(String));
    expect(next.slice(1)).toEqual(baseTasks);
  });

  it("ignores blank titles when adding", () => {
    expect(addTask(baseTasks, "   ")).toBe(baseTasks);
  });

  it("toggles only the matching task", () => {
    const next = toggleTask(baseTasks, "a");

    expect(next[0]?.done).toBe(true);
    expect(next[1]).toEqual(baseTasks[1]);
    expect(baseTasks[0]?.done).toBe(false);
  });

  it("renames only the matching task with a trimmed title", () => {
    const next = renameTask(baseTasks, "b", "  Renamed  ");

    expect(next[1]?.title).toBe("Renamed");
    expect(next[0]).toEqual(baseTasks[0]);
  });

  it("ignores blank titles when renaming", () => {
    expect(renameTask(baseTasks, "b", "  ")).toBe(baseTasks);
  });

  it("removes the matching task", () => {
    expect(removeTask(baseTasks, "a")).toEqual([baseTasks[1]]);
  });

  it("computes stats", () => {
    expect(getTaskStats(baseTasks)).toEqual({
      total: 2,
      active: 1,
      completed: 1,
    });
  });
});
