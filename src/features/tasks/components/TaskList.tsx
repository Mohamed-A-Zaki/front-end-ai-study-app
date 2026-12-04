import { IconChecklist, IconListCheck } from "@tabler/icons-react";
import type { Task } from "../types";
import { TaskItem } from "./TaskItem";

type TaskListProps = {
  tasks: Task[];
  onToggle: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
};

export function TaskList({ tasks, onToggle, onEdit, onDelete }: TaskListProps) {
  return (
    <section className="ds-panel overflow-hidden">
      <div className="flex items-center justify-between gap-3 border-b-2 border-ink bg-surface-muted px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2">
          <IconListCheck size={18} stroke={2.2} />
          <h2 className="text-sm font-black uppercase tracking-[0.16em]">
            Task list
          </h2>
        </div>
        <span className="ds-chip">
          {tasks.length} {tasks.length === 1 ? "item" : "items"}
        </span>
      </div>

      {tasks.length === 0 ? (
        <EmptyState />
      ) : (
        <ul className="divide-y-2 divide-line">
          {tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={onToggle}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </ul>
      )}
    </section>
  );
}

function EmptyState() {
  return (
    <div className="m-4 rounded-brutal border-2 border-dashed border-ink/30 px-6 py-14 text-center sm:m-5">
      <div className="ds-icon-box mx-auto mb-4 h-12 w-12">
        <IconChecklist size={22} stroke={2.2} />
      </div>
      <p className="text-sm font-bold">Nothing here yet.</p>
      <p className="mt-1 text-xs text-muted">
        Add your first task above to get started.
      </p>
    </div>
  );
}
