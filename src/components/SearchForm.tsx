export function SearchForm({
  defaultValue = "",
  className = "",
  compact = false,
}: {
  defaultValue?: string;
  className?: string;
  compact?: boolean;
}) {
  return (
    <form
      action="/search"
      method="GET"
      role="search"
      className={`flex items-center gap-2 ${className}`}
    >
      <label htmlFor={compact ? "site-search-compact" : "site-search"} className="sr-only">
        Search Minnesota stories
      </label>
      <input
        id={compact ? "site-search-compact" : "site-search"}
        type="search"
        name="q"
        defaultValue={defaultValue}
        placeholder="Search Minnesota Post"
        className={`border-b border-ice-gray bg-transparent px-1 py-1 text-sm text-charcoal placeholder:text-stone focus:border-lake-blue outline-none ${
          compact ? "w-36 md:w-48" : "w-full"
        }`}
      />
      <button
        type="submit"
        className="text-sm font-medium text-lake-blue hover:text-deep-lake whitespace-nowrap"
      >
        Search
      </button>
    </form>
  );
}
