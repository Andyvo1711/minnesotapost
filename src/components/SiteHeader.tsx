import Link from "next/link";
import { siteConfig } from "@/config/site";
import { formatEditionDate } from "@/lib/dates";
import { SearchForm } from "@/components/SearchForm";
import { MobileNavigation } from "@/components/MobileNavigation";
import { NavigationRail } from "@/components/NavigationRail";

export function SiteHeader() {
  const edition = formatEditionDate();

  return (
    <header className="sticky top-0 z-50 bg-snow">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 border-b border-ice-gray px-6 py-4 md:border-b-0">
        <Link href="/" className="shrink-0">
          <span className="font-headline text-2xl font-medium tracking-tight text-charcoal">
            Minnesota Post
          </span>
          <span className="hidden md:block text-[11px] uppercase tracking-[0.14em] text-muted-text">
            {siteConfig.tagline}
          </span>
        </Link>

        <p className="hidden lg:block text-xs text-muted-text">{edition}</p>

        <div className="hidden md:block w-56">
          <SearchForm compact />
        </div>

        <MobileNavigation />
      </div>
      <NavigationRail />
    </header>
  );
}
