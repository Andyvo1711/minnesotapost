import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { categories, getCategory } from "@/config/categories";
import { getArticlesByCategory } from "@/lib/articles";
import { paginateArticles, parsePageParam } from "@/lib/pagination";
import { PanoramicLead } from "@/components/PanoramicLead";
import { EditorialStoryRow } from "@/components/EditorialStoryRow";
import { AlternatingStoryRow } from "@/components/AlternatingStoryRow";
import { Pagination } from "@/components/Pagination";
import { siteConfig } from "@/config/site";

const PAGE_SIZE = 10;

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) return {};

  return {
    title: category.label,
    description: category.introduction,
    alternates: { canonical: `/category/${category.slug}` },
    openGraph: {
      title: `${category.label} | ${siteConfig.name}`,
      description: category.introduction,
    },
  };
}

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string }>;
}) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  const { page: pageParam } = await searchParams;
  const page = parsePageParam(pageParam);

  const articles = getArticlesByCategory(category.slug);
  const lead = articles[0];
  const editorialRow = articles.slice(1, 4);
  const archiveArticles = articles.slice(4);

  const { items, pagination } = paginateArticles(archiveArticles, page, PAGE_SIZE);

  return (
    <div>
      <div className="mx-auto max-w-6xl px-6 pt-10">
        <h1 className="font-headline text-3xl text-charcoal md:text-4xl">{category.label}</h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-text">
          {category.introduction}
        </p>
      </div>
      <div className="mx-auto mt-8 max-w-6xl border-t border-ice-gray px-6" />

      {lead ? <PanoramicLead article={lead} /> : null}

      <EditorialStoryRow articles={editorialRow} />

      <div className="mx-auto max-w-6xl px-6 pb-16">
        <div>
          {items.map((article, index) => (
            <AlternatingStoryRow
              key={article.slug}
              article={article}
              imageOnRight={index % 2 === 1}
            />
          ))}
        </div>

        <Pagination pagination={pagination} basePath={`/category/${category.slug}`} />
      </div>
    </div>
  );
}
