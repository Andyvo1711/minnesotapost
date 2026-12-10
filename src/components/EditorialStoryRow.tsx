import Image from "next/image";
import Link from "next/link";
import { CategoryLabel } from "@/components/CategoryLabel";
import type { ArticleMeta } from "@/types/article";

export function EditorialStoryRow({ articles }: { articles: ArticleMeta[] }) {
  if (articles.length === 0) return null;

  return (
    <section aria-label="Featured stories" className="mx-auto max-w-6xl px-6 py-12">
      <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {articles.slice(0, 3).map((article) => (
          <article key={article.slug}>
            <Link href={`/article/${article.slug}`} className="block">
              <div className="relative aspect-[3/2] w-full overflow-hidden">
                <Image
                  src={article.coverImage}
                  style={{ objectPosition: article.coverPosition }}
                  alt={article.title}
                  fill
                  sizes="(min-width: 1024px) 368px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
            </Link>
            <div className="mt-4">
              <CategoryLabel category={article.category} />
              <h2 className="mt-2 font-headline text-xl leading-snug text-charcoal">
                <Link href={`/article/${article.slug}`} className="hover:text-deep-lake">
                  {article.title}
                </Link>
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-text">{article.excerpt}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
