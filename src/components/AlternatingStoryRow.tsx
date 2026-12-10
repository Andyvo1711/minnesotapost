import Image from "next/image";
import Link from "next/link";
import { CategoryLabel } from "@/components/CategoryLabel";
import type { ArticleMeta } from "@/types/article";

export function AlternatingStoryRow({
  article,
  imageOnRight,
}: {
  article: ArticleMeta;
  imageOnRight: boolean;
}) {
  return (
    <article className="grid gap-6 border-t border-ice-gray py-8 md:grid-cols-2 md:items-center md:gap-10">
      <div className={imageOnRight ? "md:order-2" : "md:order-1"}>
        <Link href={`/article/${article.slug}`} className="block">
          <div className="relative aspect-[3/2] w-full overflow-hidden">
            <Image
              src={article.coverImage}
              style={{ objectPosition: article.coverPosition }}
              alt={article.title}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </Link>
      </div>
      <div className={imageOnRight ? "md:order-1" : "md:order-2"}>
        <CategoryLabel category={article.category} />
        <h3 className="mt-2 font-headline text-2xl leading-snug text-charcoal">
          <Link href={`/article/${article.slug}`} className="hover:text-deep-lake">
            {article.title}
          </Link>
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-text">{article.excerpt}</p>
        <Link
          href={`/article/${article.slug}`}
          className="mt-4 inline-block text-sm font-semibold text-lake-blue hover:text-deep-lake"
        >
          Read Story &rarr;
        </Link>
      </div>
    </article>
  );
}
