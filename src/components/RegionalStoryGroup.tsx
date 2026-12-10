import Image from "next/image";
import Link from "next/link";
import { groupArticlesByRegion, type Region } from "@/lib/regions";
import type { ArticleMeta } from "@/types/article";

const REGION_ORDER: Region[] = ["Twin Cities", "Greater Minnesota", "Northern Minnesota"];

export function RegionalStoryGroup({ articles }: { articles: ArticleMeta[] }) {
  const groups = groupArticlesByRegion(articles);
  const hasAny = REGION_ORDER.some((region) => groups[region].length > 0);
  if (!hasAny) return null;

  const PER_COLUMN = 4;
  const shown = new Set(
    REGION_ORDER.flatMap((region) => groups[region].slice(0, PER_COLUMN).map((a) => a.slug)),
  );
  const spare = articles.filter((a) => !shown.has(a.slug));
  const columns = REGION_ORDER.map((region) => {
    const items = groups[region].slice(0, PER_COLUMN);
    while (items.length < PER_COLUMN && spare.length > 0) items.push(spare.shift()!);
    return { region, items };
  });

  return (
    <section aria-labelledby="community-regions-heading" className="mx-auto max-w-6xl px-6 py-14">
      <h2
        id="community-regions-heading"
        className="mb-8 font-headline text-2xl text-charcoal md:text-3xl"
      >
        Community Across Minnesota
      </h2>

      <div className="grid gap-10 md:grid-cols-3">
        {columns.map(({ region, items: regionArticles }) => {
          if (regionArticles.length === 0) return null;

          return (
            <div key={region}>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-pine">
                {region}
              </h3>
              {(() => {
                const [lead, ...rest] = regionArticles;
                return (
                  <>
                    <article className="mt-4">
                      <Link href={`/article/${lead.slug}`} className="block">
                        <div className="relative aspect-[3/2] w-full overflow-hidden">
                          <Image
                            src={lead.coverImage}
                            style={{ objectPosition: lead.coverPosition }}
                            alt={lead.title}
                            fill
                            sizes="(min-width: 1024px) 368px, (min-width: 768px) 33vw, 100vw"
                            className="object-cover"
                          />
                        </div>
                      </Link>
                      <h4 className="mt-3 font-headline text-lg leading-snug text-charcoal">
                        <Link href={`/article/${lead.slug}`} className="hover:text-deep-lake">
                          {lead.title}
                        </Link>
                      </h4>
                    </article>
                    <ul className="mt-4 flex flex-col gap-3">
                      {rest.map((article) => (
                        <li key={article.slug} className="border-t border-ice-gray pt-3">
                          <Link
                            href={`/article/${article.slug}`}
                            className="font-headline text-base leading-snug text-charcoal hover:text-deep-lake"
                          >
                            {article.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </>
                );
              })()}
            </div>
          );
        })}
      </div>
    </section>
  );
}
