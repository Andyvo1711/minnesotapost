import Image from "next/image";
import Link from "next/link";
import { CategoryLabel } from "@/components/CategoryLabel";
import type { ArticleMeta } from "@/types/article";

export function FinanceDataLite({ articles }: { articles: ArticleMeta[] }) {
  const [main, ...rest] = articles;
  if (!main) return null;
  const compact = rest.slice(0, 3);

  return (
    <section aria-labelledby="finance-heading" className="mx-auto max-w-6xl px-6 py-14">
      <h2 id="finance-heading" className="mb-8 font-headline text-2xl text-charcoal md:text-3xl">
        Finance &amp; Economy
      </h2>

      <div className="grid gap-10 md:grid-cols-2 md:gap-x-12">
        <article>
          <Link href={`/article/${main.slug}`} className="block">
            <div className="relative aspect-[3/2] w-full overflow-hidden">
              <Image
                src={main.coverImage}
                style={{ objectPosition: main.coverPosition }}
                alt={main.title}
                fill
                sizes="(min-width: 1024px) 552px, (min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </Link>
          <div className="mt-4">
            <CategoryLabel category={main.category} />
            <h3 className="mt-2 font-headline text-2xl leading-snug text-charcoal">
              <Link href={`/article/${main.slug}`} className="hover:text-deep-lake">
                {main.title}
              </Link>
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-text">{main.excerpt}</p>
          </div>
        </article>

        <ul className="flex flex-col">
          {compact.map((article, index) => (
            <li
              key={article.slug}
              className={`flex gap-4 py-4 ${index === 0 ? "pt-0" : "border-t border-ice-gray"}`}
            >
              <Link
                href={`/article/${article.slug}`}
                className="relative aspect-[4/3] w-28 shrink-0 self-start overflow-hidden sm:w-36"
              >
                <Image
                  src={article.coverImage}
                  style={{ objectPosition: article.coverPosition }}
                  alt={article.title}
                  fill
                  sizes="144px"
                  className="object-cover"
                />
              </Link>
              <div className="min-w-0">
                <CategoryLabel category={article.category} />
                <h3 className="mt-1.5 font-headline text-base leading-snug text-charcoal">
                  <Link href={`/article/${article.slug}`} className="hover:text-deep-lake">
                    {article.title}
                  </Link>
                </h3>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
