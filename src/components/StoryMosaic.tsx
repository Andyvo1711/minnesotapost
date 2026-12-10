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
            sizes="(min-width: 1024px) 368px, (min-width: 640px) 50vw, 100vw"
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

function CardRow({ articles }: { articles: ArticleMeta[] }) {
  return (
    <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {articles.map((article) => (
        <MosaicCard
          key={article.slug}
          article={article}
          aspect="aspect-[3/2]"
          headingSize="text-lg"
        />
      ))}
    </div>
  );
}

export function StoryMosaic({
  healthcare,
  wellness,
}: {
  healthcare: ArticleMeta[];
  wellness: ArticleMeta[];
}) {
  const healthRow = healthcare.slice(0, 3);
  const wellnessRow = wellness.slice(0, 3);
  if (healthRow.length === 0) return null;

  return (
    <section aria-label="Healthcare and Wellness" className="mx-auto max-w-6xl px-6 py-14">
      <h2 className="mb-8 font-headline text-2xl text-charcoal md:text-3xl">
        Healthcare &amp; Wellness
      </h2>
      <CardRow articles={healthRow} />
      {wellnessRow.length > 0 ? (
        <div className="mt-10 border-t border-ice-gray pt-10">
          <CardRow articles={wellnessRow} />
        </div>
      ) : null}
    </section>
  );
}
