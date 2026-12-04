import { useCallback, useState } from "react";
import { IconShieldCheck } from "@tabler/icons-react";
import { createDemoData } from "../../shared/lib/demo-data";
import { notify } from "../../shared/lib/notify";
import { useNoteStore } from "../notes/note-store";
import { useNotes } from "../notes/useNotes";
import { useTaskStore } from "../tasks/task-store";
import { useTasks } from "../tasks/useTasks";
import { AdminCharts } from "./components/AdminCharts";
import { AdminSidebar, type AdminSection } from "./components/AdminSidebar";
import { AdminStats } from "./components/AdminStats";
import { AdminTopbar } from "./components/AdminTopbar";
import { MemberTable } from "./components/MemberTable";
import { NoteTable } from "./components/NoteTable";
import { TaskTable } from "./components/TaskTable";
import { WorkspaceDetails } from "./components/WorkspaceDetails";
import { members } from "./member-data";

export function AdminPage() {
  const { tasks, stats: taskStats, toggleTask } = useTasks();
  const { notes, stats: noteStats, togglePin } = useNotes();
  const [activeSection, setActiveSection] = useState<AdminSection>("overview");

  const canLoadDemo = tasks.length === 0 && notes.length === 0;

  const handleNavigate = (section: AdminSection) => {
    setActiveSection(section);
    document
      .getElementById(section)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleLoadDemo = useCallback(() => {
    const { tasks: demoTasks, notes: demoNotes } = createDemoData();

    useTaskStore.setState({ tasks: demoTasks });
    useNoteStore.setState({ notes: demoNotes });
    notify({
      title: "Sample data loaded",
      message: "The admin tables are now populated with demo tasks and notes.",
    });
  }, []);

  return (
    <div className="ds-grid-bg flex h-dvh w-full overflow-hidden text-ink">
      <AdminSidebar
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <AdminTopbar canLoadDemo={canLoadDemo} onLoadDemo={handleLoadDemo} />

        <main className="flex-1 overflow-y-auto">
          <div className="flex w-full flex-col gap-6 p-4 sm:p-6 lg:p-8">
            <section id="overview" className="scroll-mt-4 flex flex-col gap-5">
              <div className="flex flex-col gap-2">
                <span className="ds-chip w-fit">
                  <IconShieldCheck size={13} stroke={2.4} />
                  Admin console
                </span>
                <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
                  Workspace overview
                </h2>
                <p className="max-w-2xl text-sm leading-6 text-muted">
                  Manage tasks, notes, and members from one full-screen
                  console. Track the workspace with live charts, narrow each
                  table with filters, and jump to related apps from the user
                  menu or quick links.
                </p>
              </div>

              <AdminStats taskStats={taskStats} noteStats={noteStats} />
              <AdminCharts
                taskStats={taskStats}
                noteStats={noteStats}
                notes={notes}
              />
              <WorkspaceDetails
                taskStats={taskStats}
                noteStats={noteStats}
                memberCount={members.length}
              />
            </section>

            <TaskTable tasks={tasks} onToggle={toggleTask} />
            <NoteTable notes={notes} onTogglePin={togglePin} />
            <MemberTable members={members} />
          </div>
        </main>
      </div>
    </div>
  );
}
