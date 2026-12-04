import { IconNotes } from "@tabler/icons-react";

export function Hero() {
  return (
    <section className="flex flex-col gap-4">
      <span className="ds-chip w-fit">
        <IconNotes size={13} stroke={2.4} />
        Notebook
      </span>
      <h1 className="font-display text-5xl font-black leading-[0.95] tracking-tight sm:text-6xl">
        Keep it{" "}
        <span className="relative inline-block">
          <span className="relative z-10">noted.</span>
          <span className="absolute inset-x-0 bottom-1 z-0 h-3 -rotate-1 bg-ink/15" />
        </span>
      </h1>
      <p className="max-w-lg text-sm leading-6 text-muted sm:text-base">
        A searchable notebook built with{" "}
        <span className="font-semibold text-ink">Mantine</span> and{" "}
        <span className="font-semibold text-ink">Tailwind CSS v4</span>. Create,
        edit, search, pin, and delete notes - everything lives in memory.
      </p>
    </section>
  );
}
