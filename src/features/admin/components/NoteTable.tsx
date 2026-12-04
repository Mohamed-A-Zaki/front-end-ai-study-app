import { useMemo, useState } from "react";
import { Link } from "react-router";
import { IconArrowUpRight, IconNotes } from "@tabler/icons-react";
import { cx } from "../../../shared/lib/cx";
import type { Note } from "../../notes/types";
import {
  filterNotes,
  formatUpdatedAt,
  notePinOptions,
  noteSortOptions,
  type NotePinFilter,
  type NoteSort,
} from "../admin-data";
import { AdminTableToolbar } from "./AdminTableToolbar";

type NoteTableProps = {
  notes: Note[];
  onTogglePin: (id: string) => void;
};

export function NoteTable({ notes, onTogglePin }: NoteTableProps) {
  const [query, setQuery] = useState("");
  const [pinned, setPinned] = useState<NotePinFilter>("all");
  const [sort, setSort] = useState<NoteSort>("updated-desc");

  const filteredNotes = useMemo(
    () => filterNotes(notes, { query, pinned, sort }),
    [notes, query, pinned, sort],
  );

  const isFiltered =
    query.trim() !== "" || pinned !== "all" || sort !== "updated-desc";

  const resetFilters = () => {
    setQuery("");
    setPinned("all");
    setSort("updated-desc");
  };

  return (
    <section id="notes" className="ds-panel scroll-mt-4 overflow-hidden">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-ink bg-surface-muted px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2">
          <IconNotes size={18} stroke={2.2} />
          <h2 className="text-sm font-black uppercase tracking-[0.16em]">
            Notes
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <Link
            to="/notes"
            className="hidden items-center gap-1 text-[10px] font-black uppercase tracking-[0.14em] underline underline-offset-2 sm:inline-flex"
          >
            Open Notes app
            <IconArrowUpRight size={13} stroke={2.4} />
          </Link>
          <span className="ds-chip">
            {filteredNotes.length} of {notes.length}
          </span>
        </div>
      </header>

      <div className="flex flex-col gap-4 p-4 sm:p-5">
        <AdminTableToolbar
          searchLabel="Search notes"
          searchPlaceholder="Filter by title or body..."
          query={query}
          onQueryChange={setQuery}
          filterLabel="State"
          filterValue={pinned}
          filterOptions={notePinOptions}
          onFilterChange={(value) => setPinned(value as NotePinFilter)}
          sortValue={sort}
          sortOptions={noteSortOptions}
          onSortChange={(value) => setSort(value as NoteSort)}
          resultCount={filteredNotes.length}
          totalCount={notes.length}
          isFiltered={isFiltered}
          onClear={resetFilters}
        />

        {filteredNotes.length === 0 ? (
          <EmptyState hasNotes={notes.length > 0} />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b-2 border-ink text-[10px] font-black uppercase tracking-[0.16em] text-muted">
                  <th className="px-3 py-3">Note</th>
                  <th className="px-3 py-3">State</th>
                  <th className="px-3 py-3">Updated</th>
                  <th className="px-3 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y-2 divide-line">
                {filteredNotes.map((note) => (
                  <tr key={note.id} className="align-middle hover:bg-surface-muted">
                    <td className="max-w-md px-3 py-3">
                      <p className="text-sm font-bold">{note.title}</p>
                      <p className="mt-1 line-clamp-1 text-xs text-muted">
                        {note.body}
                      </p>
                    </td>
                    <td className="px-3 py-3">
                      <span
                        className={cx(
                          "ds-chip",
                          note.pinned && "bg-ink text-paper",
                        )}
                      >
                        {note.pinned ? "Pinned" : "Unpinned"}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 text-xs font-medium text-muted">
                      {formatUpdatedAt(note.updatedAt)}
                    </td>
                    <td className="px-3 py-3 text-right">
                      <button
                        type="button"
                        onClick={() => onTogglePin(note.id)}
                        aria-label={`${note.pinned ? "Unpin" : "Pin"} "${note.title}"`}
                        className="ds-press border-2 border-ink bg-paper px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.12em] shadow-brutal-sm hover:bg-ink hover:text-paper"
                      >
                        {note.pinned ? "Unpin" : "Pin"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}

function EmptyState({ hasNotes }: { hasNotes: boolean }) {
  return (
    <div className="rounded-brutal border-2 border-dashed border-ink/30 px-6 py-12 text-center">
      <div className="ds-icon-box mx-auto mb-4 h-12 w-12">
        <IconNotes size={22} stroke={2.2} />
      </div>
      <p className="text-sm font-bold">
        {hasNotes ? "No notes match these filters." : "No notes yet."}
      </p>
      <p className="mt-1 text-xs text-muted">
        {hasNotes ? (
          "Adjust the search or reset the filters to see more notes."
        ) : (
          <>
            Add notes in the{" "}
            <Link to="/notes" className="font-bold underline underline-offset-2">
              Notes app
            </Link>{" "}
            or load sample data above.
          </>
        )}
      </p>
    </div>
  );
}
