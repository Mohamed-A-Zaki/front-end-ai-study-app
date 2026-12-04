import { IconSparkles } from "@tabler/icons-react";

export function Hero() {
  return (
    <section className="flex flex-col gap-4">
      <span className="ds-chip w-fit">
        <IconSparkles size={13} stroke={2.4} />
        Today
      </span>
      <h1 className="font-display text-5xl font-black leading-[0.95] tracking-tight sm:text-6xl">
        Get things{" "}
        <span className="relative inline-block">
          <span className="relative z-10">done.</span>
          <span className="absolute inset-x-0 bottom-1 z-0 h-3 -rotate-1 bg-ink/15" />
        </span>
      </h1>
      <p className="max-w-lg text-sm leading-6 text-muted sm:text-base">
        A tiny todo list built with{" "}
        <span className="font-semibold text-ink">Mantine</span> components and{" "}
        <span className="font-semibold text-ink">Tailwind CSS v4</span>. Add a
        task, edit it, check it off, or delete it — everything lives in memory.
      </p>
    </section>
  );
}
