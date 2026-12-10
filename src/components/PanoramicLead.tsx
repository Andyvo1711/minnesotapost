import Image from "next/image";
import Link from "next/link";
import { CategoryLabel } from "@/components/CategoryLabel";
import type { ArticleMeta } from "@/types/article";

export function PanoramicLead({ article }: { article: ArticleMeta }) {
  return (
    <section aria-labelledby="lead-story-heading" className="mx-auto max-w-6xl px-6 pt-8 md:pt-12">
      <div className="relative aspect-[16/9] md:aspect-[21/9] w-full overflow-hidden">
        <Image
          src={article.coverImage}
          style={{ objectPosition: article.coverPosition }}
          alt={article.title}
          fill
          priority
          sizes="(min-width: 1200px) 1152px, 100vw"
          className="object-cover"
        />
      </div>

      <div className="relative md:-mt-16 md:ml-8 md:max-w-xl bg-snow px-0 py-6 md:px-8 md:py-8">
        <CategoryLabel category={article.category} />
        <h1
          id="lead-story-heading"
          className="mt-3 font-headline text-3xl leading-tight text-charcoal md:text-4xl"
        >
          <Link href={`/article/${article.slug}`} className="hover:text-deep-lake">
            {article.title}
          </Link>
        </h1>
        <p className="mt-4 text-base leading-relaxed text-muted-text">{article.excerpt}</p>
        <Link
          href={`/article/${article.slug}`}
          className="mt-5 inline-block text-sm font-semibold text-lake-blue hover:text-deep-lake"
        >
          Read Story &rarr;
        </Link>
      </div>
    </section>
  );
}
