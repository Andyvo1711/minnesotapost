import Link from "next/link";
import { categories } from "@/config/categories";
import { siteConfig } from "@/config/site";

export function SiteFooter() {
  const year = new Date().getFullYear();
  const orderedCategories = categories.slice().sort((a, b) => a.order - b.order);

  return (
    <footer className="border-t border-ice-gray bg-winter-paper">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <span className="font-headline text-xl font-medium text-charcoal">
              Minnesota Post
            </span>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-text">
              {siteConfig.supportingLine}
            </p>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-stone">
              Sections
            </h2>
            <ul className="mt-4 space-y-2">
              {orderedCategories.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={`/category/${category.slug}`}
                    className="text-sm text-charcoal hover:text-lake-blue"
                  >
                    {category.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-stone">
              More
            </h2>
            <ul className="mt-4 space-y-2">
              <li>
                <Link href="/latest" className="text-sm text-charcoal hover:text-lake-blue">
                  Latest
                </Link>
              </li>
              <li>
                <Link href="/search" className="text-sm text-charcoal hover:text-lake-blue">
                  Search
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-ice-gray pt-6 text-xs text-muted-text md:flex-row md:items-center md:justify-between">
          <p>&copy; {year} Minnesota Post. All rights reserved.</p>
          <p>
            Minnesota Post is an independent editorial publication. Sample editorial content is
            produced for demonstration purposes.
          </p>
        </div>
      </div>
    </footer>
  );
}
