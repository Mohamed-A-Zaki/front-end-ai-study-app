import { beforeEach, describe, expect, it } from "vitest";
import { useTaskStore } from "./task-store";

describe("task store", () => {
  beforeEach(() => {
    useTaskStore.setState({ tasks: [] });
  });

  it("adds tasks", () => {
    useTaskStore.getState().addTask("  Write tests  ");

    const [task] = useTaskStore.getState().tasks;
    expect(task?.title).toBe("Write tests");
    expect(task?.done).toBe(false);
  });

  it("toggles, renames, and removes a task", () => {
    useTaskStore.getState().addTask("One");
    const id = useTaskStore.getState().tasks[0].id;

    useTaskStore.getState().toggleTask(id);
    expect(useTaskStore.getState().tasks[0]?.done).toBe(true);

    useTaskStore.getState().renameTask(id, "Renamed");
    expect(useTaskStore.getState().tasks[0]?.title).toBe("Renamed");

    useTaskStore.getState().removeTask(id);
    expect(useTaskStore.getState().tasks).toHaveLength(0);
  });
});
