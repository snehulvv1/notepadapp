import NoteCard from "./notecard";

export default function NotesGrid({
  notes,
  deleteNote,
  toggleArchive,
  togglePin,
  updateNote,
}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
      {notes.map((note) => (
        <NoteCard
          key={note.id}
          note={note}
          deleteNote={deleteNote}
          toggleArchive={toggleArchive}
          togglePin={togglePin}
          updateNote={updateNote}
        />
      ))}
    </div>
  );
}