import Image from "next/image";
import Link from "next/link";
import { CategoryLabel } from "@/components/CategoryLabel";
import type { ArticleMeta } from "@/types/article";

function MosaicCard({
  article,
  aspect,
  headingSize,
}: {
  article: ArticleMeta;
  aspect: string;
  headingSize: string;
}) {
  return (
    <article>
      <Link href={`/article/${article.slug}`} className="block">
        <div className={`relative w-full overflow-hidden ${aspect}`}>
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
      <div className="mt-3">
        <CategoryLabel category={article.category} />
        <h3 className={`mt-1.5 font-headline leading-snug text-charcoal ${headingSize}`}>
          <Link href={`/article/${article.slug}`} className="hover:text-deep-lake">
            {article.title}
          </Link>
        </h3>
      </div>
    </article>
  );
}

export function StoryMosaic({
  healthcare,
  wellness,
}: {
  healthcare: ArticleMeta[];
  wellness: ArticleMeta[];
}) {
  const [large, small1, small2] = healthcare;
  const wellnessStory = wellness[0];
  if (!large) return null;

  return (
    <section aria-label="Healthcare and Wellness" className="mx-auto max-w-6xl px-6 py-14">
      <h2 className="mb-8 font-headline text-2xl text-charcoal md:text-3xl">
        Healthcare &amp; Wellness
      </h2>
      <div className="grid gap-8 md:grid-cols-2">
        <MosaicCard article={large} aspect="aspect-[4/3] md:aspect-[3/2]" headingSize="text-2xl" />
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-1">
          {small1 ? (
            <MosaicCard article={small1} aspect="aspect-[4/3] md:aspect-[16/9]" headingSize="text-base" />
          ) : null}
          {small2 ? (
            <MosaicCard article={small2} aspect="aspect-[4/3] md:aspect-[16/9]" headingSize="text-base" />
          ) : null}
        </div>
      </div>
      {wellnessStory ? (
        <div className="mt-8 border-t border-ice-gray pt-8 sm:max-w-sm">
          <MosaicCard article={wellnessStory} aspect="aspect-[4/3]" headingSize="text-base" />
        </div>
      ) : null}
    </section>
  );
}
