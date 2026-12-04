import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { useNoteStore } from "../notes/note-store";
import { useTaskStore } from "../tasks/task-store";
import { renderWithProviders } from "../../test/render";
import { DashboardPage } from "./DashboardPage";

describe("DashboardPage", () => {
  beforeEach(() => {
    useTaskStore.setState({ tasks: [] });
    useNoteStore.setState({ notes: [] });
  });

  it("renders the dashboard sections", () => {
    renderWithProviders(<DashboardPage />);

    expect(
      screen.getByRole("heading", { name: /see the big picture/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /task completion/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /note library/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /workspace totals/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: /note activity/i }),
    ).toBeInTheDocument();
  });

  it("loads sample data into the task and note stores", async () => {
    const user = userEvent.setup();
    renderWithProviders(<DashboardPage />);

    const loadButton = screen.getByRole("button", {
      name: /load sample data/i,
    });
    expect(loadButton).toBeEnabled();

    await user.click(loadButton);

    await waitFor(() => {
      expect(useTaskStore.getState().tasks).toHaveLength(5);
      expect(useNoteStore.getState().notes).toHaveLength(5);
    });

    expect(
      screen.getByRole("button", { name: /load sample data/i }),
    ).toBeDisabled();
  });
});
