import Link from "next/link";
import type { PaginationData } from "@/types/article";

export function Pagination({
  pagination,
  basePath,
}: {
  pagination: PaginationData;
  basePath: string;
}) {
  const { currentPage, totalPages, hasNextPage, hasPreviousPage } = pagination;

  if (totalPages <= 1) return null;

  const hrefFor = (page: number) => (page <= 1 ? basePath : `${basePath}?page=${page}`);

  return (
    <nav
      aria-label="Pagination"
      className="mt-10 flex items-center justify-between border-t border-ice-gray pt-6"
    >
      {hasPreviousPage ? (
        <Link
          href={hrefFor(currentPage - 1)}
          className="text-sm font-medium text-lake-blue hover:text-deep-lake"
        >
          &larr; Previous
        </Link>
      ) : (
        <span className="text-sm text-stone">&larr; Previous</span>
      )}

      <p className="text-xs uppercase tracking-wider text-muted-text">
        Page {currentPage} of {totalPages}
      </p>

      {hasNextPage ? (
        <Link
          href={hrefFor(currentPage + 1)}
          className="text-sm font-medium text-lake-blue hover:text-deep-lake"
        >
          Next &rarr;
        </Link>
      ) : (
        <span className="text-sm text-stone">Next &rarr;</span>
      )}
    </nav>
  );
}
