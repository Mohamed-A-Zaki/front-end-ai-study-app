import type { FormApi } from "../types";
import { SummaryRow } from "./SummaryRow";

type ReviewStepProps = {
  form: FormApi;
};

export function ReviewStep({ form }: ReviewStepProps) {
  return (
    <div className="mt-5 flex flex-col gap-4">
      <dl className="grid gap-3 rounded-brutal border-2 border-ink bg-surface-muted p-4 sm:grid-cols-2">
        <SummaryRow label="Full name" value={form.values.fullName} />
        <SummaryRow label="Email" value={form.values.email} />
        <SummaryRow label="Company" value={form.values.company} />
        <SummaryRow label="Role" value={form.values.role ?? "—"} />
        <SummaryRow
          label="Team size"
          value={String(form.values.teamSize)}
        />
        <SummaryRow label="Plan" value={form.values.plan.toUpperCase()} />
      </dl>
      <div className="rounded-brutal border-2 border-ink bg-paper p-4 text-xs leading-6 text-muted">
        <p>
          Newsletter:{" "}
          <span className="font-semibold text-ink">
            {form.values.newsletter ? "Subscribed" : "Not subscribed"}
          </span>
        </p>
        <p>
          Terms:{" "}
          <span className="font-semibold text-ink">
            {form.values.terms ? "Accepted" : "Not accepted"}
          </span>
        </p>
      </div>
    </div>
  );
}
