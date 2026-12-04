import { useMemo } from "react";
import { AreaChart, BarChart, DonutChart } from "@mantine/charts";
import {
  getNoteActivity,
  getNoteStateData,
  getTaskCompletionData,
  getWorkspaceTotals,
  type DashboardStats,
} from "../dashboard-data";
import type { Note } from "../../notes/types";
import { ChartCard } from "./ChartCard";

const chartTextColor = "#71717a";
const chartGridColor = "#e4e4e7";

type WorkspaceChartsProps = {
  stats: DashboardStats;
  notes: Note[];
};

export function WorkspaceCharts({ stats, notes }: WorkspaceChartsProps) {
  const taskCompletion = getTaskCompletionData(stats.task);
  const noteState = getNoteStateData(stats.note);
  const totals = getWorkspaceTotals(stats);
  const activity = useMemo(() => getNoteActivity(notes), [notes]);

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <ChartCard
        title="Task completion"
        description="Completed tasks compared with what is still active."
      >
        <DonutChart
          h={220}
          data={taskCompletion}
          chartLabel={String(stats.task.total)}
          size={180}
          thickness={26}
          paddingAngle={2}
          withLegend
          withTooltip
          strokeColor="#ffffff"
          className="mx-auto"
        />
      </ChartCard>

      <ChartCard
        title="Note library"
        description="Pinned notes compared with the rest of your notebook."
      >
        <DonutChart
          h={220}
          data={noteState}
          chartLabel={String(stats.note.total)}
          size={180}
          thickness={26}
          paddingAngle={2}
          withLegend
          withTooltip
          strokeColor="#ffffff"
          className="mx-auto"
        />
      </ChartCard>

      <ChartCard
        title="Workspace totals"
        description="A quick count of tasks, completed work, notes, and pinned notes."
      >
        <BarChart
          h={260}
          data={totals}
          dataKey="label"
          series={[{ name: "value", color: "#09090b", label: "Count" }]}
          withBarValueLabel
          textColor={chartTextColor}
          gridColor={chartGridColor}
          gridAxis="y"
          tickLine="none"
          barProps={{ radius: 3 }}
        />
      </ChartCard>

      <ChartCard
        title="Note activity"
        description="Notes updated on each of the last seven days."
      >
        <AreaChart
          h={260}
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
      </ChartCard>
    </div>
  );
}
