import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { renderWithRouter } from "../../test/render";
import { useNoteStore } from "../notes/note-store";
import { useTaskStore } from "../tasks/task-store";
import { AdminPage } from "./AdminPage";

describe("AdminPage", () => {
  beforeEach(() => {
    useTaskStore.setState({ tasks: [] });
    useNoteStore.setState({ notes: [] });
  });

  it("renders the full-screen console with sidebar and tables", () => {
    renderWithRouter(<AdminPage />);

    expect(
      screen.getByRole("heading", { name: /workspace overview/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Overview" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Tasks" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Notes" })).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Tasks" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Notes" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Members" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Task completion" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Note library" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Note activity" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Workspace details" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Open user menu" }),
    ).toBeInTheDocument();
    expect(screen.getByText("No tasks yet.")).toBeInTheDocument();
    expect(screen.getByText("No notes yet.")).toBeInTheDocument();
    expect(screen.getByText("Ada Lovelace")).toBeInTheDocument();
  });

  it("loads sample data into both admin tables", async () => {
    const user = userEvent.setup();
    renderWithRouter(<AdminPage />);

    await user.click(
      screen.getByRole("button", { name: /load sample data/i }),
    );

    expect(useTaskStore.getState().tasks).toHaveLength(5);
    expect(useNoteStore.getState().notes).toHaveLength(5);
    expect(screen.getByText("Review dashboard charts")).toBeInTheDocument();
    expect(screen.getByText("Chart ideas")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /load sample data/i }),
    ).toBeDisabled();
  });

  it("filters tasks and toggles a task from the table", async () => {
    const user = userEvent.setup();
    useTaskStore.setState({
      tasks: [
        { id: "1", title: "Write release notes", done: false },
        { id: "2", title: "Review dashboard", done: true },
      ],
    });

    renderWithRouter(<AdminPage />);

    await user.type(screen.getByLabelText("Search tasks"), "release");

    expect(screen.getByText("Write release notes")).toBeInTheDocument();
    expect(screen.queryByText("Review dashboard")).not.toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: /complete "write release notes"/i }),
    );

    await waitFor(() => {
      expect(useTaskStore.getState().tasks[0]?.done).toBe(true);
    });
  });

  it("pins a note from the table", async () => {
    const user = userEvent.setup();
    useNoteStore.setState({
      notes: [
        {
          id: "a",
          title: "Draft note",
          body: "Draft body",
          pinned: false,
          updatedAt: 100,
        },
      ],
    });

    renderWithRouter(<AdminPage />);

    await user.click(
      screen.getByRole("button", { name: /pin "draft note"/i }),
    );

    await waitFor(() => {
      expect(useNoteStore.getState().notes[0]?.pinned).toBe(true);
    });
  });

  it("filters members and opens related link menus", async () => {
    const user = userEvent.setup();
    renderWithRouter(<AdminPage />);

    await user.type(screen.getByLabelText("Search members"), "grace");

    expect(screen.getByText("Grace Hopper")).toBeInTheDocument();
    expect(screen.queryByText("Ada Lovelace")).not.toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: /open actions for grace hopper/i }),
    );

    const memberMenu = await screen.findByRole("menu");
    expect(within(memberMenu).getByText("View tasks")).toBeInTheDocument();
    expect(within(memberMenu).getByText("View notes")).toBeInTheDocument();
    expect(within(memberMenu).getByText("Email member")).toBeInTheDocument();

    await user.click(
      screen.getByRole("heading", { name: "Workspace overview" }),
    );
    await waitFor(() => {
      expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    });
    await user.click(screen.getByRole("button", { name: "Open user menu" }));

    const userMenu = await screen.findByRole("menu");
    expect(within(userMenu).getByText("Dashboard")).toBeInTheDocument();
    expect(within(userMenu).getByText("Tasks app")).toBeInTheDocument();
    expect(within(userMenu).getByText("Notes app")).toBeInTheDocument();
  });
});
