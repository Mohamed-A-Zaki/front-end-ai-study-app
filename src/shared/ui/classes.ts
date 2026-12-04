export const fieldLabelClasses =
  "text-xs font-black uppercase tracking-[0.18em]";

export const inputClasses =
  "h-12 border-2 border-ink bg-paper text-sm font-medium text-ink placeholder:text-muted focus:border-ink focus:outline-none";

export const fieldClassNames = {
  input: inputClasses,
  label: fieldLabelClasses,
};

export const textareaClasses =
  "min-h-32 border-2 border-ink bg-paper px-4 py-3 text-sm font-medium text-ink placeholder:text-muted focus:border-ink focus:outline-none";

export const textAreaClassNames = {
  input: textareaClasses,
  label: fieldLabelClasses,
};

export const primaryButtonClasses =
  "ds-press h-12 border-2 border-ink bg-ink px-5 text-xs font-black uppercase tracking-[0.12em] text-paper shadow-brutal hover:bg-ink disabled:opacity-40";

export const ghostButtonClasses =
  "ds-press h-12 border-2 border-ink bg-paper px-5 text-xs font-black uppercase tracking-[0.12em] text-ink shadow-brutal-sm hover:bg-ink hover:text-paper disabled:opacity-40";

export const dangerButtonClasses =
  "ds-press h-12 border-2 border-ink bg-danger px-5 text-xs font-black uppercase tracking-[0.12em] text-paper shadow-brutal hover:bg-danger-hover disabled:opacity-40";

export const iconActionClasses =
  "ds-press border-2 border-ink bg-paper text-ink shadow-brutal-sm hover:bg-ink hover:text-paper";

export const dangerIconActionClasses =
  "ds-press border-2 border-ink bg-paper text-danger shadow-brutal-sm hover:border-danger hover:bg-danger hover:text-paper";

export const modalClassNames = {
  content: "rounded-brutal border-2 border-ink bg-paper shadow-brutal-lg",
  header: "border-b-2 border-ink bg-surface-muted px-5 py-4",
  title: "text-sm font-black uppercase tracking-[0.16em]",
  body: "p-5",
  close:
    "border-2 border-ink bg-paper text-ink shadow-brutal-sm hover:bg-ink hover:text-paper",
};

export const modalOverlayProps = {
  backgroundOpacity: 0.55,
  blur: 2,
};
