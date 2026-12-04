import { Link } from "react-router";
import { Menu } from "@mantine/core";
import {
  IconArrowLeft,
  IconChartHistogram,
  IconChevronDown,
  IconDatabasePlus,
  IconListCheck,
  IconNotes,
  IconShieldCheck,
} from "@tabler/icons-react";
import { PrimaryButton } from "../../../shared/ui/PrimaryButton";

type AdminTopbarProps = {
  canLoadDemo: boolean;
  onLoadDemo: () => void;
};

export function AdminTopbar({ canLoadDemo, onLoadDemo }: AdminTopbarProps) {
  return (
    <header className="flex shrink-0 flex-col gap-3 border-b-2 border-ink bg-paper px-4 py-4 sm:flex-row sm:items-center sm:justify-between md:px-6">
      <div>
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted">
          Admin / Workspace
        </p>
        <h1 className="text-lg font-black uppercase tracking-[0.12em]">
          Workspace console
        </h1>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="ds-chip hidden sm:inline-flex">
          <IconShieldCheck size={13} stroke={2.4} />
          Live data
        </span>
        <PrimaryButton
          type="button"
          onClick={onLoadDemo}
          disabled={!canLoadDemo}
          leftSection={<IconDatabasePlus size={18} stroke={2.4} />}
        >
          Load sample data
        </PrimaryButton>
        <Menu position="bottom-end" width={230} withinPortal>
          <Menu.Target>
            <button
              type="button"
              aria-label="Open user menu"
              className="ds-press flex items-center gap-2 border-2 border-ink bg-paper px-2 py-1.5 shadow-brutal-sm hover:bg-surface-muted"
            >
              <div className="ds-icon-box h-8 w-8 bg-ink text-[10px] font-black text-paper">
                AD
              </div>
              <div className="hidden text-left leading-tight lg:block">
                <p className="text-[10px] font-black uppercase tracking-[0.14em]">
                  Admin User
                </p>
                <p className="text-[10px] text-muted">admin@mono.app</p>
              </div>
              <IconChevronDown
                size={14}
                stroke={2.4}
                className="hidden lg:block"
              />
            </button>
          </Menu.Target>
          <Menu.Dropdown className="rounded-brutal border-2 border-ink bg-paper shadow-brutal">
            <Menu.Label className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
              Signed in as admin@mono.app
            </Menu.Label>
            <Menu.Item
              component={Link}
              to="/dashboard"
              leftSection={<IconChartHistogram size={16} stroke={2.2} />}
              className="text-xs font-bold"
            >
              Dashboard
            </Menu.Item>
            <Menu.Item
              component={Link}
              to="/tasks"
              leftSection={<IconListCheck size={16} stroke={2.2} />}
              className="text-xs font-bold"
            >
              Tasks app
            </Menu.Item>
            <Menu.Item
              component={Link}
              to="/notes"
              leftSection={<IconNotes size={16} stroke={2.2} />}
              className="text-xs font-bold"
            >
              Notes app
            </Menu.Item>
            <Menu.Divider />
            <Menu.Item
              component={Link}
              to="/"
              leftSection={<IconArrowLeft size={16} stroke={2.2} />}
              className="text-xs font-bold"
            >
              Back to apps
            </Menu.Item>
          </Menu.Dropdown>
        </Menu>
      </div>
    </header>
  );
}
