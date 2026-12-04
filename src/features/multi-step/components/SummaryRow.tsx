type SummaryRowProps = {
  label: string;
  value: string;
};

export function SummaryRow({ label, value }: SummaryRowProps) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-line pb-2 last:border-0 last:pb-0">
      <dt className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
        {label}
      </dt>
      <dd className="text-right text-xs font-semibold text-ink">{value}</dd>
    </div>
  );
}
