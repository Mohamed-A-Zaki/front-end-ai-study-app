import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { useNoteStore } from "../features/notes/note-store";
import { useTaskStore } from "../features/tasks/task-store";
import { renderRoutes } from "../test/render";
import { routes } from "./routes";

describe("app routing", () => {
  beforeEach(() => {
    useTaskStore.setState({ tasks: [] });
    useNoteStore.setState({ notes: [] });
  });

  it("navigates between apps and keeps tasks in the store", async () => {
    const user = userEvent.setup();
    renderRoutes(routes);

    expect(
      screen.getByRole("heading", { name: /four apps/i }),
    ).toBeInTheDocument();

    await user.click(screen.getByRole("link", { name: "Tasks" }));
    expect(
      await screen.findByRole("heading", { name: /get things done/i }),
    ).toBeInTheDocument();

    await user.type(screen.getByLabelText("Task title"), "Persist me");
    await user.click(screen.getByRole("button", { name: /add task/i }));
    expect(screen.getByText("Persist me")).toBeInTheDocument();

    await user.click(screen.getByRole("link", { name: /mono apps/i }));
    expect(
      await screen.findByRole("heading", { name: /four apps/i }),
    ).toBeInTheDocument();

    await user.click(screen.getByRole("link", { name: "Tasks" }));
    expect(await screen.findByText("Persist me")).toBeInTheDocument();
  });

  it("navigates to the notes app", async () => {
    const user = userEvent.setup();
    renderRoutes(routes);

    await user.click(screen.getByRole("link", { name: "Notes" }));

    expect(
      await screen.findByRole("heading", { name: /keep it noted/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /new note/i }),
    ).toBeInTheDocument();
  });

  it("navigates to the dashboard and loads sample data", async () => {
    const user = userEvent.setup();
    renderRoutes(routes);

    await user.click(screen.getByRole("link", { name: "Dashboard" }));

    expect(
      await screen.findByRole("heading", { name: /see the big picture/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /task completion/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /note library/i }),
    ).toBeInTheDocument();

    await user.click(
      screen.getByRole("button", { name: /load sample data/i }),
    );

    expect(useTaskStore.getState().tasks).toHaveLength(5);
    expect(useNoteStore.getState().notes).toHaveLength(5);
  });

  it("navigates to the full-screen admin console", async () => {
    const user = userEvent.setup();
    renderRoutes(routes);

    await user.click(screen.getByRole("link", { name: "Admin" }));

    expect(
      await screen.findByRole("heading", { name: /workspace overview/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Overview" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /back to apps/i }),
    ).toBeInTheDocument();
  });

  it("renders the 404 page for unknown routes", () => {
    renderRoutes(routes, ["/missing"]);

    expect(screen.getByText("404")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /route not found/i }),
    ).toBeInTheDocument();
  });
});
