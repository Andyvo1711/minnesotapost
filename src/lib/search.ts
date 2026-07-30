import { getAllArticles } from "@/lib/articles";
import { getCategory } from "@/config/categories";
import fs from "fs";
import matter from "gray-matter";
import type { ArticleMeta } from "@/types/article";

function readRawBody(filePath: string): string {
  try {
    const raw = fs.readFileSync(filePath, "utf8");
    return matter(raw).content;
  } catch {
    return "";
  }
}

export function searchArticles(query: string): ArticleMeta[] {
  const trimmed = query.trim().toLowerCase();
  if (!trimmed) return [];

  const all = getAllArticles();

  return all.filter((article) => {
    const categoryLabel = getCategory(article.category)?.label ?? "";
    const haystack = [
      article.title,
      article.excerpt,
      categoryLabel,
      readRawBody(article.filePath),
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(trimmed);
  });
}
