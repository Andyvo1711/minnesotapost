import type { CategoryConfig, CategorySlug } from "@/types/article";

export const categories: CategoryConfig[] = [
  {
    slug: "education",
    label: "Education",
    shortLabel: "Education",
    order: 1,
    introduction:
      "Coverage of Minnesota's colleges, universities, K-12 schools, and the students and educators shaping the state's classrooms.",
    homepageStyle: "band",
  },
  {
    slug: "healthcare",
    label: "Healthcare",
    shortLabel: "Healthcare",
    order: 2,
    introduction:
      "Reporting on hospitals, clinics, and the medical professionals working to keep Minnesota communities healthy.",
    homepageStyle: "mosaic",
  },
  {
    slug: "business-leaders",
    label: "Business Leaders",
    shortLabel: "Business",
    order: 3,
    introduction:
      "Profiles and coverage of entrepreneurs and executives building companies across Minnesota's industries.",
    homepageStyle: "exchange",
  },
  {
    slug: "finance-economy",
    label: "Finance & Economy",
    shortLabel: "Finance",
    order: 4,
    introduction:
      "Analysis of Minnesota's economy, from Twin Cities financial services to regional agriculture and manufacturing.",
    homepageStyle: "data-lite",
  },
  {
    slug: "community",
    label: "Community",
    shortLabel: "Community",
    order: 5,
    introduction:
      "Stories from neighborhoods, small towns, and lake communities across the state.",
    homepageStyle: "regional",
  },
  {
    slug: "environment-outdoors",
    label: "Environment & Outdoors",
    shortLabel: "Outdoors",
    order: 6,
    introduction:
      "Coverage of Minnesota's lakes, forests, and wild places, and the people working to protect them.",
    homepageStyle: "feature",
  },
  {
    slug: "beauty-wellness",
    label: "Beauty & Wellness",
    shortLabel: "Wellness",
    order: 7,
    introduction:
      "Trends and stories in skincare, fitness, and everyday wellness from across Minnesota.",
    homepageStyle: "mosaic",
  },
];

export const categoryBySlug = new Map(categories.map((c) => [c.slug, c]));

export function getCategory(slug: string): CategoryConfig | undefined {
  return categoryBySlug.get(slug as CategorySlug);
}

export function isValidCategory(slug: string): slug is CategorySlug {
  return categoryBySlug.has(slug as CategorySlug);
}

export const categorySlugs = categories.map((c) => c.slug) as CategorySlug[];
