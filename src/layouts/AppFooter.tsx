export function AppFooter() {
  return (
    <footer className="flex flex-col items-start justify-between gap-3 border-t-2 border-ink pt-5 text-[11px] uppercase tracking-[0.16em] text-muted sm:flex-row sm:items-center">
      <span>Mantine + Tailwind CSS v4 + React Router v8</span>
      <span className="flex items-center gap-1.5">
        <span className="h-2 w-2 rounded-full bg-ink" />
        Client-side demo — no backend
      </span>
    </footer>
  );
}
