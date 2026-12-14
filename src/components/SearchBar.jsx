export default function SearchBar({ value, onChange }) {
  return (
    <div className="relative">
      {/* @learn:start search-input */}
      <input
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="חפשו סרט... (למשל: Dune)"
        className="w-full rounded-2xl border border-white/10 bg-slate-900 px-5 py-4 text-lg placeholder:text-slate-500 focus:border-red-500 focus:outline-none"
      />
      {/* @learn:end search-input */}

      {/* @learn:start search-clear */}
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          className="absolute top-1/2 left-4 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:text-white"
          aria-label="נקה חיפוש"
        >
          ✕
        </button>
      )}
      {/* @learn:end search-clear */}
    </div>
  )
}
