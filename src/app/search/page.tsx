import type { Metadata } from "next";
import { searchArticles } from "@/lib/search";
import { SearchForm } from "@/components/SearchForm";
import { SearchResultRow } from "@/components/SearchResultRow";

export const metadata: Metadata = {
  title: "Search",
  description: "Search Minnesota Post for stories across education, healthcare, business, community, the outdoors, finance, and wellness.",
  alternates: { canonical: "/search" },
};

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const query = (q ?? "").trim();

  const results = query ? searchArticles(query) : [];

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <h1 className="font-headline text-3xl text-charcoal md:text-4xl">Search</h1>
      <div className="mt-6">
        <SearchForm defaultValue={query} />
      </div>

      <div className="mt-10">
        {!query ? (
          <p className="text-base text-muted-text">Enter a keyword to search Minnesota stories.</p>
        ) : results.length === 0 ? (
          <p className="text-base text-muted-text">No stories matched your search.</p>
        ) : (
          <div className="flex flex-col gap-2">
            {results.map((article, index) => (
              <SearchResultRow key={article.slug} article={article} wide={index === 0} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
