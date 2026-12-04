import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { renderWithProviders } from "../../test/render";
import { useNoteStore } from "./note-store";
import { NotesPage } from "./NotesPage";

describe("NotesPage", () => {
  beforeEach(() => {
    useNoteStore.setState({ notes: [] });
  });

  it("creates a note", async () => {
    const user = userEvent.setup();
    renderWithProviders(<NotesPage />);

    await user.click(screen.getByRole("button", { name: /new note/i }));

    await user.type(await screen.findByLabelText("Note title"), "Grocery list");
    await user.type(screen.getByLabelText("Note body"), "Milk and eggs");
    await user.click(screen.getByRole("button", { name: "Add note" }));

    expect(await screen.findByText("Grocery list")).toBeInTheDocument();
    expect(screen.getByText("Milk and eggs")).toBeInTheDocument();
    expect(screen.getByText("Showing 1 of 1")).toBeInTheDocument();
    expect(useNoteStore.getState().notes).toHaveLength(1);
  });

  it("searches titles and bodies and clears the query", async () => {
    const user = userEvent.setup();
    useNoteStore.setState({
      notes: [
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
          pinned: false,
          updatedAt: 200,
        },
      ],
    });

    renderWithProviders(<NotesPage />);

    await user.type(screen.getByLabelText("Search notes"), "milk");

    expect(screen.getByText("Grocery list")).toBeInTheDocument();
    expect(screen.queryByText("Trip plan")).not.toBeInTheDocument();
    expect(screen.getByText("Showing 1 of 2")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Clear search" }));

    expect(screen.getByText("Trip plan")).toBeInTheDocument();
    expect(screen.getByText("Showing 2 of 2")).toBeInTheDocument();
  });

  it("pins, edits, and deletes a note", async () => {
    const user = userEvent.setup();
    useNoteStore.setState({
      notes: [
        {
          id: "a",
          title: "Draft title",
          body: "Draft body",
          pinned: false,
          updatedAt: 100,
        },
      ],
    });

    renderWithProviders(<NotesPage />);

    await user.click(
      screen.getByRole("button", { name: /pin "draft title"/i }),
    );

    expect(
      await screen.findByRole("heading", { name: /pinned/i }),
    ).toBeInTheDocument();
    expect(useNoteStore.getState().notes[0]?.pinned).toBe(true);

    await user.click(
      screen.getByRole("button", { name: /edit "draft title"/i }),
    );

    const titleInput = await screen.findByLabelText("Note title");
    await user.clear(titleInput);
    await user.type(titleInput, "Final title");

    const bodyInput = screen.getByLabelText("Note body");
    await user.clear(bodyInput);
    await user.type(bodyInput, "Final body");

    await user.click(screen.getByRole("button", { name: /save changes/i }));

    expect(await screen.findByText("Final title")).toBeInTheDocument();
    expect(screen.getByText("Final body")).toBeInTheDocument();
    await waitFor(() => {
      expect(screen.queryByText("Draft title")).not.toBeInTheDocument();
    });

    await user.click(
      screen.getByRole("button", { name: /delete "final title"/i }),
    );
    await user.click(
      await screen.findByRole("button", { name: "Delete note" }),
    );

    expect(await screen.findByText("No notes yet.")).toBeInTheDocument();
    expect(useNoteStore.getState().notes).toHaveLength(0);
  });
});
