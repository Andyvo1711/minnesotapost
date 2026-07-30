import Link from "next/link";
import { getCategory } from "@/config/categories";
import type { CategorySlug } from "@/types/article";

export function CategoryLabel({
  category,
  className = "",
}: {
  category: CategorySlug;
  className?: string;
}) {
  const config = getCategory(category);
  if (!config) return null;

  return (
    <Link
      href={`/category/${config.slug}`}
      className={`inline-block text-xs font-semibold uppercase tracking-wider text-lake-blue hover:text-deep-lake ${className}`}
    >
      {config.label}
    </Link>
  );
}
