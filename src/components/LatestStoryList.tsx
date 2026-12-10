import Image from "next/image";
import Link from "next/link";
import { CategoryLabel } from "@/components/CategoryLabel";
import type { ArticleMeta } from "@/types/article";

export function LatestStoryList({ articles }: { articles: ArticleMeta[] }) {
  return (
    <ul className="flex flex-col">
      {articles.map((article) => (
        <li key={article.slug} className="border-t border-ice-gray py-6 first:border-t-0">
          <div className="flex gap-5">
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
              <Link
                href={`/article/${article.slug}`}
                className="mt-2 inline-block text-sm font-medium text-lake-blue hover:text-deep-lake"
              >
                Read Story &rarr;
              </Link>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
