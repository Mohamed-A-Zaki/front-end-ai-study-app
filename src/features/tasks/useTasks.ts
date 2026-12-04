import { useCallback, useMemo } from "react";
import { notify } from "../../shared/lib/notify";
import { useTaskStore } from "./task-store";
import { getTaskStats } from "./tasks";

export function useTasks() {
  const tasks = useTaskStore((state) => state.tasks);
  const addTaskToStore = useTaskStore((state) => state.addTask);
  const toggleTaskInStore = useTaskStore((state) => state.toggleTask);
  const renameTaskInStore = useTaskStore((state) => state.renameTask);
  const removeTaskFromStore = useTaskStore((state) => state.removeTask);

  const addTask = useCallback(
    (title: string) => {
      const trimmed = title.trim();
      if (!trimmed) return;

      addTaskToStore(trimmed);
      notify({
        title: "Task added",
        message: `"${trimmed}" is on your list.`,
      });
    },
    [addTaskToStore],
  );

  const toggleTask = useCallback(
    (id: string) => {
      const task = useTaskStore
        .getState()
        .tasks.find((item) => item.id === id);

      toggleTaskInStore(id);
      if (!task) return;

      if (task.done) {
        notify({
          title: "Task reopened",
          message: `"${task.title}" is active again.`,
          tone: "info",
          autoClose: 2500,
        });
      } else {
        notify({
          title: "Task completed",
          message: `"${task.title}" is done.`,
          autoClose: 2500,
        });
      }
    },
    [toggleTaskInStore],
  );

  const renameTask = useCallback(
    (id: string, title: string) => {
      const trimmed = title.trim();
      if (!trimmed) return;

      renameTaskInStore(id, trimmed);
      notify({
        title: "Task updated",
        message: `"${trimmed}" was saved.`,
      });
    },
    [renameTaskInStore],
  );

  const removeTask = useCallback(
    (id: string) => {
      const task = useTaskStore
        .getState()
        .tasks.find((item) => item.id === id);

      removeTaskFromStore(id);
      if (!task) return;

      notify({
        title: "Task deleted",
        message: `"${task.title}" was removed.`,
        tone: "danger",
        autoClose: 5000,
      });
    },
    [removeTaskFromStore],
  );

  const stats = useMemo(() => getTaskStats(tasks), [tasks]);

  return { tasks, stats, addTask, toggleTask, renameTask, removeTask };
}
