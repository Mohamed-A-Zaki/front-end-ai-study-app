import { useState, type FormEvent } from "react";
import { IconPlus } from "@tabler/icons-react";
import { fieldLabelClasses } from "../../../shared/ui/classes";
import { PrimaryButton } from "../../../shared/ui/PrimaryButton";
import { TextField } from "../../../shared/ui/TextField";

type TaskComposerProps = {
  onAdd: (title: string) => void;
};

export function TaskComposer({ onAdd }: TaskComposerProps) {
  const [title, setTitle] = useState("");
  const trimmedTitle = title.trim();

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!trimmedTitle) return;

    onAdd(trimmedTitle);
    setTitle("");
  };

  return (
    <form onSubmit={handleSubmit} className="ds-panel p-4 sm:p-5">
      <div className="mb-3 flex items-center justify-between">
        <label htmlFor="task-title" className={fieldLabelClasses}>
          New task
        </label>
        <span className="text-[11px] uppercase tracking-[0.18em] text-muted">
          Press Enter
        </span>
      </div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <TextField
          id="task-title"
          value={title}
          onChange={(event) => setTitle(event.currentTarget.value)}
          placeholder="What needs doing?"
          aria-label="Task title"
          className="flex-1"
        />
        <PrimaryButton
          type="submit"
          disabled={!trimmedTitle}
          leftSection={<IconPlus size={18} stroke={2.5} />}
          className="shrink-0"
        >
          Add task
        </PrimaryButton>
      </div>
    </form>
  );
}
