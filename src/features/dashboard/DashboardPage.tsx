import { useCallback, useMemo } from "react";
import { notify } from "../../shared/lib/notify";
import { useNoteStore } from "../notes/note-store";
import { useNotes } from "../notes/useNotes";
import { useTaskStore } from "../tasks/task-store";
import { useTasks } from "../tasks/useTasks";
import { Hero } from "./components/Hero";
import { StatsGrid } from "./components/StatsGrid";
import { WorkspaceCharts } from "./components/WorkspaceCharts";
import {
  createDemoData,
  type DashboardStats,
} from "./dashboard-data";

export function DashboardPage() {
  const { tasks, stats: taskStats } = useTasks();
  const { notes, stats: noteStats } = useNotes();

  const stats = useMemo<DashboardStats>(
    () => ({ task: taskStats, note: noteStats }),
    [taskStats, noteStats],
  );

  const canLoadDemo = tasks.length === 0 && notes.length === 0;

  const handleLoadDemo = useCallback(() => {
    const { tasks: demoTasks, notes: demoNotes } = createDemoData();

    useTaskStore.setState({ tasks: demoTasks });
    useNoteStore.setState({ notes: demoNotes });
    notify({
      title: "Sample data loaded",
      message: "The dashboard is now populated with demo tasks and notes.",
    });
  }, []);

  return (
    <>
      <Hero canLoadDemo={canLoadDemo} onLoadDemo={handleLoadDemo} />
      <StatsGrid stats={stats} />
      <WorkspaceCharts stats={stats} notes={notes} />
    </>
  );
}
