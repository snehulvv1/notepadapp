import { useState } from "react";

export default function NoteCard({
  note,
  deleteNote,
  toggleArchive,
  togglePin,
  updateNote,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(note.title);
  const [editContent, setEditContent] = useState(note.content);

  function handleUpdate() {
    if (!editContent.trim()) return;

    updateNote({
      ...note,
      title: editTitle,
      content: editContent,
      updatedAt: new Date(),
    });

    setIsEditing(false);
  }

  return (
    <div className={`${note.color} p-4 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300`}>
      {isEditing ? (
        <>
          <input
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            className="w-full mb-2 p-1 border rounded"
          />
          <textarea
            value={editContent}
            onChange={(e) => setEditContent(e.target.value)}
            className="w-full p-1 border rounded"
          />
          <button
            onClick={handleUpdate}
            className="mt-2 bg-green-500 text-white px-3 py-1 rounded-full hover:scale-105 transition"
          >
            Save
          </button>
        </>
      ) : (
        <>
          <h2 className="font-semibold text-lg">{note.title}</h2>
          <p className="text-gray-700 mt-1">{note.content}</p>
        </>
      )}

      <div className="flex justify-end gap-3 mt-4 text-lg">
        <button onClick={() => togglePin(note.id)} className="hover:scale-125 transition">📌</button>
        <button onClick={() => toggleArchive(note.id)} className="hover:scale-125 transition">📦</button>
        <button onClick={() => setIsEditing(!isEditing)} className="hover:scale-125 transition">✏️</button>
        <button onClick={() => deleteNote(note.id)} className="hover:scale-125 transition">❌</button>
      </div>
    </div>
  );
}