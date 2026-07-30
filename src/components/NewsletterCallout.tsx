"use client";

import { useState, type FormEvent } from "react";

export function NewsletterCallout() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section aria-labelledby="newsletter-heading" className="mx-auto max-w-6xl px-6 py-16">
      <div className="border border-ice-gray bg-winter-paper px-8 py-10 md:px-12">
        <div className="mx-auto max-w-md text-center">
          <h2 id="newsletter-heading" className="font-headline text-2xl text-charcoal">
            Minnesota in Your Morning
          </h2>
          <p className="mt-2 text-sm text-muted-text">
            A thoughtful selection of stories from across the state.
          </p>

          {submitted ? (
            <p className="mt-6 text-sm font-medium text-pine">
              Thanks for your interest. Newsletter delivery is not connected yet.
            </p>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                placeholder="you@example.com"
                className="border-b border-stone bg-transparent px-1 py-2 text-sm text-charcoal placeholder:text-stone focus:border-lake-blue outline-none sm:w-64"
              />
              <button
                type="submit"
                className="bg-deep-lake px-5 py-2 text-sm font-medium text-snow hover:bg-lake-blue"
              >
                Sign Up
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
