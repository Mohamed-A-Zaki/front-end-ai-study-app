import { describe, expect, it } from "vitest";
import {
  addNote,
  getNoteStats,
  removeNote,
  searchNotes,
  sortNotes,
  togglePin,
  updateNote,
} from "./notes";
import type { Note } from "./types";

const baseNotes: Note[] = [
  {
    id: "a",
    title: "Grocery list",
    body: "Milk and eggs",
    pinned: false,
    updatedAt: 100,
  },
  {
    id: "b",
    title: "Trip plan",
    body: "Book flights",
    pinned: true,
    updatedAt: 200,
  },
  {
    id: "c",
    title: "Reading",
    body: "Finish the design book",
    pinned: false,
    updatedAt: 300,
  },
];

describe("notes", () => {
  it("adds a trimmed note to the front", () => {
    const next = addNote(
      baseNotes,
      { title: "  New note  ", body: "  Body  " },
      500,
    );

    expect(next).toHaveLength(4);
    expect(next[0]).toMatchObject({
      title: "New note",
      body: "Body",
      pinned: false,
      updatedAt: 500,
    });
    expect(next[0]?.id).toEqual(expect.any(String));
    expect(next.slice(1)).toEqual(baseNotes);
  });

  it("ignores blank titles when adding", () => {
    expect(addNote(baseNotes, { title: "   ", body: "Body" }, 500)).toBe(
      baseNotes,
    );
  });

  it("updates only the matching note", () => {
    const next = updateNote(
      baseNotes,
      "a",
      { title: "  Shopping  ", body: " Bread " },
      600,
    );

    expect(next[0]).toMatchObject({
      title: "Shopping",
      body: "Bread",
      updatedAt: 600,
    });
    expect(next[1]).toEqual(baseNotes[1]);
    expect(baseNotes[0]).toMatchObject({ title: "Grocery list", updatedAt: 100 });
  });

  it("ignores blank titles when updating", () => {
    expect(
      updateNote(baseNotes, "a", { title: "  ", body: "Body" }, 600),
    ).toBe(baseNotes);
  });

  it("toggles the pinned state of the matching note", () => {
    const next = togglePin(baseNotes, "a");

    expect(next[0]?.pinned).toBe(true);
    expect(next[1]).toEqual(baseNotes[1]);
    expect(baseNotes[0]?.pinned).toBe(false);
  });

  it("removes the matching note", () => {
    expect(removeNote(baseNotes, "b")).toEqual([baseNotes[0], baseNotes[2]]);
  });

  it("sorts pinned notes first, then most recently updated", () => {
    expect(sortNotes(baseNotes).map((note) => note.id)).toEqual([
      "b",
      "c",
      "a",
    ]);
  });

  it("searches titles and bodies case-insensitively", () => {
    expect(searchNotes(baseNotes, "MILK").map((note) => note.id)).toEqual(["a"]);
    expect(searchNotes(baseNotes, "plan").map((note) => note.id)).toEqual([
      "b",
    ]);
    expect(searchNotes(baseNotes, "  ").map((note) => note.id)).toEqual([
      "b",
      "c",
      "a",
    ]);
    expect(searchNotes(baseNotes, "missing")).toEqual([]);
  });

  it("computes stats", () => {
    expect(getNoteStats(baseNotes)).toEqual({
      total: 3,
      pinned: 1,
      unpinned: 2,
    });
  });
});
