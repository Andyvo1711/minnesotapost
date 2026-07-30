import type { ArticleMeta } from "@/types/article";

export type Region = "Twin Cities" | "Greater Minnesota" | "Northern Minnesota";

const REGION_KEYWORDS: Record<Region, string[]> = {
  "Twin Cities": [
    "minneapolis",
    "saint paul",
    "st. paul",
    "bloomington",
    "brooklyn park",
    "plymouth",
    "maple grove",
    "woodbury",
    "eagan",
    "eden prairie",
    "minnetonka",
    "edina",
    "twin cities",
  ],
  "Greater Minnesota": [
    "st. cloud",
    "saint cloud",
    "mankato",
    "moorhead",
    "rochester",
    "winona",
    "stillwater",
    "greater minnesota",
  ],
  "Northern Minnesota": [
    "duluth",
    "brainerd",
    "bemidji",
    "north shore",
    "boundary waters",
    "northern minnesota",
  ],
};

export function getRegionForArticle(article: ArticleMeta): Region | null {
  const haystack = `${article.title} ${article.excerpt}`.toLowerCase();

  for (const region of Object.keys(REGION_KEYWORDS) as Region[]) {
    if (REGION_KEYWORDS[region].some((keyword) => haystack.includes(keyword))) {
      return region;
    }
  }

  return null;
}

export function groupArticlesByRegion(articles: ArticleMeta[]): Record<Region, ArticleMeta[]> {
  const groups: Record<Region, ArticleMeta[]> = {
    "Twin Cities": [],
    "Greater Minnesota": [],
    "Northern Minnesota": [],
  };

  for (const article of articles) {
    const region = getRegionForArticle(article);
    if (region) {
      groups[region].push(article);
    }
  }

  return groups;
}
