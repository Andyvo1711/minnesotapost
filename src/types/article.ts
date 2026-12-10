export type CategorySlug =
  | "education"
  | "healthcare"
  | "business-leaders"
  | "finance-economy"
  | "community"
  | "environment-outdoors"
  | "beauty-wellness";

export interface CategoryConfig {
  slug: CategorySlug;
  label: string;
  shortLabel: string;
  order: number;
  introduction: string;
  homepageStyle: "band" | "mosaic" | "exchange" | "data-lite" | "regional" | "feature";
}

export interface ArticleFrontmatter {
  title: string;
  slug: string;
  excerpt: string;
  category: CategorySlug;
  date: string;
  coverImage: string;
  /** Optional CSS object-position for the cover crop, e.g. "50% 10%" to keep a portrait subject's head in frame. */
  coverPosition?: string;
  featured: boolean;
  imageCredit: string;
}

export interface ArticleMeta extends ArticleFrontmatter {
  filePath: string;
}

export interface ArticlePreview extends ArticleMeta {
  readonly kind: "preview";
}

export interface Article extends ArticleMeta {
  contentHtml: string;
  rawContent: string;
}

export interface PaginationData {
  currentPage: number;
  totalPages: number;
  pageSize: number;
  totalItems: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface PaginatedResult<T> {
  items: T[];
  pagination: PaginationData;
}
