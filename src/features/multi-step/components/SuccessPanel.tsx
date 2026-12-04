import { IconCircleCheck } from "@tabler/icons-react";
import { Link } from "react-router";
import { cx } from "../../../shared/lib/cx";
import { primaryButtonClasses } from "../../../shared/ui/classes";
import { GhostButton } from "../../../shared/ui/GhostButton";
import type { FormValues } from "../types";
import { SummaryRow } from "./SummaryRow";

type SuccessPanelProps = {
  values: FormValues;
  onReset: () => void;
};

export function SuccessPanel({ values, onReset }: SuccessPanelProps) {
  return (
    <section className="ds-panel flex flex-col items-center px-6 py-10 text-center sm:px-10">
      <div className="ds-icon-box h-14 w-14 bg-ink text-paper shadow-brutal">
        <IconCircleCheck size={28} stroke={2.2} />
      </div>
      <h2 className="mt-5 text-2xl font-black tracking-tight">
        Application sent
      </h2>
      <p className="mt-2 max-w-md text-sm leading-6 text-muted">
        Thanks, {values.fullName}. Your {values.plan} workspace for{" "}
        {values.company} is ready to be set up. This is a client-side demo, so
        nothing was actually submitted.
      </p>
      <dl className="mt-6 grid w-full max-w-md gap-3 rounded-brutal border-2 border-ink bg-surface-muted p-4">
        <SummaryRow label="Email" value={values.email} />
        <SummaryRow label="Role" value={values.role ?? "—"} />
        <SummaryRow label="Team size" value={String(values.teamSize)} />
        <SummaryRow label="Plan" value={values.plan.toUpperCase()} />
      </dl>
      <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row">
        <GhostButton type="button" onClick={onReset}>
          Start over
        </GhostButton>
        <Link
          to="/tasks"
          className={cx(
            primaryButtonClasses,
            "inline-flex items-center justify-center",
          )}
        >
          Go to tasks
        </Link>
      </div>
    </section>
  );
}
