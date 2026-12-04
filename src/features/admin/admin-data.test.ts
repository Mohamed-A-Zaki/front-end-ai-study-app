import { describe, expect, it } from "vitest";
import type { Note } from "../notes/types";
import type { Task } from "../tasks/types";
import { filterNotes, filterTasks, formatUpdatedAt } from "./admin-data";

const tasks: Task[] = [
  { id: "1", title: "Write release notes", done: false },
  { id: "2", title: "Review dashboard", done: true },
  { id: "3", title: "Polish charts", done: false },
];

const notes: Note[] = [
  {
    id: "a",
    title: "Chart ideas",
    body: "Compare bar and donut charts.",
    pinned: true,
    updatedAt: 100,
  },
  {
    id: "b",
    title: "Meeting notes",
    body: "Review the dashboard with the team.",
    pinned: false,
    updatedAt: 300,
  },
  {
    id: "c",
    title: "Release checklist",
    body: "Build, test, and ship.",
    pinned: false,
    updatedAt: 200,
  },
];

describe("admin data", () => {
  it("filters tasks by query and status", () => {
    expect(
      filterTasks(tasks, { query: "chart", status: "all", sort: "title-asc" }),
    ).toEqual([tasks[2]]);
    expect(
      filterTasks(tasks, {
        query: "",
        status: "completed",
        sort: "title-asc",
      }),
    ).toEqual([tasks[1]]);
    expect(
      filterTasks(tasks, { query: "", status: "active", sort: "title-asc" }),
    ).toEqual([tasks[2], tasks[0]]);
  });

  it("sorts tasks by title and status", () => {
    expect(
      filterTasks(tasks, { query: "", status: "all", sort: "title-desc" }),
    ).toEqual([tasks[0], tasks[1], tasks[2]]);
    expect(
      filterTasks(tasks, { query: "", status: "all", sort: "status" }),
    ).toEqual([tasks[2], tasks[0], tasks[1]]);
  });

  it("filters notes by title, body, and pin state", () => {
    expect(
      filterNotes(notes, {
        query: "dashboard",
        pinned: "all",
        sort: "updated-desc",
      }),
    ).toEqual([notes[1]]);
    expect(
      filterNotes(notes, {
        query: "",
        pinned: "pinned",
        sort: "updated-desc",
      }),
    ).toEqual([notes[0]]);
    expect(
      filterNotes(notes, {
        query: "",
        pinned: "unpinned",
        sort: "updated-desc",
      }),
    ).toEqual([notes[1], notes[2]]);
  });

  it("sorts notes by update time and title", () => {
    expect(
      filterNotes(notes, {
        query: "",
        pinned: "all",
        sort: "updated-asc",
      }),
    ).toEqual([notes[0], notes[2], notes[1]]);
    expect(
      filterNotes(notes, {
        query: "",
        pinned: "all",
        sort: "title-asc",
      }),
    ).toEqual([notes[0], notes[1], notes[2]]);
  });

  it("formats update timestamps", () => {
    const timestamp = new Date(2026, 11, 4).getTime();

    expect(formatUpdatedAt(timestamp)).toContain("2026");
  });
});
