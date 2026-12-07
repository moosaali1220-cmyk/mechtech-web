import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Motion";
import { JsonLd, SITE_URL } from "@/components/JsonLd";
import { BRAND, FIELD_NOTES, TRACKS } from "@/data/site";

type Props = {
  params: Promise<{ slug: string }>;
};

// Deterministic ISO publication dates for Article JSON-LD (Next.js 16 prerender safe)
const ISO_DATES: Record<string, string> = {
  "why-your-cad-model-gets-rejected-at-an-oem": "2026-11-18",
  "gdt-is-not-a-symbol-chart": "2026-11-06",
  "indian-oem-to-funded-us-research-lab": "2026-10-21",
};

const RELATED_TRACK_SLUG: Record<string, string> = {
  "Product Design": "mechanical-product-design",
  "GD&T & Quality": "gdt-validation-quality",
  "MS & Global Careers": "ms-and-global-career-advisory",
};

export function generateStaticParams() {
  return FIELD_NOTES.map((note) => ({ slug: note.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const note = FIELD_NOTES.find((n) => n.slug === slug);

  if (!note) {
    return { title: "Note Not Found" };
  }

  return {
    title: note.title,
    description: note.excerpt,
    authors: [{ name: BRAND.founder, url: `${SITE_URL}/about` }],
    alternates: {
      canonical: `${SITE_URL}/notes/${note.slug}`,
    },
    openGraph: {
      type: "article",
      title: note.title,
      description: note.excerpt,
      url: `${SITE_URL}/notes/${note.slug}`,
      publishedTime: ISO_DATES[note.slug] ?? "2026-11-01",
      authors: [BRAND.founder],
    },
  };
}

export default async function FieldNoteDetailPage({ params }: Props) {
  const { slug } = await params;
  const idx = FIELD_NOTES.findIndex((n) => n.slug === slug);
  if (idx === -1) notFound();

  const note = FIELD_NOTES[idx];
  const nextNote = FIELD_NOTES[(idx + 1) % FIELD_NOTES.length];
  const relatedTrack =
    TRACKS.find((t) => t.slug === RELATED_TRACK_SLUG[note.topic]) ?? TRACKS[0];

  const publishedIso = ISO_DATES[note.slug] ?? "2026-11-01";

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
          {
            "@type": "ListItem",
            position: 3,
            name: note.title,
            item: `${SITE_URL}/notes/${note.slug}`,
          },
        ],
      },
      {
        "@type": "Article",
        headline: note.title,
        description: note.excerpt,
        datePublished: publishedIso,
        dateModified: publishedIso,
        articleSection: note.topic,
        mainEntityOfPage: `${SITE_URL}/notes/${note.slug}`,
        author: {
          "@type": "Person",
          name: BRAND.founder,
          url: `${SITE_URL}/about`,
        },
        publisher: {
          "@type": "EducationalOrganization",
          name: BRAND.name,
          url: SITE_URL,
        },
      },
    ],
  };

  return (
    <article>
      <JsonLd data={schema} />

      {/* Article Header */}
      <header className="drafting-surface border-b border-hairline">
        <div className="mx-auto max-w-3xl px-6 py-14 lg:px-8 lg:py-20">
          <Link
            href="/notes"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-graphite hover:text-pine"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Field Notes
          </Link>

          <Reveal y={14}>
            <div className="mt-8 flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-wider text-muted">
              <span className="font-semibold text-pine">{note.topic}</span>
              <span>/</span>
              <span>{note.date}</span>
              <span>/</span>
              <span>{note.readTime}</span>
            </div>

            <h1 className="mt-4 text-3xl font-semibold leading-[1.15] text-charcoal sm:text-4xl lg:text-[42px]">
              {note.title}
            </h1>

            <p className="mt-5 text-lg leading-relaxed text-graphite">
              {note.excerpt}
            </p>

            <div className="mt-7 flex items-center justify-between border-t border-hairline pt-5 text-xs">
              <div>
                <p className="font-medium text-charcoal">By {BRAND.founder}</p>
                <p className="mt-0.5 font-mono text-[11px] text-muted">
                  Ex-Volvo Group / VECV · Force Motors · UNT NASA MUREP
                </p>
              </div>
              <Link
                href="/about"
                className="font-mono text-[11px] uppercase tracking-wider text-pine hover:underline"
              >
                Author Profile →
              </Link>
            </div>
          </Reveal>
        </div>
      </header>

      {/* Editorial Body */}
      <div className="mx-auto max-w-3xl px-6 py-14 lg:px-8 lg:py-20">
        <div className="space-y-6 text-base leading-[1.85] text-charcoal/90 sm:text-[17px]">
          {note.body.map((paragraph, i) => (
            <p
              key={i}
              className={
                i === 0
                  ? "text-lg leading-[1.8] text-charcoal sm:text-[19px]"
                  : ""
              }
            >
              {paragraph}
            </p>
          ))}
        </div>

        {/* Related Track Callout */}
        <Reveal className="mt-14 border border-hairline bg-paper p-6 sm:p-8">
          <p className="font-mono text-[11px] uppercase tracking-widest text-rust">
            Related Mentorship Track · {relatedTrack.index}
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-charcoal">
            {relatedTrack.title}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-graphite">
            {relatedTrack.summary}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Link
              href={`/programs/${relatedTrack.slug}`}
              className="inline-flex items-center gap-1.5 rounded-sm bg-pine px-4 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-pine-hover"
            >
              Explore Track {relatedTrack.index}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href={`/contact?track=${relatedTrack.slug}`}
              className="text-sm font-medium text-charcoal underline underline-offset-4 hover:text-pine"
            >
              Discuss this with Sameer
            </Link>
          </div>
        </Reveal>

        {/* Next Note Footer */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-hairline pt-8 sm:flex-row sm:items-center">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-muted">
              Next Field Note
            </p>
            <p className="mt-1 max-w-md text-base font-semibold text-charcoal">
              {nextNote.title}
            </p>
          </div>
          <Link
            href={`/notes/${nextNote.slug}`}
            className="inline-flex shrink-0 items-center gap-1.5 border border-charcoal/25 px-4 py-2.5 text-sm font-medium text-charcoal transition-colors hover:border-charcoal hover:bg-stone/60"
          >
            Read Next
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}