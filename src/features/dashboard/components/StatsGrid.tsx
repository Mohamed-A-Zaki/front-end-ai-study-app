import {
  IconCircleCheck,
  IconListCheck,
  IconNotes,
  IconPinFilled,
} from "@tabler/icons-react";
import { cx } from "../../../shared/lib/cx";
import { getCompletionRate, type DashboardStats } from "../dashboard-data";

type StatsGridProps = {
  stats: DashboardStats;
};

export function StatsGrid({ stats }: StatsGridProps) {
  const items = [
    {
      key: "tasks",
      label: "Tasks",
      value: stats.task.total,
      hint: `${stats.task.active} active`,
      icon: IconListCheck,
    },
    {
      key: "completed",
      label: "Completed",
      value: stats.task.completed,
      hint: `${getCompletionRate(stats.task)}% completion`,
      icon: IconCircleCheck,
      highlight: true,
    },
    {
      key: "notes",
      label: "Notes",
      value: stats.note.total,
      hint: `${stats.note.unpinned} unpinned`,
      icon: IconNotes,
    },
    {
      key: "pinned",
      label: "Pinned",
      value: stats.note.pinned,
      hint: "Important notes",
      icon: IconPinFilled,
    },
  ] as const;

  return (
    <section className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
      {items.map((item) => {
        const Icon = item.icon;
        const isHighlighted = "highlight" in item && item.highlight;

        return (
          <div
            key={item.key}
            className={cx(
              "ds-panel flex flex-col gap-3 p-4 sm:p-5",
              isHighlighted && "bg-ink text-paper",
            )}
          >
            <div className="flex items-start justify-between gap-2">
              <p
                className={cx(
                  "text-[10px] font-bold uppercase tracking-[0.18em]",
                  isHighlighted ? "text-paper/60" : "text-muted",
                )}
              >
                {item.label}
              </p>
              <div
                className={cx(
                  "ds-icon-box h-8 w-8 shrink-0",
                  isHighlighted && "border-paper bg-paper text-ink",
                )}
              >
                <Icon size={16} stroke={2.2} />
              </div>
            </div>
            <p className="text-3xl font-black tabular-nums sm:text-4xl">
              {String(item.value).padStart(2, "0")}
            </p>
            <p
              className={cx(
                "text-[10px] font-bold uppercase tracking-[0.16em]",
                isHighlighted ? "text-paper/60" : "text-muted",
              )}
            >
              {item.hint}
            </p>
          </div>
        );
      })}
    </section>
  );
}
