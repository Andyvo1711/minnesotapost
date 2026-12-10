import Image from "next/image";
import Link from "next/link";
import { CategoryLabel } from "@/components/CategoryLabel";
import type { ArticleMeta } from "@/types/article";

export function RelatedStories({ articles }: { articles: ArticleMeta[] }) {
  if (articles.length === 0) return null;

  return (
    <section aria-labelledby="related-stories-heading" className="border-t border-ice-gray pt-10">
      <h2
        id="related-stories-heading"
        className="mb-6 text-xs font-semibold uppercase tracking-wider text-stone"
      >
        Related Stories
      </h2>
      <ul className="flex flex-col gap-8 md:flex-row md:gap-6">
        {articles.map((article) => (
          <li key={article.slug} className="md:flex-1">
            <Link href={`/article/${article.slug}`} className="block">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src={article.coverImage}
                  style={{ objectPosition: article.coverPosition }}
                  alt={article.title}
                  fill
                  sizes="(min-width: 768px) 25vw, 100vw"
                  className="object-cover"
                />
              </div>
            </Link>
            <div className="mt-3">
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
    </section>
  );
}
