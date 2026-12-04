import type { ReactNode } from "react";
import { cx } from "../../../shared/lib/cx";

type ChartCardProps = {
  title: string;
  description: string;
  children: ReactNode;
  className?: string;
};

export function ChartCard({
  title,
  description,
  children,
  className,
}: ChartCardProps) {
  return (
    <section className={cx("ds-panel flex flex-col gap-4 p-4 sm:p-5", className)}>
      <div>
        <h2 className="text-sm font-black uppercase tracking-[0.16em]">
          {title}
        </h2>
        <p className="mt-1 text-xs leading-5 text-muted">{description}</p>
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  );
}
