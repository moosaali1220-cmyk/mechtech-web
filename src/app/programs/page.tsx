import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import SectionRule from "@/components/SectionRule";
import {
  Reveal,
  LineReveal,
  StaggerGroup,
  StaggerItem,
  MagneticAction,
} from "@/components/Motion";
import { JsonLd, SITE_URL } from "@/components/JsonLd";
import { BRAND, TRACKS } from "@/data/site";

export const metadata: Metadata = {
  title: "Mentorship Programs & Engineering Tracks",
  description:
    "Explore five live, small-batch and 1:1 mechanical engineering mentorship tracks covering OEM product design, production CAD, manufacturing, GD&T, and funded US MS admissions.",
  alternates: {
    canonical: `${SITE_URL}/programs`,
  },
};

const STARTING_PATHS = [
  {
    code: "PATH // A",
    profile: "Final-Year Student or Recent Mechanical Graduate",
    recommendation: "Start with Track 01 (Product Design) or Track 02 (CAD)",
    reason:
      "Builds clean parametric habits, draft/wall-thickness discipline, and a portfolio assembly you can defend in entry-level OEM interviews.",
    href: "/programs/mechanical-product-design",
  },
  {
    code: "PATH // B",
    profile: "Working CAD / Design Engineer (1–4 Years Experience)",
    recommendation: "Focus on Track 03 (Manufacturing/VAVE) & Track 04 (GD&T)",
    reason:
      "Moves you from following modeling instructions to owning 3-2-1 datum schemes, tolerance stack-ups, and tooling cost reductions.",
    href: "/programs/gdt-validation-quality",
  },
  {
    code: "PATH // C",
    profile: "Applicant Targeting a Funded US Master's Degree",
    recommendation: "Book Track 05 (US MS & Global Career Mentorship)",
    reason:
      "Replaces generic university ranking lists with lab-first professor outreach aimed at securing Research or Teaching Assistantships.",
    href: "/programs/ms-and-global-career-advisory",
  },
];

