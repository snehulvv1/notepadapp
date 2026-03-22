import NoteForm from "./components/noteForm";
import NotesGrid from "./components/notesGrid";
import SearchBar from "./components/searchBar";
import useLocalStorage from "./hooks/uselocalstorage";
import { useState, useEffect } from "react";

export default function App() {
  const [notes, setNotes] = useLocalStorage("notes", []);
  const [search, setSearch] = useState("");
  const [view, setView] = useState("notes");
  const [sortBy, setSortBy] = useState("date");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setLoading(false), 500);
  }, []);

  function addNote(note) {
    setNotes([note, ...notes]);
  }

  function deleteNote(id) {
    if (confirm("Delete note?")) {
      setNotes(notes.filter((n) => n.id !== id));
    }
  }

  function toggleArchive(id) {
    setNotes(
      notes.map((n) =>
        n.id === id ? { ...n, archived: !n.archived } : n
      )
    );
  }

  function togglePin(id) {
    setNotes(
      notes.map((n) =>
        n.id === id ? { ...n, pinned: !n.pinned } : n
      )
    );
  }

  function updateNote(updatedNote) {
    setNotes(
      notes.map((n) =>
        n.id === updatedNote.id ? updatedNote : n
      )
    );
  }

  const activeNotes = notes.filter((n) => !n.archived);
  const archivedNotes = notes.filter((n) => n.archived);

  const filteredNotes = activeNotes.filter(
    (n) =>
      n.title.toLowerCase().includes(search.toLowerCase()) ||
      n.content.toLowerCase().includes(search.toLowerCase())
  );

  const sortedNotes = [...filteredNotes].sort((a, b) => {
    if (sortBy === "date") return new Date(b.createdAt) - new Date(a.createdAt);
    if (sortBy === "title") return a.title.localeCompare(b.title);
    if (sortBy === "color") return a.color.localeCompare(b.color);
    return 0;
  });

  const pinnedNotes = sortedNotes.filter((n) => n.pinned);
  const otherNotes = sortedNotes.filter((n) => !n.pinned);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-lg font-semibold">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-5xl mx-auto">

        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold tracking-tight">📝 Notes</h1>

          <button
            onClick={() => setView(view === "notes" ? "archive" : "notes")}
            className="bg-black text-white px-5 py-2 rounded-full hover:scale-105 transition"
          >
            {view === "notes" ? "📦 Archive" : "⬅ Back"}
          </button>
        </div>

        {view === "notes" ? (
          <>
            <SearchBar search={search} setSearch={setSearch} />

            <div className="mb-4 flex justify-end">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="border p-2 rounded-full shadow-sm"
              >
                <option value="date">Sort by Date</option>
                <option value="title">Sort by Title</option>
                <option value="color">Sort by Color</option>
              </select>
            </div>

            <NoteForm addNote={addNote} notes={notes} />

            {pinnedNotes.length > 0 && (
              <>
                <h2 className="mt-6 mb-2 font-semibold text-lg">📌 Pinned</h2>
                <NotesGrid
                  notes={pinnedNotes}
                  deleteNote={deleteNote}
                  toggleArchive={toggleArchive}
                  togglePin={togglePin}
                  updateNote={updateNote}
                />
              </>
            )}

            {otherNotes.length > 0 && (
              <>
                <h2 className="mt-6 mb-2 font-semibold text-lg">Others</h2>
                <NotesGrid
                  notes={otherNotes}
                  deleteNote={deleteNote}
                  toggleArchive={toggleArchive}
                  togglePin={togglePin}
                  updateNote={updateNote}
                />
              </>
            )}

            {sortedNotes.length === 0 && (
              <p className="text-center text-gray-500 mt-6">
                No notes found
              </p>
            )}
          </>
        ) : (
          <>
            <h2 className="text-xl font-semibold mb-4">📦 Archived Notes</h2>

            {archivedNotes.length === 0 ? (
              <p className="text-gray-500">No archived notes</p>
            ) : (
              <NotesGrid
                notes={archivedNotes}
                deleteNote={deleteNote}
                toggleArchive={toggleArchive}
                togglePin={togglePin}
                updateNote={updateNote}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
}