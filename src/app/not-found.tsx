import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="drafting-surface">
      <div className="mx-auto flex min-h-[70vh] max-w-3xl flex-col justify-center px-6 py-24 lg:px-8">
        <p className="font-mono text-xs uppercase tracking-widest text-rust">
          Error 404 · Drawing Not Found
        </p>
        <h1 className="mt-4 text-4xl font-semibold text-charcoal sm:text-5xl">
          This page doesn’t exist or has been moved.
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-graphite">
          Head back to the homepage, inspect the five mentorship tracks, or book
          a quick intro call directly.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-sm bg-pine px-5 py-3 text-sm font-medium text-paper transition-colors hover:bg-pine-hover"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          <Link
            href="/programs"
            className="inline-flex items-center gap-2 rounded-sm border border-charcoal/25 bg-paper px-5 py-3 text-sm font-medium text-charcoal transition-colors hover:border-charcoal"
          >
            Browse Programs
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}