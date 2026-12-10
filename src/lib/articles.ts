import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { remark } from "remark";
import html from "remark-html";
import { isValidCategory } from "@/config/categories";
import { isValidDateString } from "@/lib/dates";
import type { Article, ArticleFrontmatter, ArticleMeta, CategorySlug } from "@/types/article";

const ARTICLES_DIR = path.join(process.cwd(), "content", "articles");

function walkMarkdownFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files: string[] = [];
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walkMarkdownFiles(fullPath));
    } else if (entry.isFile() && entry.name.endsWith(".md")) {
      files.push(fullPath);
    }
  }
  return files;
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function parseArticleFile(
  filePath: string
): { meta: ArticleMeta; rawContent: string } | null {
  try {
    const raw = fs.readFileSync(filePath, "utf8");
    const { data, content } = matter(raw);

    const filenameSlug = path.basename(filePath, ".md");

    if (
      !isNonEmptyString(data.title) ||
      !isNonEmptyString(data.slug) ||
      !isNonEmptyString(data.excerpt) ||
      !isNonEmptyString(data.category) ||
      !isNonEmptyString(data.date) ||
      !isNonEmptyString(data.coverImage) ||
      !isNonEmptyString(data.imageCredit) ||
      typeof data.featured !== "boolean"
    ) {
      console.warn(`Skipping invalid article (missing/invalid fields): ${filePath}`);
      return null;
    }

    if (data.slug !== filenameSlug) {
      console.warn(`Skipping article with slug/filename mismatch: ${filePath}`);
      return null;
    }

    if (!isValidCategory(data.category)) {
      console.warn(`Skipping article with invalid category: ${filePath}`);
      return null;
    }

    if (!isValidDateString(data.date)) {
      console.warn(`Skipping article with invalid date: ${filePath}`);
      return null;
    }

    if (!content || content.trim().length === 0) {
      console.warn(`Skipping article with empty body: ${filePath}`);
      return null;
    }

    const frontmatter: ArticleFrontmatter = {
      title: data.title,
      slug: data.slug,
      excerpt: data.excerpt,
      category: data.category as CategorySlug,
      date: data.date,
      coverImage: data.coverImage,
      coverPosition: isNonEmptyString(data.coverPosition) ? data.coverPosition : undefined,
      featured: data.featured,
      imageCredit: data.imageCredit,
    };

    return {
      meta: { ...frontmatter, filePath },
      rawContent: content,
    };
  } catch (error) {
    console.warn(`Skipping unreadable article file: ${filePath}`, error);
    return null;
  }
}

interface ArticleCacheEntry {
  meta: ArticleMeta;
  rawContent: string;
}

let cachedEntries: ArticleCacheEntry[] | null = null;

function loadAllEntries(): ArticleCacheEntry[] {
  if (cachedEntries) return cachedEntries;

  const files = walkMarkdownFiles(ARTICLES_DIR);
  const seenSlugs = new Set<string>();
  const entries: ArticleCacheEntry[] = [];

  for (const filePath of files) {
    const parsed = parseArticleFile(filePath);
    if (!parsed) continue;

    if (seenSlugs.has(parsed.meta.slug)) {
      console.warn(`Skipping article with duplicate slug: ${filePath}`);
      continue;
    }

    seenSlugs.add(parsed.meta.slug);
    entries.push(parsed);
  }

  entries.sort((a, b) => (a.meta.date < b.meta.date ? 1 : a.meta.date > b.meta.date ? -1 : 0));

  cachedEntries = entries;
  return entries;
}

export function getAllArticles(): ArticleMeta[] {
  return loadAllEntries().map((entry) => entry.meta);
}

export function getArticleBySlug(slug: string): Article | null {
  const entry = loadAllEntries().find((item) => item.meta.slug === slug);
  if (!entry) return null;

  const processed = remark().use(html).processSync(entry.rawContent);

  return {
    ...entry.meta,
    rawContent: entry.rawContent,
    contentHtml: processed.toString(),
  };
}

export function getArticlesByCategory(category: CategorySlug): ArticleMeta[] {
  return getAllArticles().filter((article) => article.category === category);
}

export function getFeaturedArticles(): ArticleMeta[] {
  return getAllArticles().filter((article) => article.featured);
}

export function getLatestArticles(limit?: number): ArticleMeta[] {
  const all = getAllArticles();
  return typeof limit === "number" ? all.slice(0, limit) : all;
}

export function getRelatedArticles(article: ArticleMeta, limit = 4): ArticleMeta[] {
  const all = getAllArticles().filter((item) => item.slug !== article.slug);

  const sameCategory = all.filter((item) => item.category === article.category);
  const others = all.filter((item) => item.category !== article.category);

  const combined = [...sameCategory, ...others];
  return combined.slice(0, limit);
}

export function getHomepageArticles() {
  const all = getAllArticles();
  const featured = getFeaturedArticles();

  return {
    all,
    featured,
    lead: featured[0] ?? all[0],
  };
}

export function getAllArticleSlugs(): string[] {
  return getAllArticles().map((article) => article.slug);
}
