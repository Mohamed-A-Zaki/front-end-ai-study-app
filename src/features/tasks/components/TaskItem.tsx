import { Checkbox } from "@mantine/core";
import { IconPencil, IconTrash } from "@tabler/icons-react";
import { cx } from "../../../shared/lib/cx";
import { IconAction } from "../../../shared/ui/IconAction";
import type { Task } from "../types";

type TaskItemProps = {
  task: Task;
  onToggle: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
};

export function TaskItem({ task, onToggle, onEdit, onDelete }: TaskItemProps) {
  return (
    <li className="group flex items-center gap-3 px-4 py-3.5 sm:px-5">
      <Checkbox
        checked={task.done}
        onChange={() => onToggle(task.id)}
        aria-label={`Mark "${task.title}" as ${
          task.done ? "incomplete" : "complete"
        }`}
        classNames={{
          input:
            "h-5 w-5 cursor-pointer border-2 border-ink bg-paper checked:bg-ink",
          icon: "text-paper",
        }}
      />
      <span
        className={cx(
          "min-w-0 flex-1 truncate text-sm font-medium",
          task.done ? "text-muted line-through" : "text-ink",
        )}
      >
        {task.title}
      </span>
      <span className="hidden text-[10px] font-bold uppercase tracking-[0.16em] text-muted sm:inline">
        {task.done ? "Done" : "Active"}
      </span>
      <div className="flex items-center gap-2">
        <IconAction
          label="Edit task"
          ariaLabel={`Edit "${task.title}"`}
          onClick={() => onEdit(task)}
        >
          <IconPencil size={16} stroke={2.2} />
        </IconAction>
        <IconAction
          label="Delete task"
          ariaLabel={`Delete "${task.title}"`}
          tone="danger"
          onClick={() => onDelete(task)}
        >
          <IconTrash size={16} stroke={2.2} />
        </IconAction>
      </div>
    </li>
  );
}