export default function ProgramsPage() {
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
            name: "Programs",
            item: `${SITE_URL}/programs`,
          },
        ],
      },
      {
        "@type": "ItemList",
        name: `${BRAND.name} Mentorship Tracks`,
        itemListElement: TRACKS.map((track, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: track.title,
          url: `${SITE_URL}/programs/${track.slug}`,
        })),
      },
    ],
  };

  return (
    <div>
      <JsonLd data={schema} />

      {/* Header */}
      <section className="drafting-surface border-b border-hairline">
        <div className="mx-auto max-w-6xl px-6 py-14 lg:px-8 lg:py-20">
          <Reveal y={10}>
            <p className="font-mono text-xs uppercase tracking-widest text-rust">
              Curriculum &amp; Tracks · Live Small-Batch &amp; 1:1
            </p>
          </Reveal>

          <h1 className="mt-4 max-w-3xl text-3xl font-semibold leading-[1.12] text-charcoal sm:text-4xl lg:text-[42px]">
            <LineReveal delay={0.04}>
              Five technical tracks built around{" "}
              <span className="font-serif font-normal italic text-pine">
                real OEM release standards.
              </span>
            </LineReveal>
          </h1>

          <Reveal delay={0.14}>
            <p className="mt-5 max-w-[62ch] text-[15px] leading-[1.7] text-graphite sm:text-base">
              Take a single focused module to close an immediate skill gap, or
              sequence product design, CAD, and GD&amp;T into a complete
              end-to-end engineering portfolio. Every track includes live file
              redlines led by {BRAND.founder}.
            </p>
          </Reveal>

          {/* Quick Jump Index Strip */}
          <Reveal delay={0.2}>
            <div className="mt-8 flex flex-wrap gap-2 border-t border-hairline pt-6">
              {TRACKS.map((track) => (
                <a
                  key={track.slug}
                  href={`#${track.slug}`}
                  className="inline-flex items-center gap-2 border border-hairline bg-paper px-3 py-1.5 font-mono text-xs text-charcoal transition-colors hover:border-pine hover:text-pine"
                >
                  <span className="font-semibold text-rust">{track.index}</span>
                  <span>{track.title}</span>
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 01 // Starting Path Guide */}
      <section className="mx-auto max-w-6xl px-6 pt-18 pb-10 lg:px-8">
        <SectionRule
          index="01"
          label="Where to Start"
          rightText="Match a track to your current stage"
        />

        <StaggerGroup className="grid gap-6 md:grid-cols-3">
          {STARTING_PATHS.map((item) => (
            <StaggerItem key={item.code}>
              <div className="flex h-full flex-col justify-between border border-hairline bg-paper p-6">
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-rust">
                    {item.code}
                  </p>
                  <h2 className="mt-2.5 text-base font-semibold text-charcoal">
                    {item.profile}
                  </h2>
                  <p className="mt-2 font-mono text-xs font-medium text-pine">
                    {item.recommendation}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-graphite">
                    {item.reason}
                  </p>
                </div>

                <div className="mt-5 border-t border-hairline pt-3.5">
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1 font-mono text-xs font-medium text-charcoal hover:text-pine"
                  >
                    View Recommended Track
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      {/* 02 // Complete Track Dossiers */}
      <section className="mx-auto max-w-6xl px-6 py-14 lg:px-8 lg:py-20">
        <SectionRule
          index="02"
          label="Full Track Specifications"
          rightText="5 live mentorship programs"
        />

        <div className="space-y-8">
          {TRACKS.map((track) => (
            <Reveal key={track.slug}>
              <article
                id={track.slug}
                className="scroll-mt-24 border border-hairline bg-paper p-6 transition-colors hover:border-charcoal/40 sm:p-8"
              >
                <div className="grid gap-8 lg:grid-cols-12">
                  {/* Left Column */}
                  <div className="lg:col-span-7">
                    <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                      <span className="font-semibold text-rust">
                        TRACK {track.index}
                      </span>
                      <span className="text-muted">·</span>
                      <span className="text-pine">{track.duration}</span>
                      <span className="text-muted">·</span>
                      <span className="text-muted">{track.format}</span>
                    </div>

                    <h2 className="mt-3 text-xl font-semibold text-charcoal sm:text-2xl">
                      {track.title}
                    </h2>

                    <p className="mt-3 text-[15px] leading-relaxed text-graphite">
                      {track.summary}
                    </p>

                    <div className="mt-4 border-l-2 border-pine bg-canvas px-4 py-2.5 text-xs text-graphite">
                      <span className="font-mono font-semibold uppercase tracking-wider text-charcoal">
                        Built For:{" "}
                      </span>
                      {track.audience}
                    </div>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {track.tools.map((tool) => (
                        <span
                          key={tool}
                          className="border border-hairline bg-canvas px-2.5 py-1 font-mono text-[11px] text-graphite"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right Column */}
                  <div className="flex flex-col justify-between border-t border-hairline pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-pine">
                        Key Engineering Outcomes
                      </p>
                      <ul className="mt-3 space-y-2.5">
                        {track.outcomes.map((outcome) => (
                          <li
                            key={outcome}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-charcoal/90"
                          >
                            <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-pine" />
                            <span>{outcome}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 border-t border-hairline pt-4">
                      <p className="font-mono text-[10px] uppercase tracking-widest text-muted">
                        Capstone Deliverable
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-charcoal">
                        {track.deliverable}
                      </p>

                      <div className="mt-5 flex flex-wrap items-center gap-4">
                        <Link
                          href={`/programs/${track.slug}`}
                          className="inline-flex items-center gap-1.5 rounded-sm bg-pine px-4 py-2 text-xs font-medium text-paper transition-colors hover:bg-pine-hover"
                        >
                          Open Full Syllabus
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </Link>
                        <Link
                          href={`/contact?track=${track.slug}`}
                          className="font-mono text-xs font-medium text-charcoal underline underline-offset-4 hover:text-pine"
                        >
                          Book Track {track.index} Call
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Closing CTA */}
      <section className="mx-auto max-w-6xl px-6 pb-20 lg:px-8">
        <Reveal className="flex flex-col items-start justify-between gap-6 border border-hairline bg-stone/50 p-7 sm:flex-row sm:items-center sm:p-9">
          <div className="max-w-xl">
            <p className="font-mono text-xs uppercase tracking-widest text-rust">
              Custom Roadmap
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-charcoal">
              Not sure which track fits your background?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-graphite">
              Schedule a 20-minute intro call with {BRAND.founder} to review
              your current CAD experience, timeline, and career target.
            </p>
          </div>
          <MagneticAction className="shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-sm bg-pine px-5 py-3 text-sm font-medium text-paper transition-colors hover:bg-pine-hover"
            >
              Book a 20-Min Intro Call
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </MagneticAction>
        </Reveal>
      </section>
    </div>
  );
}