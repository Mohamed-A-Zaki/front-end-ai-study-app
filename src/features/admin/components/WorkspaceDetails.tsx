import { Link } from "react-router";
import {
  IconArrowUpRight,
  IconChartHistogram,
  IconHome,
  IconListCheck,
  IconNotes,
  IconUsers,
} from "@tabler/icons-react";
import type { NoteStats } from "../../notes/types";
import type { TaskStats } from "../../tasks/types";

type WorkspaceDetailsProps = {
  taskStats: TaskStats;
  noteStats: NoteStats;
  memberCount: number;
};

const quickLinks = [
  {
    to: "/dashboard",
    title: "Dashboard",
    description: "Charts and analytics",
    icon: IconChartHistogram,
  },
  {
    to: "/tasks",
    title: "Tasks app",
    description: "Manage the backlog",
    icon: IconListCheck,
  },
  {
    to: "/notes",
    title: "Notes app",
    description: "Open the notebook",
    icon: IconNotes,
  },
  {
    to: "/",
    title: "Home",
    description: "Back to the playground",
    icon: IconHome,
  },
] as const;

export function WorkspaceDetails({
  taskStats,
  noteStats,
  memberCount,
}: WorkspaceDetailsProps) {
  const completionRate =
    taskStats.total === 0
      ? 0
      : Math.round((taskStats.completed / taskStats.total) * 100);
  const pinnedRate =
    noteStats.total === 0
      ? 0
      : Math.round((noteStats.pinned / noteStats.total) * 100);

  return (
    <section className="ds-panel flex flex-col gap-5 p-4 sm:p-5">
      <div>
        <h2 className="text-sm font-black uppercase tracking-[0.16em]">
          Workspace details
        </h2>
        <p className="mt-1 text-xs leading-5 text-muted">
          A compact read on completion, pinning, and team size.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <ProgressMetric
          label="Completion"
          value={completionRate}
          detail={`${taskStats.completed} of ${taskStats.total} tasks`}
        />
        <ProgressMetric
          label="Pinned notes"
          value={pinnedRate}
          detail={`${noteStats.pinned} of ${noteStats.total} notes`}
        />
        <div className="flex flex-col justify-between gap-3 rounded-brutal border-2 border-ink bg-ink p-3 text-paper">
          <div className="flex items-start justify-between gap-2">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-paper/60">
              Team size
            </p>
            <IconUsers size={16} stroke={2.2} />
          </div>
          <p className="text-2xl font-black tabular-nums">
            {String(memberCount).padStart(2, "0")}
          </p>
          <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-paper/60">
            Active workspace members
          </p>
        </div>
      </div>

      <div className="border-t-2 border-line pt-4">
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
          Related links
        </p>
        <div className="mt-3 grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
          {quickLinks.map((link) => {
            const Icon = link.icon;

            return (
              <Link
                key={link.to}
                to={link.to}
                className="ds-press group flex items-center gap-3 border-2 border-ink bg-paper px-3 py-2.5 shadow-brutal-sm hover:bg-ink hover:text-paper"
              >
                <Icon size={16} stroke={2.2} />
                <span className="min-w-0">
                  <span className="block text-[10px] font-black uppercase tracking-[0.14em]">
                    {link.title}
                  </span>
                  <span className="block text-[10px] text-muted group-hover:text-paper/70">
                    {link.description}
                  </span>
                </span>
                <IconArrowUpRight
                  size={14}
                  stroke={2.4}
                  className="ml-auto shrink-0"
                />
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ProgressMetric({
  label,
  value,
  detail,
}: {
  label: string;
  value: number;
  detail: string;
}) {
  return (
    <div className="rounded-brutal border-2 border-ink bg-surface-muted p-3">
      <div className="flex items-start justify-between gap-2">
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
          {label}
        </p>
        <span className="text-lg font-black tabular-nums">{value}%</span>
      </div>
      <div className="mt-2 h-3 border-2 border-ink bg-paper">
        <div className="h-full bg-ink" style={{ width: `${value}%` }} />
      </div>
      <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
        {detail}
      </p>
    </div>
  );
}
