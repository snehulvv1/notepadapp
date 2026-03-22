export default function SearchBar({ search, setSearch }) {
  return (
    <div className="mb-4">
      <input
        className="w-full p-3 rounded-full border shadow-sm focus:ring-2 focus:ring-black outline-none"
        placeholder="🔍 Search notes..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  );
}