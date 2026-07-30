import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-start px-6 py-24">
      <h1 className="font-headline text-3xl text-charcoal">Story Not Found</h1>
      <div className="mt-6 w-16 border-t border-ice-gray" />
      <p className="mt-6 text-base leading-relaxed text-muted-text">
        The page you requested may have moved, changed, or is no longer available.
      </p>
      <Link
        href="/"
        className="mt-8 text-sm font-semibold text-lake-blue hover:text-deep-lake"
      >
        Return to Minnesota Post
      </Link>
    </div>
  );
}
