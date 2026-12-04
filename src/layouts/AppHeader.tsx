import { Link, NavLink } from "react-router";
import { cx } from "../shared/lib/cx";

const navLinkClasses =
  "ds-press border-2 border-ink px-3 py-2 text-[11px] font-black uppercase tracking-[0.14em] shadow-brutal-sm";

const navLinkIdleClasses =
  "bg-paper text-ink hover:bg-ink hover:text-paper";

const navLinkActiveClasses = "bg-ink text-paper";

export function AppHeader() {
  return (
    <header className="flex flex-col gap-4 border-b-2 border-ink pb-5 sm:flex-row sm:items-center sm:justify-between">
      <Link to="/" className="flex items-center gap-3">
        <div className="ds-icon-box h-10 w-10 bg-ink text-lg font-black text-paper">
          M
        </div>
        <div className="leading-tight">
          <p className="text-sm font-black uppercase tracking-[0.18em]">
            Mono Apps
          </p>
          <p className="text-[11px] uppercase tracking-[0.18em] text-muted">
            Mantine + Tailwind playground
          </p>
        </div>
      </Link>

      <nav className="flex flex-wrap items-center gap-2">
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            cx(
              navLinkClasses,
              isActive ? navLinkActiveClasses : navLinkIdleClasses,
            )
          }
        >
          Dashboard
        </NavLink>
        <NavLink
          to="/tasks"
          className={({ isActive }) =>
            cx(
              navLinkClasses,
              isActive ? navLinkActiveClasses : navLinkIdleClasses,
            )
          }
        >
          Tasks
        </NavLink>
        <NavLink
          to="/notes"
          className={({ isActive }) =>
            cx(
              navLinkClasses,
              isActive ? navLinkActiveClasses : navLinkIdleClasses,
            )
          }
        >
          Notes
        </NavLink>
        <NavLink
          to="/multi-step"
          className={({ isActive }) =>
            cx(
              navLinkClasses,
              isActive ? navLinkActiveClasses : navLinkIdleClasses,
            )
          }
        >
          Multi-step form
        </NavLink>
        <NavLink
          to="/admin"
          className={({ isActive }) =>
            cx(
              navLinkClasses,
              isActive ? navLinkActiveClasses : navLinkIdleClasses,
            )
          }
        >
          Admin
        </NavLink>
      </nav>
    </header>
  );
}
