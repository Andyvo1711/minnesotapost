import Image from "next/image";
import Link from "next/link";
import { CategoryLabel } from "@/components/CategoryLabel";
import type { ArticleMeta } from "@/types/article";

export function SearchResultRow({
  article,
  wide = false,
}: {
  article: ArticleMeta;
  wide?: boolean;
}) {
  if (wide) {
    return (
      <article className="border-b border-ice-gray pb-8">
        <Link href={`/article/${article.slug}`} className="block">
          <div className="relative aspect-[16/9] md:aspect-[21/9] w-full overflow-hidden">
            <Image
              src={article.coverImage}
              style={{ objectPosition: article.coverPosition }}
              alt={article.title}
              fill
              sizes="(min-width: 768px) 66vw, 100vw"
              className="object-cover"
            />
          </div>
        </Link>
        <div className="mt-4">
          <CategoryLabel category={article.category} />
          <h2 className="mt-2 font-headline text-2xl leading-snug text-charcoal">
            <Link href={`/article/${article.slug}`} className="hover:text-deep-lake">
              {article.title}
            </Link>
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-text">{article.excerpt}</p>
        </div>
      </article>
    );
  }

  return (
    <article className="flex gap-5 border-b border-ice-gray py-6">
      <Link
        href={`/article/${article.slug}`}
        className="relative hidden aspect-[4/3] w-28 shrink-0 overflow-hidden sm:block"
      >
        <Image
          src={article.coverImage}
          style={{ objectPosition: article.coverPosition }}
          alt={article.title}
          fill
          sizes="112px"
          className="object-cover"
        />
      </Link>
      <div className="min-w-0">
        <CategoryLabel category={article.category} />
        <h3 className="mt-1.5 font-headline text-lg leading-snug text-charcoal">
          <Link href={`/article/${article.slug}`} className="hover:text-deep-lake">
            {article.title}
          </Link>
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-muted-text">{article.excerpt}</p>
      </div>
    </article>
  );
}
