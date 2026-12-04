import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { renderWithProviders } from "../../test/render";
import { useTaskStore } from "./task-store";
import { TasksPage } from "./TasksPage";

describe("TasksPage", () => {
  beforeEach(() => {
    useTaskStore.setState({ tasks: [] });
  });

  it("adds a task and toggles it", async () => {
    const user = userEvent.setup();
    renderWithProviders(<TasksPage />);

    await user.type(screen.getByLabelText("Task title"), "Write unit tests");
    await user.click(screen.getByRole("button", { name: /add task/i }));

    expect(screen.getByText("Write unit tests")).toBeInTheDocument();
    expect(screen.getByText("1 item")).toBeInTheDocument();

    const checkbox = screen.getByRole("checkbox", {
      name: /mark "write unit tests" as complete/i,
    });
    await user.click(checkbox);

    expect(checkbox).toBeChecked();
    expect(screen.getByText("Write unit tests")).toHaveClass("line-through");
  });

  it("edits a task", async () => {
    const user = userEvent.setup();
    renderWithProviders(<TasksPage />);

    await user.type(screen.getByLabelText("Task title"), "Draft title");
    await user.click(screen.getByRole("button", { name: /add task/i }));

    await user.click(
      screen.getByRole("button", { name: /edit "draft title"/i }),
    );

    const input = await screen.findByLabelText("Edit task title");
    await user.clear(input);
    await user.type(input, "Final title");
    await user.click(screen.getByRole("button", { name: /save changes/i }));

    expect(await screen.findByText("Final title")).toBeInTheDocument();
    await waitFor(() => {
      expect(screen.queryByText("Draft title")).not.toBeInTheDocument();
    });
  });

  it("deletes a task after confirmation", async () => {
    const user = userEvent.setup();
    renderWithProviders(<TasksPage />);

    await user.type(screen.getByLabelText("Task title"), "Throwaway");
    await user.click(screen.getByRole("button", { name: /add task/i }));

    await user.click(
      screen.getByRole("button", { name: /delete "throwaway"/i }),
    );
    await user.click(
      await screen.findByRole("button", { name: "Delete task" }),
    );

    expect(await screen.findByText("Nothing here yet.")).toBeInTheDocument();
    expect(useTaskStore.getState().tasks).toHaveLength(0);
  });
});
