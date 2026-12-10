import Image from "next/image";
import Link from "next/link";
import { CategoryLabel } from "@/components/CategoryLabel";
import type { ArticleMeta } from "@/types/article";

export function BusinessExchange({ articles }: { articles: ArticleMeta[] }) {
  const [featured, ...rest] = articles;
  if (!featured) return null;
  const list = rest.slice(0, 5);

  return (
    <section aria-labelledby="business-exchange-heading" className="mx-auto max-w-6xl px-6 py-14">
      <h2
        id="business-exchange-heading"
        className="mb-8 font-headline text-2xl text-charcoal md:text-3xl"
      >
        Minnesota Business Exchange
      </h2>

      <div className="grid gap-10 md:grid-cols-2 md:gap-x-12">
        <article>
          <Link href={`/article/${featured.slug}`} className="block">
            <div className="relative aspect-[3/2] w-full overflow-hidden">
              <Image
                src={featured.coverImage}
                style={{ objectPosition: featured.coverPosition }}
                alt={featured.title}
                fill
                sizes="(min-width: 1024px) 552px, (min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </Link>
          <div className="mt-3">
            <CategoryLabel category={featured.category} />
            <h3 className="mt-1.5 font-headline text-2xl leading-snug text-charcoal">
              <Link href={`/article/${featured.slug}`} className="hover:text-deep-lake">
                {featured.title}
              </Link>
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-text">{featured.excerpt}</p>
          </div>
        </article>

        <ul className="flex flex-col">
          {list.map((article, index) => (
            <li
              key={article.slug}
              className={`py-4 ${index === 0 ? "" : "border-t border-ice-gray"}`}
            >
              <CategoryLabel category={article.category} />
              <h3 className="mt-1.5 font-headline text-base leading-snug text-charcoal">
                <Link href={`/article/${article.slug}`} className="hover:text-deep-lake">
                  {article.title}
                </Link>
              </h3>
              {index < 2 ? (
                <p className="mt-1.5 text-sm leading-relaxed text-muted-text">
                  {article.excerpt}
                </p>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
