import fs from "fs";
import path from "path";
import matter from "gray-matter";

const ARTICLES_DIR = path.join(process.cwd(), "content", "articles");

const VALID_CATEGORIES = new Set([
  "education",
  "healthcare",
  "business-leaders",
  "finance-economy",
  "community",
  "environment-outdoors",
  "beauty-wellness",
]);

const REQUIRED_FIELDS = [
  "title",
  "slug",
  "excerpt",
  "category",
  "date",
  "coverImage",
  "featured",
  "imageCredit",
] as const;

const FORBIDDEN_FIELDS = ["description", "author"];

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const ALLOWED_IMAGE_HOSTS = ["images.unsplash.com", "images.pexels.com", "upload.wikimedia.org"];
const SUBHEADING_PATTERN = /^#{2,3}\s+.+$/gm;

let errorCount = 0;

function fail(filePath: string, message: string) {
  errorCount += 1;
  console.error(`FAIL: ${path.relative(process.cwd(), filePath)} — ${message}`);
}

function isValidDateString(value: string): boolean {
  if (!DATE_PATTERN.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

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

function main() {
  const files = walkMarkdownFiles(ARTICLES_DIR);

  if (files.length === 0) {
    console.error("FAIL: No Markdown articles were found in content/articles.");
    process.exit(1);
  }

  const seenSlugs = new Map<string, string>();
  const seenImages = new Map<string, string>();

  for (const filePath of files) {
    const raw = fs.readFileSync(filePath, "utf8");
    let parsed: matter.GrayMatterFile<string>;

    try {
      parsed = matter(raw);
    } catch (error) {
      fail(filePath, `could not parse frontmatter (${(error as Error).message})`);
      continue;
    }

    const { data, content } = parsed;
    const filenameSlug = path.basename(filePath, ".md");

    for (const field of REQUIRED_FIELDS) {
      if (data[field] === undefined || data[field] === null || data[field] === "") {
        fail(filePath, `missing required field "${field}"`);
      }
    }

    for (const forbidden of FORBIDDEN_FIELDS) {
      if (data[forbidden] !== undefined) {
        fail(filePath, `contains forbidden field "${forbidden}"`);
      }
    }

    if (typeof data.slug === "string" && data.slug !== filenameSlug) {
      fail(filePath, `slug "${data.slug}" does not match filename "${filenameSlug}"`);
    }

    if (typeof data.slug === "string") {
      if (seenSlugs.has(data.slug)) {
        fail(filePath, `duplicate slug "${data.slug}" also used in ${seenSlugs.get(data.slug)}`);
      } else {
        seenSlugs.set(data.slug, filePath);
      }
    }

    if (typeof data.category === "string" && !VALID_CATEGORIES.has(data.category)) {
      fail(filePath, `invalid category "${data.category}"`);
    }

    if (typeof data.date === "string" && !isValidDateString(data.date)) {
      fail(filePath, `invalid date "${data.date}" (expected YYYY-MM-DD calendar date)`);
    }

    if (typeof data.coverImage === "string") {
      let hostname = "";
      if (data.coverImage.startsWith("/images/")) {
        if (!fs.existsSync(path.join(process.cwd(), "public", data.coverImage))) {
          fail(filePath, `local coverImage not found in public folder: "${data.coverImage}"`);
        }
      } else {
        try {
          hostname = new URL(data.coverImage).hostname;
        } catch {
          fail(filePath, `coverImage is not a valid URL: "${data.coverImage}"`);
        }
      }

      if (hostname && !ALLOWED_IMAGE_HOSTS.includes(hostname)) {
        fail(filePath, `coverImage host "${hostname}" is not Unsplash, Pexels or Wikimedia Commons`);
      }

      if (seenImages.has(data.coverImage)) {
        fail(
          filePath,
          `duplicate coverImage also used in ${seenImages.get(data.coverImage)}`
        );
      } else {
        seenImages.set(data.coverImage, filePath);
      }
    }

    if (typeof data.featured !== "boolean") {
      fail(filePath, `"featured" must be a Boolean, received ${typeof data.featured}`);
    }

    if (!content || content.trim().length === 0) {
      fail(filePath, "article body is empty");
    }

    const subheadingMatches = content.match(SUBHEADING_PATTERN) ?? [];
    if (subheadingMatches.length < 2) {
      fail(filePath, `article must contain at least two Markdown subheadings (found ${subheadingMatches.length})`);
    }
  }

  if (errorCount > 0) {
    console.error(`\nContent validation failed with ${errorCount} error(s) across ${files.length} article(s).`);
    process.exit(1);
  }

  console.log(`Content validation passed for ${files.length} article(s).`);
}

main();
