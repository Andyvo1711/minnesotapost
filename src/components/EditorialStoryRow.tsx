import Image from "next/image";
import Link from "next/link";
import { CategoryLabel } from "@/components/CategoryLabel";
import type { ArticleMeta } from "@/types/article";

export function EditorialStoryRow({ articles }: { articles: ArticleMeta[] }) {
  const [primary, secondary, tertiary] = articles;
  if (!primary) return null;

  return (
    <section aria-label="Featured stories" className="mx-auto max-w-6xl px-6 py-12">
      <div className="grid gap-10 md:grid-cols-[1.3fr_1fr_0.8fr]">
        <article>
          <Link href={`/article/${primary.slug}`} className="block">
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <Image
                src={primary.coverImage}
                style={{ objectPosition: primary.coverPosition }}
                alt={primary.title}
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover"
              />
            </div>
          </Link>
          <div className="mt-4">
            <CategoryLabel category={primary.category} />
            <h2 className="mt-2 font-headline text-2xl leading-snug text-charcoal">
              <Link href={`/article/${primary.slug}`} className="hover:text-deep-lake">
                {primary.title}
              </Link>
            </h2>
          </div>
        </article>

        {secondary ? (
          <article>
            <Link href={`/article/${secondary.slug}`} className="block">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src={secondary.coverImage}
                  style={{ objectPosition: secondary.coverPosition }}
                  alt={secondary.title}
                  fill
                  sizes="(min-width: 768px) 28vw, 100vw"
                  className="object-cover"
                />
              </div>
            </Link>
            <div className="mt-4">
              <CategoryLabel category={secondary.category} />
              <h2 className="mt-2 font-headline text-xl leading-snug text-charcoal">
                <Link href={`/article/${secondary.slug}`} className="hover:text-deep-lake">
                  {secondary.title}
                </Link>
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-text">{secondary.excerpt}</p>
            </div>
          </article>
        ) : null}

        {tertiary ? (
          <article className="border-t border-ice-gray pt-4 md:border-t-0 md:pt-0">
            <CategoryLabel category={tertiary.category} />
            <h2 className="mt-2 font-headline text-lg leading-snug text-charcoal">
              <Link href={`/article/${tertiary.slug}`} className="hover:text-deep-lake">
                {tertiary.title}
              </Link>
            </h2>
          </article>
        ) : null}
      </div>
    </section>
  );
}
