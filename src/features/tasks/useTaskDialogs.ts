import { useCallback, useState, type FormEvent } from "react";
import type { DeleteTaskDialog, EditTaskDialog, Task } from "./types";

type UseTaskDialogsOptions = {
  onRename: (id: string, title: string) => void;
  onRemove: (id: string) => void;
};

export function useTaskDialogs({ onRename, onRemove }: UseTaskDialogsOptions) {
  const [taskToEdit, setTaskToEdit] = useState<Task | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [taskToDelete, setTaskToDelete] = useState<Task | null>(null);

  const openEdit = useCallback((task: Task) => {
    setTaskToEdit(task);
    setEditTitle(task.title);
  }, []);

  const closeEdit = useCallback(() => {
    setTaskToEdit(null);
    setEditTitle("");
  }, []);

  const submitEdit = useCallback(
    (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      if (!taskToEdit) return;

      const title = editTitle.trim();
      if (!title) return;

      onRename(taskToEdit.id, title);
      setTaskToEdit(null);
      setEditTitle("");
    },
    [editTitle, onRename, taskToEdit],
  );

  const openDelete = useCallback((task: Task) => {
    setTaskToDelete(task);
  }, []);

  const closeDelete = useCallback(() => {
    setTaskToDelete(null);
  }, []);

  const confirmDelete = useCallback(() => {
    if (!taskToDelete) return;

    onRemove(taskToDelete.id);
    setTaskToDelete(null);
  }, [onRemove, taskToDelete]);

  const editDialog: EditTaskDialog = {
    opened: taskToEdit !== null,
    title: editTitle,
    canSave: editTitle.trim().length > 0,
    open: openEdit,
    close: closeEdit,
    setTitle: setEditTitle,
    submit: submitEdit,
  };

  const deleteDialog: DeleteTaskDialog = {
    opened: taskToDelete !== null,
    task: taskToDelete,
    open: openDelete,
    close: closeDelete,
    confirm: confirmDelete,
  };

  return { editDialog, deleteDialog };
}
