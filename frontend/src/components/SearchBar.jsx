export default function SearchBar({ value, onChange, onSubmit }) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit?.();
      }}
      className="flex items-center gap-2"
    >
      <div className="relative flex-1">
        <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
          🔍
        </span>
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search movies & series…"
          className="w-full rounded-lg border border-input bg-card py-3 pl-10 pr-3 text-sm outline-none transition-colors focus:border-brand"
        />
      </div>
      <button
        type="submit"
        className="rounded-lg bg-brand px-4 py-3 text-xs font-bold uppercase tracking-wider text-primary-foreground transition-colors hover:bg-brand-hover"
      >
        Search
      </button>
    </form>
  );
}
