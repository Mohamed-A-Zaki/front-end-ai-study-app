import { IconDatabasePlus, IconShieldCheck } from "@tabler/icons-react";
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
        <div className="ds-icon-box h-10 w-10 bg-ink text-[10px] font-black text-paper">
          AD
        </div>
      </div>
    </header>
  );
}
