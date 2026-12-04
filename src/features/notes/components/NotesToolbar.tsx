import { CloseButton } from "@mantine/core";
import { IconPlus, IconSearch } from "@tabler/icons-react";
import { PrimaryButton } from "../../../shared/ui/PrimaryButton";
import { TextField } from "../../../shared/ui/TextField";

type NotesToolbarProps = {
  query: string;
  resultCount: number;
  totalCount: number;
  onQueryChange: (query: string) => void;
  onClearQuery: () => void;
  onCreate: () => void;
};

export function NotesToolbar({
  query,
  resultCount,
  totalCount,
  onQueryChange,
  onClearQuery,
  onCreate,
}: NotesToolbarProps) {
  return (
    <section className="ds-panel flex flex-col gap-4 p-4 sm:p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
        <TextField
          id="note-search"
          label="Search notes"
          placeholder="Search by title or content..."
          value={query}
          onChange={(event) => onQueryChange(event.currentTarget.value)}
          leftSection={<IconSearch size={18} stroke={2.2} />}
          rightSection={
            query ? (
              <CloseButton aria-label="Clear search" onClick={onClearQuery} />
            ) : null
          }
          className="flex-1"
        />
        <PrimaryButton
          type="button"
          onClick={onCreate}
          leftSection={<IconPlus size={18} stroke={2.5} />}
          className="shrink-0"
        >
          New note
        </PrimaryButton>
      </div>

      <div className="flex items-center justify-between gap-3 border-t-2 border-line pt-3 text-[11px] font-bold uppercase tracking-[0.16em] text-muted">
        <span>
          Showing {resultCount} of {totalCount}
        </span>
        <span>{query.trim() ? "Filtered" : "All notes"}</span>
      </div>
    </section>
  );
}
