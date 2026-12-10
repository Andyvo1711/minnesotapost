import type { Metadata } from "next";
import Link from "next/link";
import { getArticlesByCategory, getHomepageArticles } from "@/lib/articles";
import { siteConfig } from "@/config/site";
import { PanoramicLead } from "@/components/PanoramicLead";
import { EditorialStoryRow } from "@/components/EditorialStoryRow";
import { NorthStarBriefing } from "@/components/NorthStarBriefing";
import { EducationBand } from "@/components/EducationBand";
import { StoryMosaic } from "@/components/StoryMosaic";
import { BusinessExchange } from "@/components/BusinessExchange";
import { OutdoorsFeature } from "@/components/OutdoorsFeature";
import { RegionalStoryGroup } from "@/components/RegionalStoryGroup";
import { FinanceDataLite } from "@/components/FinanceDataLite";
import { LatestStoryList } from "@/components/LatestStoryList";
import { NewsletterCallout } from "@/components/NewsletterCallout";

export const metadata: Metadata = {
  title: `${siteConfig.name} | ${siteConfig.tagline}`,
  description: siteConfig.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const { all, lead } = getHomepageArticles();

  const remaining = all.filter((article) => article.slug !== lead?.slug);
  const editorialRow = remaining.slice(0, 3);
  const briefing = remaining.slice(3, 9);

  const education = getArticlesByCategory("education");
  const healthcare = getArticlesByCategory("healthcare");
  const wellness = getArticlesByCategory("beauty-wellness");
  const business = getArticlesByCategory("business-leaders");
  const outdoors = getArticlesByCategory("environment-outdoors");
  const community = getArticlesByCategory("community");
  const finance = getArticlesByCategory("finance-economy");

  const latestForHomepage = all.slice(0, 12);

  return (
    <>
      {lead ? <PanoramicLead article={lead} /> : null}

      <EditorialStoryRow articles={editorialRow} />

      <NorthStarBriefing articles={briefing} />

      <EducationBand articles={education} />

      <StoryMosaic healthcare={healthcare} wellness={wellness} />

      <BusinessExchange articles={business} />

      <OutdoorsFeature articles={outdoors} />

      <RegionalStoryGroup articles={community} />

      <FinanceDataLite articles={finance} />

      <section aria-labelledby="latest-heading" className="mx-auto max-w-6xl px-6 py-14">
        <div className="mb-6 flex items-center justify-between">
          <h2 id="latest-heading" className="font-headline text-2xl text-charcoal md:text-3xl">
            Latest Stories
          </h2>
          <Link href="/latest" className="text-sm font-medium text-lake-blue hover:text-deep-lake">
            View All &rarr;
          </Link>
        </div>
        <LatestStoryList articles={latestForHomepage} />
      </section>

      <NewsletterCallout />
    </>
  );
}
