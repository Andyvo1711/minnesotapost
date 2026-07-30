# Minnesota Post

**Stories from the North Star State**

Independent reporting on Minnesota communities, leadership, business, health, education, and everyday life — serving readers from Minneapolis and Saint Paul to Duluth, Rochester, St. Cloud, Mankato, Moorhead, and Minnesota's lake communities.

## Project Overview

Minnesota Post is a statewide news publication built entirely on Markdown content — there is no database, CMS, or external content backend. Every article lives as a Markdown file in `content/articles/`, and the site automatically discovers, parses, sorts, paginates, and serves that content across the homepage, category archives, search, and the latest-stories feed.

The site supports an **unlimited number of articles**. Adding a new Markdown file to the correct category folder is enough for it to appear across the homepage, its category archive, search results, related stories, static article routes, and pagination — no source code changes required.

## Design Direction

Minnesota Post uses a **"Northern editorial"** visual language distinct from a traditional newspaper or a generic card-grid blog:

- Wide, panoramic imagery and alternating image scale rather than uniform card grids
- Generous white space, thin rules, and a restrained cool-toned palette (Snow White, Winter Paper, Lake Blue, Deep Lake, Pine, Ice Gray, Stone, Charcoal, Muted Text)
- `Newsreader` for headlines, `Inter` for body and interface text
- Homepage built from distinct wide editorial bands (panoramic lead, editorial row, briefing strip, education band, healthcare/wellness mosaic, business exchange, outdoors feature, regional community groupings, finance section, latest timeline, newsletter callout) — no repeated card component reused across the page

## Technology Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS v4
- Markdown content parsed with `gray-matter`, rendered with `remark` / `remark-html`
- `next/image` with remote patterns for Unsplash and Pexels
- Next.js Metadata API for SEO
- No database, CMS, or client-side article arrays

## Folder Structure

```text
minnesota-post/
├── content/
│   └── articles/
│       ├── education/
│       ├── healthcare/
│       ├── business-leaders/
│       ├── finance-economy/
│       ├── community/
│       ├── environment-outdoors/
│       └── beauty-wellness/
├── scripts/
│   └── validate-content.ts
├── src/
│   ├── app/
│   │   ├── article/[slug]/page.tsx
│   │   ├── category/[slug]/page.tsx
│   │   ├── latest/page.tsx
│   │   ├── search/page.tsx
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── not-found.tsx
│   │   └── page.tsx
│   ├── components/
│   ├── config/
│   │   ├── categories.ts
│   │   └── site.ts
│   ├── lib/
│   │   ├── articles.ts
│   │   ├── dates.ts
│   │   ├── pagination.ts
│   │   ├── regions.ts
│   │   └── search.ts
│   └── types/
│       └── article.ts
├── next.config.ts
└── package.json
```

Category subfolders under `content/articles/` are for organization only — every article still needs a globally unique `slug`.

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

Visit `http://localhost:3000`.

## Content Validation

```bash
npm run validate:content
```

Validates every Markdown article: required frontmatter fields, filename/slug match, slug uniqueness, valid category, valid `YYYY-MM-DD` date, Unsplash/Pexels-only cover images, unique cover image URLs, non-empty body, at least two Markdown subheadings, and absence of forbidden fields (`description`, `author`). It does **not** enforce a fixed article count, an equal count per category, or a maximum post limit.

## Production Build

```bash
npm run validate:content
npm run lint
npm run build
npm start
```

## Adding a Markdown Article

Create a new `.md` file inside the matching category folder under `content/articles/`. The filename (without `.md`) must exactly match the `slug` field.

```text
content/articles/community/saint-paul-neighborhood-project-expands.md
```

### Required Frontmatter

```yaml
---
title: "Article Title"
slug: "article-title"
excerpt: "A concise summary of the article."
category: "community"
date: "2026-07-15"
coverImage: "https://images.unsplash.com/..."
featured: false
imageCredit: "Photo: Unsplash/Photographer Name"
---
```

Do not include `description` or `author` fields — they are explicitly disallowed.

### Category Slugs (fixed navigation order)

1. `education`
2. `healthcare`
3. `business-leaders`
4. `finance-economy`
5. `community`
6. `environment-outdoors`
7. `beauty-wellness`

### Image Requirements

- Only `https://images.unsplash.com/...` or `https://images.pexels.com/...` URLs are allowed
- Every article must use a **unique** cover image URL — no reuse across articles
- Images should match the article's subject matter and category

Once a new article is added and passes `npm run validate:content`, it is automatically picked up everywhere: homepage sections, its category archive, `/latest`, search, related stories, and static generation — no code changes needed.

## Unlimited Article Architecture

There is no fixed article total, no maximum post limit, and no requirement for equal counts per category. All discovery happens by recursively scanning `content/articles/` at request/build time through `src/lib/articles.ts`. Malformed or incomplete Markdown files are skipped with a warning rather than crashing the site.

## Pagination Behavior

- Category archives: 10 stories per page after the lead section (`/category/community?page=2`)
- Latest stories: 12 per page (`/latest?page=2`)
- Pagination totals are computed dynamically from however many articles currently exist — nothing is hardcoded

## Date Display Rule

Article publication dates appear **only** on the article detail page (`/article/[slug]`), formatted as `July 15, 2026`. Dates are never shown on the homepage, category pages, search results, the latest feed, related stories, or the footer. The header's edition date is the current date, not an article's publication date.

## Article Count Rule

The public site never displays article totals, category counts, or "showing X of Y" messaging. Counts are only ever used internally to compute pagination.
