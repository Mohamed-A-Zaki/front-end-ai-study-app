import { IconChartHistogram, IconSparkles } from "@tabler/icons-react";
import { PrimaryButton } from "../../../shared/ui/PrimaryButton";

type HeroProps = {
  canLoadDemo: boolean;
  onLoadDemo: () => void;
};

export function Hero({ canLoadDemo, onLoadDemo }: HeroProps) {
  return (
    <section className="flex flex-col gap-4">
      <span className="ds-chip w-fit">
        <IconChartHistogram size={13} stroke={2.4} />
        Analytics
      </span>
      <h1 className="font-display text-5xl font-black leading-[0.95] tracking-tight sm:text-6xl">
        See the{" "}
        <span className="relative inline-block">
          <span className="relative z-10">big picture.</span>
          <span className="absolute inset-x-0 bottom-1 z-0 h-3 -rotate-1 bg-ink/15" />
        </span>
      </h1>
      <p className="max-w-xl text-sm leading-6 text-muted sm:text-base">
        A live dashboard for your tasks and notes, powered by{" "}
        <span className="font-semibold text-ink">Mantine Charts</span> and
        Recharts. Add data in the other apps or load a sample workspace.
      </p>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <PrimaryButton
          type="button"
          onClick={onLoadDemo}
          disabled={!canLoadDemo}
          leftSection={<IconSparkles size={18} stroke={2.5} />}
          className="w-fit"
        >
          Load sample data
        </PrimaryButton>
        <span className="text-[11px] uppercase tracking-[0.16em] text-muted">
          {canLoadDemo
            ? "Populate the charts with demo tasks and notes."
            : "Charts are using your live workspace data."}
        </span>
      </div>
    </section>
  );
}
