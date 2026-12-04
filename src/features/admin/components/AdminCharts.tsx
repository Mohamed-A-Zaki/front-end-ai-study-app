import { useMemo, type ReactNode } from "react";
import { AreaChart, DonutChart } from "@mantine/charts";
import type { Note, NoteStats } from "../../notes/types";
import type { TaskStats } from "../../tasks/types";
import {
  getNoteActivity,
  getNoteStateData,
  getTaskCompletionData,
} from "../../dashboard/dashboard-data";

const chartTextColor = "#71717a";
const chartGridColor = "#e4e4e7";

type AdminChartsProps = {
  taskStats: TaskStats;
  noteStats: NoteStats;
  notes: Note[];
};

export function AdminCharts({ taskStats, noteStats, notes }: AdminChartsProps) {
  const taskCompletion = getTaskCompletionData(taskStats);
  const noteState = getNoteStateData(noteStats);
  const activity = useMemo(() => getNoteActivity(notes), [notes]);

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      <ChartPanel
        title="Task completion"
        description="Completed tasks against the active backlog."
      >
        <DonutChart
          h={210}
          data={taskCompletion}
          chartLabel={String(taskStats.total)}
          size={160}
          thickness={24}
          paddingAngle={2}
          withLegend
          withTooltip
          strokeColor="#ffffff"
          className="mx-auto"
        />
      </ChartPanel>

      <ChartPanel
        title="Note library"
        description="Pinned notes compared with the rest of the notebook."
      >
        <DonutChart
          h={210}
          data={noteState}
          chartLabel={String(noteStats.total)}
          size={160}
          thickness={24}
          paddingAngle={2}
          withLegend
          withTooltip
          strokeColor="#ffffff"
          className="mx-auto"
        />
      </ChartPanel>

      <ChartPanel
        title="Note activity"
        description="Notes updated on each of the last seven days."
      >
        <AreaChart
          h={210}
          data={activity}
          dataKey="day"
          series={[
            { name: "notes", color: "#09090b", label: "Notes updated" },
          ]}
          withGradient
          curveType="monotone"
          fillOpacity={0.18}
          textColor={chartTextColor}
          gridColor={chartGridColor}
          gridAxis="y"
          tickLine="none"
        />
      </ChartPanel>
    </div>
  );
}

function ChartPanel({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <section className="ds-panel flex flex-col gap-3 p-4 sm:p-5">
      <div>
        <h3 className="text-[11px] font-black uppercase tracking-[0.16em]">
          {title}
        </h3>
        <p className="mt-1 text-xs leading-5 text-muted">{description}</p>
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  );
}
