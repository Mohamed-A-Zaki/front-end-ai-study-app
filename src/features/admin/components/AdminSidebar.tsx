import { Link } from "react-router";
import {
  IconArrowLeft,
  IconLayoutDashboard,
  IconListCheck,
  IconNotes,
  IconUsers,
} from "@tabler/icons-react";
import { cx } from "../../../shared/lib/cx";

export type AdminSection = "overview" | "tasks" | "notes" | "members";

const navItems = [
  { id: "overview", label: "Overview", icon: IconLayoutDashboard },
  { id: "tasks", label: "Tasks", icon: IconListCheck },
  { id: "notes", label: "Notes", icon: IconNotes },
  { id: "members", label: "Members", icon: IconUsers },
] as const;

type AdminSidebarProps = {
  activeSection: AdminSection;
  onNavigate: (section: AdminSection) => void;
};

export function AdminSidebar({
  activeSection,
  onNavigate,
}: AdminSidebarProps) {
  return (
    <aside className="flex w-16 shrink-0 flex-col border-r-2 border-ink bg-paper md:w-64">
      <div className="flex h-16 items-center gap-3 border-b-2 border-ink px-2 md:px-5">
        <div className="ds-icon-box h-10 w-10 shrink-0 bg-ink text-sm font-black text-paper">
          A
        </div>
        <div className="hidden leading-tight md:block">
          <p className="text-sm font-black uppercase tracking-[0.18em]">Admin</p>
          <p className="text-[10px] uppercase tracking-[0.16em] text-muted">
            Workspace console
          </p>
        </div>
      </div>

      <nav className="flex flex-1 flex-col gap-1 p-2 md:p-3">
        <p className="hidden px-2 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-muted md:block">
          Manage
        </p>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = item.id === activeSection;

          return (
            <button
              key={item.id}
              type="button"
              aria-label={item.label}
              aria-pressed={isActive}
              onClick={() => onNavigate(item.id)}
              className={cx(
                "ds-press flex items-center justify-center gap-3 border-2 px-2 py-3 text-left text-[11px] font-black uppercase tracking-[0.14em] md:justify-start md:px-3",
                isActive
                  ? "border-ink bg-ink text-paper shadow-brutal-sm"
                  : "border-transparent text-muted hover:border-ink hover:bg-surface-muted hover:text-ink",
              )}
            >
              <Icon size={18} stroke={2.2} />
              <span className="hidden md:inline">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="border-t-2 border-ink p-2 md:p-3">
        <Link
          to="/"
          aria-label="Back to apps"
          className="ds-press flex items-center justify-center gap-3 border-2 border-ink bg-paper px-2 py-3 text-[11px] font-black uppercase tracking-[0.14em] shadow-brutal-sm hover:bg-ink hover:text-paper md:justify-start md:px-3"
        >
          <IconArrowLeft size={18} stroke={2.2} />
          <span className="hidden md:inline">Back to apps</span>
        </Link>
      </div>
    </aside>
  );
}
