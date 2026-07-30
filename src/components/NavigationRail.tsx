"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { categories } from "@/config/categories";

const navItems = [
  { href: "/", label: "Home" },
  ...categories
    .slice()
    .sort((a, b) => a.order - b.order)
    .map((c) => ({ href: `/category/${c.slug}`, label: c.label })),
  { href: "/latest", label: "Latest" },
];

export function NavigationRail() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Primary"
      className="hidden md:block border-b border-ice-gray bg-snow"
    >
      <ul className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-1 px-6 py-2.5">
        {navItems.map((item) => {
          const isActive =
            item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`text-sm font-medium transition-colors ${
                  isActive ? "text-lake-blue" : "text-charcoal hover:text-lake-blue"
                }`}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
