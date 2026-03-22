import { useState } from "react";

export default function NoteForm({ addNote, notes }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [error, setError] = useState("");
  const [color, setColor] = useState("bg-yellow-200");

  function handleSubmit(e) {
    e.preventDefault();

    if (!content.trim()) {
      setError("Content is required");
      return;
    }

    if (title.length > 100) {
      setError("Title must be under 100 characters");
      return;
    }

    const duplicate = notes.find(
      (n) => n.title === title && n.content === content
    );

    if (duplicate) {
      setError("Duplicate note not allowed");
      return;
    }

    const newNote = {
      id: Date.now(),
      title,
      content,
      color,
      pinned: false,
      archived: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    addNote(newNote);

    setTitle("");
    setContent("");
    setError("");
  }

  return (
    <form className="bg-white p-4 rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 mb-6" onSubmit={handleSubmit}>
      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full mb-2 p-2 outline-none text-lg font-semibold"
      />

      <textarea
        placeholder="Take a note..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="w-full resize-none outline-none text-gray-700"
      />

      <div className="flex justify-between items-center mt-3">
        <div className="flex gap-2">
          {["bg-yellow-200", "bg-blue-200", "bg-green-200", "bg-pink-200"].map((c) => (
            <div
              key={c}
              onClick={() => setColor(c)}
              className={`w-6 h-6 rounded-full cursor-pointer ${c} ${
                color === c ? "ring-2 ring-black scale-110" : ""
              } transition`}
            />
          ))}
        </div>

        <button className="bg-black text-white px-4 py-1 rounded-full hover:scale-105 transition">
          Add
        </button>
      </div>

      {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
    </form>
  );
}