import { useMemo, useState } from "react";
import { DeleteNoteModal } from "./components/DeleteNoteModal";
import { Hero } from "./components/Hero";
import { NoteEditorModal } from "./components/NoteEditorModal";
import { NoteList } from "./components/NoteList";
import { NotesToolbar } from "./components/NotesToolbar";
import { StatsGrid } from "./components/StatsGrid";
import { searchNotes } from "./notes";
import { useNoteDialogs } from "./useNoteDialogs";
import { useNotes } from "./useNotes";

export function NotesPage() {
  const { notes, stats, addNote, updateNote, removeNote, togglePin } =
    useNotes();
  const { editorDialog, deleteDialog } = useNoteDialogs({
    onCreate: addNote,
    onUpdate: updateNote,
    onRemove: removeNote,
  });
  const [query, setQuery] = useState("");

  const visibleNotes = useMemo(
    () => searchNotes(notes, query),
    [notes, query],
  );

  return (
    <>
      <Hero />
      <StatsGrid stats={stats} />
      <NotesToolbar
        query={query}
        resultCount={visibleNotes.length}
        totalCount={notes.length}
        onQueryChange={setQuery}
        onClearQuery={() => setQuery("")}
        onCreate={editorDialog.openCreate}
      />
      <NoteList
        notes={visibleNotes}
        isSearching={query.trim().length > 0}
        onTogglePin={togglePin}
        onEdit={editorDialog.openEdit}
        onDelete={deleteDialog.open}
      />
      <NoteEditorModal dialog={editorDialog} />
      <DeleteNoteModal dialog={deleteDialog} />
    </>
  );
}
