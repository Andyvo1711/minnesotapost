import Image from "next/image";
import Link from "next/link";
import { CategoryLabel } from "@/components/CategoryLabel";
import type { ArticleMeta } from "@/types/article";

export function OutdoorsFeature({ articles }: { articles: ArticleMeta[] }) {
  const [lead, ...rest] = articles;
  if (!lead) return null;
  const supporting = rest.slice(0, 2);

  return (
    <section aria-labelledby="outdoors-feature-heading" className="bg-winter-paper">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="relative aspect-[16/9] md:aspect-[21/9] w-full overflow-hidden">
          <Image
            src={lead.coverImage}
            style={{ objectPosition: lead.coverPosition }}
            alt={lead.title}
            fill
            sizes="(min-width: 1200px) 1152px, 100vw"
            className="object-cover"
          />
        </div>

        <div className="mt-8 max-w-2xl">
          <CategoryLabel category={lead.category} />
          <h2
            id="outdoors-feature-heading"
            className="mt-3 font-headline text-3xl leading-tight text-charcoal md:text-4xl"
          >
            <Link href={`/article/${lead.slug}`} className="hover:text-deep-lake">
              {lead.title}
            </Link>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-text">{lead.excerpt}</p>
        </div>

        {supporting.length > 0 ? (
          <div className="mt-10 grid gap-8 border-t border-ice-gray pt-8 md:grid-cols-2">
            {supporting.map((article) => (
              <article key={article.slug}>
                <CategoryLabel category={article.category} />
                <h3 className="mt-1.5 font-headline text-xl leading-snug text-charcoal">
                  <Link href={`/article/${article.slug}`} className="hover:text-deep-lake">
                    {article.title}
                  </Link>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-text">{article.excerpt}</p>
              </article>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
