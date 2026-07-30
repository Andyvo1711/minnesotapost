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

      <div className="grid gap-10 md:grid-cols-[1.3fr_1fr]">
        <article className="border-t border-ice-gray pt-6">
          <CategoryLabel category={main.category} />
          <h3 className="mt-2 font-headline text-2xl leading-snug text-charcoal">
            <Link href={`/article/${main.slug}`} className="hover:text-deep-lake">
              {main.title}
            </Link>
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-text">{main.excerpt}</p>
        </article>

        <ul className="flex flex-col">
          {compact.map((article, index) => (
            <li
              key={article.slug}
              className={`py-4 ${index === 0 ? "border-t border-ice-gray md:border-t-0" : "border-t border-ice-gray"}`}
            >
              <CategoryLabel category={article.category} />
              <h3 className="mt-1.5 font-headline text-base leading-snug text-charcoal">
                <Link href={`/article/${article.slug}`} className="hover:text-deep-lake">
                  {article.title}
                </Link>
              </h3>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
