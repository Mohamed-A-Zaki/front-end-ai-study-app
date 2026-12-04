import {
  IconPencil,
  IconPin,
  IconPinFilled,
  IconTrash,
} from "@tabler/icons-react";
import { cx } from "../../../shared/lib/cx";
import { IconAction } from "../../../shared/ui/IconAction";
import type { Note } from "../types";

const dateFormatter = new Intl.DateTimeFormat(undefined, {
  month: "short",
  day: "numeric",
});

type NoteCardProps = {
  note: Note;
  onTogglePin: (id: string) => void;
  onEdit: (note: Note) => void;
  onDelete: (note: Note) => void;
};

export function NoteCard({
  note,
  onTogglePin,
  onEdit,
  onDelete,
}: NoteCardProps) {
  return (
    <article
      className={cx(
        "ds-panel flex h-full flex-col gap-4 p-4 sm:p-5",
        note.pinned && "bg-surface-muted",
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <span className="min-h-6">
          {note.pinned ? (
            <span className="ds-chip">
              <IconPinFilled size={12} stroke={2.4} />
              Pinned
            </span>
          ) : null}
        </span>
        <div className="flex items-center gap-1.5">
          <IconAction
            label={note.pinned ? "Unpin note" : "Pin note"}
            ariaLabel={`${note.pinned ? "Unpin" : "Pin"} "${note.title}"`}
            onClick={() => onTogglePin(note.id)}
          >
            {note.pinned ? (
              <IconPinFilled size={16} stroke={2.2} />
            ) : (
              <IconPin size={16} stroke={2.2} />
            )}
          </IconAction>
          <IconAction
            label="Edit note"
            ariaLabel={`Edit "${note.title}"`}
            onClick={() => onEdit(note)}
          >
            <IconPencil size={16} stroke={2.2} />
          </IconAction>
          <IconAction
            label="Delete note"
            ariaLabel={`Delete "${note.title}"`}
            tone="danger"
            onClick={() => onDelete(note)}
          >
            <IconTrash size={16} stroke={2.2} />
          </IconAction>
        </div>
      </div>

      <div className="min-w-0">
        <h4 className="break-words text-base font-black leading-tight tracking-tight">
          {note.title}
        </h4>
        {note.body ? (
          <p className="mt-2 line-clamp-4 whitespace-pre-line break-words text-sm leading-6 text-muted">
            {note.body}
          </p>
        ) : (
          <p className="mt-2 text-xs italic text-muted">
            This note has no content yet.
          </p>
        )}
      </div>

      <p className="mt-auto border-t-2 border-line pt-3 text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
        Updated {dateFormatter.format(note.updatedAt)}
      </p>
    </article>
  );
}
