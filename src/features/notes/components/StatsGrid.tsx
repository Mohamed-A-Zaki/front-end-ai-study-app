import { cx } from "../../../shared/lib/cx";
import type { NoteStats } from "../types";

const statItems = [
  { key: "total", label: "Total" },
  { key: "pinned", label: "Pinned" },
  { key: "unpinned", label: "Unpinned" },
] as const;

type StatsGridProps = {
  stats: NoteStats;
};

export function StatsGrid({ stats }: StatsGridProps) {
  return (
    <section className="grid grid-cols-3 gap-3 sm:gap-4">
      {statItems.map((item, index) => {
        const isHighlighted = index === 1;

        return (
          <div
            key={item.key}
            className={cx(
              "ds-panel p-4 sm:p-5",
              isHighlighted && "bg-ink text-paper",
            )}
          >
            <p
              className={cx(
                "text-[10px] font-bold uppercase tracking-[0.18em]",
                isHighlighted ? "text-paper/60" : "text-muted",
              )}
            >
              {item.label}
            </p>
            <p className="mt-2 text-3xl font-black tabular-nums sm:text-4xl">
              {String(stats[item.key]).padStart(2, "0")}
            </p>
          </div>
        );
      })}
    </section>
  );
}
