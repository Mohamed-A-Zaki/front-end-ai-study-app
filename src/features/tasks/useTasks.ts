import { useMemo } from "react";
import { useTaskStore } from "./task-store";
import { getTaskStats } from "./tasks";

export function useTasks() {
  const tasks = useTaskStore((state) => state.tasks);
  const addTask = useTaskStore((state) => state.addTask);
  const toggleTask = useTaskStore((state) => state.toggleTask);
  const renameTask = useTaskStore((state) => state.renameTask);
  const removeTask = useTaskStore((state) => state.removeTask);

  const stats = useMemo(() => getTaskStats(tasks), [tasks]);

  return { tasks, stats, addTask, toggleTask, renameTask, removeTask };
}
