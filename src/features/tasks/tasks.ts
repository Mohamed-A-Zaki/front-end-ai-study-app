import { createId } from "../../shared/lib/id";
import type { Task, TaskStats } from "./types";

function createTask(title: string): Task {
  return { id: createId(), title, done: false };
}

export function addTask(tasks: Task[], rawTitle: string): Task[] {
  const title = rawTitle.trim();
  if (!title) return tasks;

  return [createTask(title), ...tasks];
}

export function toggleTask(tasks: Task[], id: string): Task[] {
  return tasks.map((task) =>
    task.id === id ? { ...task, done: !task.done } : task,
  );
}

export function renameTask(
  tasks: Task[],
  id: string,
  rawTitle: string,
): Task[] {
  const title = rawTitle.trim();
  if (!title) return tasks;

  return tasks.map((task) => (task.id === id ? { ...task, title } : task));
}

export function removeTask(tasks: Task[], id: string): Task[] {
  return tasks.filter((task) => task.id !== id);
}

export function getTaskStats(tasks: Task[]): TaskStats {
  const completed = tasks.reduce(
    (count, task) => (task.done ? count + 1 : count),
    0,
  );

  return {
    total: tasks.length,
    active: tasks.length - completed,
    completed,
  };
}
