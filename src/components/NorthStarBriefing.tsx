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
        <ul className="flex flex-col gap-3 md:flex-row md:flex-wrap md:gap-x-8 md:gap-y-2">
          {articles.slice(0, 5).map((article) => (
            <li key={article.slug} className="md:max-w-xs">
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
