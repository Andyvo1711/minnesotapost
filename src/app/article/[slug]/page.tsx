import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllArticleSlugs, getArticleBySlug, getRelatedArticles } from "@/lib/articles";
import { getCategory } from "@/config/categories";
import { formatArticleDate } from "@/lib/dates";
import { CategoryLabel } from "@/components/CategoryLabel";
import { RelatedStories } from "@/components/RelatedStories";

export function generateStaticParams() {
  return getAllArticleSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};

  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/article/${article.slug}` },
    openGraph: {
      title: article.title,
      description: article.excerpt,
      images: [{ url: article.coverImage }],
      type: "article",
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const category = getCategory(article.category);
  const related = getRelatedArticles(article, 4);

  return (
    <article className="mx-auto max-w-3xl px-6 pb-20 pt-10">
      <CategoryLabel category={article.category} />
      <h1 className="mt-3 font-headline text-3xl leading-tight text-charcoal md:text-4xl">
        {article.title}
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-muted-text">{article.excerpt}</p>
      <p className="mt-4 text-sm text-muted-text">{formatArticleDate(article.date)}</p>

      <div className="relative mt-8 aspect-[16/10] w-full max-w-[1200px] overflow-hidden">
        <Image
          src={article.coverImage}
          style={{ objectPosition: article.coverPosition }}
          alt={article.title}
          fill
          priority
          sizes="(min-width: 1200px) 1200px, 100vw"
          className="object-cover"
        />
      </div>
      <p className="mt-2 text-xs text-muted-text">{article.imageCredit}</p>

      <div
        className="prose-article mt-10 max-w-none text-charcoal"
        dangerouslySetInnerHTML={{ __html: article.contentHtml }}
      />

      {category ? (
        <Link
          href={`/category/${category.slug}`}
          className="mt-12 inline-block text-sm font-semibold text-lake-blue hover:text-deep-lake"
        >
          &larr; Back to {category.label}
        </Link>
      ) : null}

      <div className="mt-14">
        <RelatedStories articles={related} />
      </div>
    </article>
  );
}
