import {
  IconNotes,
  IconPin,
  IconSearchOff,
  type Icon,
} from "@tabler/icons-react";
import type { Note } from "../types";
import { NoteCard } from "./NoteCard";

type NoteListProps = {
  notes: Note[];
  isSearching: boolean;
  onTogglePin: (id: string) => void;
  onEdit: (note: Note) => void;
  onDelete: (note: Note) => void;
};

export function NoteList({
  notes,
  isSearching,
  onTogglePin,
  onEdit,
  onDelete,
}: NoteListProps) {
  const pinned = notes.filter((note) => note.pinned);
  const others = notes.filter((note) => !note.pinned);

  return (
    <section className="ds-panel overflow-hidden">
      <div className="flex items-center justify-between gap-3 border-b-2 border-ink bg-surface-muted px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2">
          <IconNotes size={18} stroke={2.2} />
          <h2 className="text-sm font-black uppercase tracking-[0.16em]">
            Notes
          </h2>
        </div>
        <span className="ds-chip">
          {notes.length} {notes.length === 1 ? "note" : "notes"}
        </span>
      </div>

      {notes.length === 0 ? (
        <EmptyState isSearching={isSearching} />
      ) : (
        <div className="flex flex-col gap-6 p-4 sm:p-5">
          {pinned.length > 0 ? (
            <NoteGroup
              label="Pinned"
              icon={IconPin}
              notes={pinned}
              onTogglePin={onTogglePin}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ) : null}
          {others.length > 0 ? (
            <NoteGroup
              label={pinned.length > 0 ? "Others" : "All notes"}
              icon={IconNotes}
              notes={others}
              onTogglePin={onTogglePin}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ) : null}
        </div>
      )}
    </section>
  );
}

type NoteGroupProps = {
  label: string;
  icon: Icon;
  notes: Note[];
  onTogglePin: (id: string) => void;
  onEdit: (note: Note) => void;
  onDelete: (note: Note) => void;
};

function NoteGroup({
  label,
  icon: GroupIcon,
  notes,
  onTogglePin,
  onEdit,
  onDelete,
}: NoteGroupProps) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <GroupIcon size={15} stroke={2.4} />
        <h3 className="text-[11px] font-black uppercase tracking-[0.16em]">
          {label}
        </h3>
        <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
          {notes.length}
        </span>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {notes.map((note) => (
          <NoteCard
            key={note.id}
            note={note}
            onTogglePin={onTogglePin}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
    </div>
  );
}

function EmptyState({ isSearching }: { isSearching: boolean }) {
  return (
    <div className="m-4 rounded-brutal border-2 border-dashed border-ink/30 px-6 py-14 text-center sm:m-5">
      <div className="ds-icon-box mx-auto mb-4 h-12 w-12">
        {isSearching ? (
          <IconSearchOff size={22} stroke={2.2} />
        ) : (
          <IconNotes size={22} stroke={2.2} />
        )}
      </div>
      <p className="text-sm font-bold">
        {isSearching ? "No matches found." : "No notes yet."}
      </p>
      <p className="mt-1 text-xs text-muted">
        {isSearching
          ? "Try a different search term."
          : "Create your first note to get started."}
      </p>
    </div>
  );
}
