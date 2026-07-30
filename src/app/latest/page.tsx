import type { Metadata } from "next";
import { getLatestArticles } from "@/lib/articles";
import { paginateArticles, parsePageParam } from "@/lib/pagination";
import { LatestStoryList } from "@/components/LatestStoryList";
import { Pagination } from "@/components/Pagination";

const PAGE_SIZE = 12;

export const metadata: Metadata = {
  title: "Latest Stories",
  description: "The newest reporting from Minnesota Post, sorted newest to oldest.",
  alternates: { canonical: "/latest" },
};

export default async function LatestPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const { page: pageParam } = await searchParams;
  const page = parsePageParam(pageParam);

  const articles = getLatestArticles();
  const { items, pagination } = paginateArticles(articles, page, PAGE_SIZE);

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <h1 className="font-headline text-3xl text-charcoal md:text-4xl">Latest Stories</h1>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-text">
        The newest reporting from across Minnesota, updated as it publishes.
      </p>

      <div className="mt-10">
        <LatestStoryList articles={items} />
      </div>

      <Pagination pagination={pagination} basePath="/latest" />
    </div>
  );
}
