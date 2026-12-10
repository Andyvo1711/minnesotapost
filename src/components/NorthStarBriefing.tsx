import Link from "next/link";
import type { ArticleMeta } from "@/types/article";

export function NorthStarBriefing({ articles }: { articles: ArticleMeta[] }) {
  if (articles.length === 0) return null;

  return (
    <section aria-label="North Star Briefing" className="border-y border-ice-gray bg-winter-paper">
      <div className="mx-auto max-w-6xl px-6 py-6">
        <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-pine">
          North Star Briefing
        </h2>
        <ul className="grid gap-x-8 gap-y-3 md:grid-cols-2 lg:grid-cols-3">
          {articles.slice(0, 6).map((article) => (
            <li key={article.slug}>
              <Link
                href={`/article/${article.slug}`}
                className="text-sm font-medium text-charcoal hover:text-lake-blue"
              >
                {article.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
