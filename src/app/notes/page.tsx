import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionRule from "@/components/SectionRule";
import { Reveal } from "@/components/Motion";
import { JsonLd, SITE_URL } from "@/components/JsonLd";
import NotesExplorer from "@/components/notes/NotesExplorer";
import { BRAND, FIELD_NOTES } from "@/data/site";

export const metadata: Metadata = {
  title: "Field Notes — Mechanical Design, GD&T & MS Essays",
  description:
    "Unfiltered technical notes by Sameer Abass on OEM CAD reviews, 3-2-1 datum strategy, manufacturing trade-offs, and funded US engineering research.",
  alternates: {
    canonical: `${SITE_URL}/notes`,
  },
};

export default function NotesPage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "Field Notes",
            item: `${SITE_URL}/notes`,
          },
        ],
      },
      {
        "@type": "CollectionPage",
        name: "MechTech Careers Field Notes",
        description:
          "Technical articles on automotive product design, GD&T, and funded US graduate research by Sameer Abass.",
        url: `${SITE_URL}/notes`,
        hasPart: FIELD_NOTES.map((note) => ({
          "@type": "Article",
          headline: note.title,
          description: note.excerpt,
          url: `${SITE_URL}/notes/${note.slug}`,
          author: {
            "@type": "Person",
            name: BRAND.founder,
            url: `${SITE_URL}/about`,
          },
        })),
      },
    ],
  };

  return (
    <div>
      <JsonLd data={schema} />

      {/* Header */}
      <section className="drafting-surface border-b border-hairline">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
          <Reveal y={12}>
            <p className="font-mono text-xs uppercase tracking-widest text-rust">
              Field Notes · Written by {BRAND.founder}
            </p>
            <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.1] text-charcoal sm:text-5xl">
              Practical notes from{" "}
              <span className="font-serif font-normal italic text-pine">
                OEM design reviews and US research labs.
              </span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-graphite sm:text-lg">
              Short, concrete write-ups on why CAD files fail review, how GD&amp;T
              actually works on production parts, and what separates funded US
              research admits from generic applications.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Filterable Notes List */}
      <section className="mx-auto max-w-6xl px-6 py-20 lg:px-8">
        <SectionRule
          index="01"
          label="Published Notes"
          rightText="Filter by discipline"
        />
        <Reveal>
          <NotesExplorer />
        </Reveal>
      </section>

      {/* Bottom CTA */}
      <section className="border-t border-hairline bg-stone/40">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8">
          <Reveal className="flex flex-col items-start justify-between gap-6 border border-hairline bg-paper p-8 sm:flex-row sm:items-center">
            <div className="max-w-xl">
              <p className="font-mono text-xs uppercase tracking-widest text-pine">
                Have a Specific Engineering Question?
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-charcoal">
                Bring your CAD model, drawing, or MS shortlist to a 20-minute
                call.
              </h2>
            </div>
            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center gap-2 rounded-sm bg-pine px-5 py-3 text-sm font-medium text-paper transition-colors hover:bg-pine-hover"
            >
              Book an Intro Call
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}