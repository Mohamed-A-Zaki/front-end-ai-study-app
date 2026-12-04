import { Link } from "react-router";
import {
  IconArrowRight,
  IconChartHistogram,
  IconForms,
  IconListCheck,
  IconNotes,
  IconSparkles,
} from "@tabler/icons-react";

const apps = [
  {
    to: "/dashboard",
    title: "Dashboard",
    description:
      "A live analytics view of tasks and notes with Mantine Charts.",
    meta: "Charts",
    icon: IconChartHistogram,
  },
  {
    to: "/tasks",
    title: "Tasks",
    description:
      "A tiny in-memory todo list with add, toggle, edit, and delete flows.",
    meta: "CRUD demo",
    icon: IconListCheck,
  },
  {
    to: "/notes",
    title: "Notes",
    description:
      "A searchable notebook with create, edit, pin, and delete flows.",
    meta: "CRUD + search",
    icon: IconNotes,
  },
  {
    to: "/multi-step",
    title: "Multi-step form",
    description:
      "A four-step onboarding flow with per-step validation powered by @mantine/form.",
    meta: "Form demo",
    icon: IconForms,
  },
] as const;

const systemTags = [
  "Monochrome",
  "Neo-brutal",
  "Mantine 9",
  "Mantine Charts",
  "Tailwind v4",
];

export function HomePage() {
  return (
    <>
      <section className="flex flex-col gap-4">
        <span className="ds-chip w-fit">
          <IconSparkles size={13} stroke={2.4} />
          Playground
        </span>
        <h1 className="font-display text-5xl font-black leading-[0.95] tracking-tight sm:text-6xl">
          Four apps.{" "}
          <span className="relative inline-block">
            <span className="relative z-10">One system.</span>
            <span className="absolute inset-x-0 bottom-1 z-0 h-3 -rotate-1 bg-ink/15" />
          </span>
        </h1>
        <p className="max-w-xl text-sm leading-6 text-muted sm:text-base">
          A monochrome neo-brutalist design system built with{" "}
          <span className="font-semibold text-ink">Mantine</span>,{" "}
          <span className="font-semibold text-ink">Tailwind CSS v4</span>, and{" "}
          <span className="font-semibold text-ink">React Router v8</span>. Pick
          an app to explore.
        </p>
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        {apps.map((app) => {
          const Icon = app.icon;

          return (
            <Link
              key={app.to}
              to={app.to}
              className="ds-panel ds-press flex flex-col gap-5 p-6"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="ds-icon-box h-12 w-12">
                  <Icon size={22} stroke={2.2} />
                </div>
                <span className="ds-chip">{app.meta}</span>
              </div>
              <div>
                <h2 className="text-xl font-black tracking-tight">
                  {app.title}
                </h2>
                <p className="mt-2 text-sm leading-6 text-muted">
                  {app.description}
                </p>
              </div>
              <span className="mt-auto inline-flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.16em]">
                Open app
                <IconArrowRight size={16} stroke={2.4} />
              </span>
            </Link>
          );
        })}
      </section>

      <section className="ds-panel flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs font-black uppercase tracking-[0.16em]">
          Design system
        </p>
        <div className="flex flex-wrap gap-2">
          {systemTags.map((tag) => (
            <span key={tag} className="ds-chip">
              {tag}
            </span>
          ))}
        </div>
      </section>
    </>
  );
}
