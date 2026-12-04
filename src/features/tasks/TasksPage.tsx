import { DeleteTaskModal } from "./components/DeleteTaskModal";
import { EditTaskModal } from "./components/EditTaskModal";
import { Hero } from "./components/Hero";
import { StatsGrid } from "./components/StatsGrid";
import { TaskComposer } from "./components/TaskComposer";
import { TaskList } from "./components/TaskList";
import { useTaskDialogs } from "./useTaskDialogs";
import { useTasks } from "./useTasks";

export function TasksPage() {
  const { tasks, stats, addTask, toggleTask, renameTask, removeTask } =
    useTasks();
  const { editDialog, deleteDialog } = useTaskDialogs({
    onRename: renameTask,
    onRemove: removeTask,
  });

  return (
    <>
      <Hero />
      <StatsGrid stats={stats} />
      <TaskComposer onAdd={addTask} />
      <TaskList
        tasks={tasks}
        onToggle={toggleTask}
        onEdit={editDialog.open}
        onDelete={deleteDialog.open}
      />
      <EditTaskModal dialog={editDialog} />
      <DeleteTaskModal dialog={deleteDialog} />
    </>
  );
}
