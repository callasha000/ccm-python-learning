type ReferenceSearchProps = {
  query: string;
  onQueryChange: (value: string) => void;
};

export function ReferenceSearch({
  query,
  onQueryChange,
}: ReferenceSearchProps) {
  return (
    <label className="block">
      <span className="sr-only">Search the reference</span>
      <input
        type="text"
        aria-label="Search the reference"
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
        placeholder="Search syntax, keywords, or topics"
        className="w-full rounded-[1.25rem] border border-black/10 bg-white px-4 py-3 text-[var(--ink)] shadow-[0_12px_30px_rgba(71,61,36,0.06)]"
      />
    </label>
  );
}
