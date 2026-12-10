// Loads remote images straight from their CDN at a suitable width, so the
// Next.js server does not have to proxy every image (Wikimedia rate-limits that).
const WIKIMEDIA_WIDTHS = [330, 500, 960, 1280];

export default function imageLoader({
  src,
  width,
}: {
  src: string;
  width: number;
  quality?: number;
}): string {
  if (src.startsWith("/")) return src;

  if (src.startsWith("https://upload.wikimedia.org/")) {
    const match = src.match(/^(.*\/thumb\/.+\/)\d+px-(.+)$/);
    if (!match) return src;
    const target = WIKIMEDIA_WIDTHS.find((w) => w >= width) ?? 1280;
    return `${match[1]}${target}px-${match[2]}`;
  }

  const url = new URL(src);
  url.searchParams.set("w", String(width));
  return url.toString();
}
