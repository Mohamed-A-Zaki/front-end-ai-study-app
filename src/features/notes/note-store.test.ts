import { beforeEach, describe, expect, it } from "vitest";
import { useNoteStore } from "./note-store";

describe("note store", () => {
  beforeEach(() => {
    useNoteStore.setState({ notes: [] });
  });

  it("adds notes", () => {
    useNoteStore
      .getState()
      .addNote({ title: "  First note  ", body: " Body " });

    const [note] = useNoteStore.getState().notes;
    expect(note?.title).toBe("First note");
    expect(note?.body).toBe("Body");
    expect(note?.pinned).toBe(false);
  });

  it("updates, pins, and removes a note", () => {
    useNoteStore.getState().addNote({ title: "One", body: "Body" });
    const id = useNoteStore.getState().notes[0].id;

    useNoteStore
      .getState()
      .updateNote(id, { title: "Renamed", body: "Updated" });
    expect(useNoteStore.getState().notes[0]).toMatchObject({
      title: "Renamed",
      body: "Updated",
    });

    useNoteStore.getState().togglePin(id);
    expect(useNoteStore.getState().notes[0]?.pinned).toBe(true);

    useNoteStore.getState().removeNote(id);
    expect(useNoteStore.getState().notes).toHaveLength(0);
  });
});
