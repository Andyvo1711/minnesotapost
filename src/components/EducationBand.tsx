import Image from "next/image";
import Link from "next/link";
import { CategoryLabel } from "@/components/CategoryLabel";
import type { ArticleMeta } from "@/types/article";

export function EducationBand({ articles }: { articles: ArticleMeta[] }) {
  const [lead, ...rest] = articles;
  if (!lead) return null;
  const secondary = rest.slice(0, 4);

  return (
    <section aria-labelledby="education-band-heading" className="bg-winter-paper">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <h2
          id="education-band-heading"
          className="font-headline text-2xl text-charcoal md:text-3xl"
        >
          Education Focus
        </h2>

        <div className="mt-6 relative aspect-[21/8] w-full overflow-hidden">
          <Image
            src={lead.coverImage}
            style={{ objectPosition: lead.coverPosition }}
            alt={lead.title}
            fill
            sizes="(min-width: 1200px) 1152px, 100vw"
            className="object-cover"
          />
        </div>

        <div className="mt-6 max-w-2xl">
          <CategoryLabel category={lead.category} />
          <h3 className="mt-2 font-headline text-2xl leading-snug text-charcoal">
            <Link href={`/article/${lead.slug}`} className="hover:text-deep-lake">
              {lead.title}
            </Link>
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-text">{lead.excerpt}</p>
        </div>

        {secondary.length > 0 ? (
          <ul className="mt-10 grid gap-x-10 gap-y-4 md:grid-cols-2">
            {secondary.map((article) => (
              <li key={article.slug} className="border-t border-ice-gray pt-4">
                <Link
                  href={`/article/${article.slug}`}
                  className="font-headline text-lg leading-snug text-charcoal hover:text-deep-lake"
                >
                  {article.title}
                </Link>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  );
}
