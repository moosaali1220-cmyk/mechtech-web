import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from "lucide-react";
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

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return TRACKS.map((track) => ({
    slug: track.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const track = TRACKS.find((item) => item.slug === slug);

  if (!track) {
    return {
      title: "Track Not Found",
    };
  }

  return {
    title: `Track ${track.index}: ${track.title}`,
    description: track.summary,
    alternates: {
      canonical: `${SITE_URL}/programs/${track.slug}`,
    },
  };
}

export default async function ProgramDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const trackIndex = TRACKS.findIndex((item) => item.slug === slug);

  if (trackIndex === -1) {
    notFound();
  }

  const track = TRACKS[trackIndex];
  const prevTrack = trackIndex > 0 ? TRACKS[trackIndex - 1] : null;
  const nextTrack =
    trackIndex < TRACKS.length - 1 ? TRACKS[trackIndex + 1] : null;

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
          {
            "@type": "ListItem",
            position: 3,
            name: track.title,
            item: `${SITE_URL}/programs/${track.slug}`,
          },
        ],
      },
      {
        "@type": "Course",
        name: `Track ${track.index}: ${track.title}`,
        description: track.summary,
        provider: {
          "@type": "EducationalOrganization",
          name: BRAND.name,
          url: SITE_URL,
        },
        instructor: {
          "@type": "Person",
          name: BRAND.founder,
        },
        teaches: track.tools,
      },
    ],
  };

  return (
    <div>
      <JsonLd data={schema} />

      {/* Header */}
      <section className="drafting-surface border-b border-hairline">
        <div className="mx-auto max-w-6xl px-6 py-14 lg:px-8 lg:py-20">
          <Reveal y={8}>
            <Link
              href="/programs"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-graphite transition-colors hover:text-charcoal"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              All 5 Mentorship Tracks
            </Link>
          </Reveal>

          <Reveal delay={0.05} y={10}>
            <div className="mt-6 flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-wider">
              <span className="font-semibold text-rust">
                TRACK {track.index}
              </span>
              <span className="text-muted">/</span>
              <span className="text-pine">{track.duration}</span>
              <span className="text-muted">/</span>
              <span className="text-graphite">{track.format}</span>
            </div>
          </Reveal>

          <h1 className="mt-3 max-w-3xl text-3xl font-semibold leading-[1.12] text-charcoal sm:text-4xl lg:text-[42px]">
            <LineReveal delay={0.08}>{track.title}</LineReveal>
          </h1>

          <Reveal delay={0.16}>
            <p className="mt-5 max-w-[64ch] text-[15px] leading-[1.7] text-graphite sm:text-base">
              {track.summary}
            </p>
          </Reveal>

          <Reveal delay={0.22}>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <MagneticAction>
                <Link
                  href={`/contact?track=${track.slug}`}
                  className="inline-flex items-center gap-2 rounded-sm bg-pine px-5 py-3 text-sm font-medium text-paper transition-colors hover:bg-pine-hover"
                >
                  Book Intro Call for Track {track.index}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </MagneticAction>
              <Link
                href="/projects"
                className="border border-charcoal/25 bg-paper px-5 py-3 text-sm font-medium text-charcoal transition-colors hover:border-charcoal"
              >
                Inspect Portfolio Deliverables
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Main Content + Sticky Specification Sidebar */}
      <section className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          {/* Left Column: Outcomes & Modules */}
          <div className="space-y-14 lg:col-span-8">
            {/* 01 // Outcomes */}
            <div>
              <SectionRule
                index="01"
                label="Practical Capabilities"
                rightText="What you leave knowing how to do"
              />
              <StaggerGroup className="grid gap-3.5">
                {track.outcomes.map((outcome) => (
                  <StaggerItem key={outcome}>
                    <div className="flex items-start gap-3 border border-hairline bg-paper p-4">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-pine" />
                      <p className="text-sm leading-relaxed text-charcoal sm:text-[15px]">
                        {outcome}
                      </p>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>

            {/* 02 // Syllabus Phases */}
            <div>
              <SectionRule
                index="02"
                label="Syllabus Breakdown"
                rightText={`${track.modules.length} structured phases`}
              />
              <StaggerGroup className="space-y-5">
                {track.modules.map((mod, idx) => (
                  <StaggerItem key={mod.title}>
                    <div className="border border-hairline bg-paper p-6">
                      <div className="flex items-baseline gap-3 border-b border-hairline pb-3.5">
                        <span className="font-mono text-xs font-semibold text-rust">
                          PHASE 0{idx + 1}
                        </span>
                        <h2 className="text-lg font-semibold text-charcoal">
                          {mod.title}
                        </h2>
                      </div>

                      <ul className="mt-4 space-y-2.5">
                        {mod.topics.map((topic) => (
                          <li
                            key={topic}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-graphite"
                          >
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-pine" />
                            <span>{topic}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>
          </div>

          {/* Right Column: Specification Sheet */}
          <Reveal delay={0.1} className="lg:sticky lg:top-24 lg:col-span-4">
            <aside className="border border-hairline bg-paper p-6">
              <div className="border-b border-hairline pb-3 font-mono text-[11px] uppercase tracking-wider text-muted">
                Track {track.index} {"//"} Specification Sheet
              </div>

              <dl className="mt-4 space-y-4 text-sm">
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">
                    Duration
                  </dt>
                  <dd className="mt-1 font-medium text-charcoal">
                    {track.duration}
                  </dd>
                </div>

                <div className="border-t border-hairline pt-3.5">
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">
                    Session Format
                  </dt>
                  <dd className="mt-1 font-medium text-charcoal">
                    {track.format}
                  </dd>
                </div>

                <div className="border-t border-hairline pt-3.5">
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">
                    Who This Track Is For
                  </dt>
                  <dd className="mt-1 leading-relaxed text-graphite">
                    {track.audience}
                  </dd>
                </div>

                <div className="border-t border-hairline pt-3.5">
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">
                    Capstone Deliverable
                  </dt>
                  <dd className="mt-1 leading-relaxed text-charcoal">
                    {track.deliverable}
                  </dd>
                </div>

                <div className="border-t border-hairline pt-3.5">
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">
                    Tools &amp; Standards
                  </dt>
                  <dd className="mt-2 flex flex-wrap gap-1.5">
                    {track.tools.map((tool) => (
                      <span
                        key={tool}
                        className="border border-hairline bg-canvas px-2.5 py-1 font-mono text-[11px] text-graphite"
                      >
                        {tool}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>

              <Link
                href={`/contact?track=${track.slug}`}
                className="mt-6 flex w-full items-center justify-center gap-1.5 rounded-sm bg-pine px-4 py-3 text-sm font-medium text-paper transition-colors hover:bg-pine-hover"
              >
                Discuss Track {track.index}
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </aside>
          </Reveal>
        </div>

        {/* Previous / Next Track Navigation */}
        <div className="mt-16 grid gap-4 border-t border-hairline pt-8 sm:grid-cols-2">
          <div>
            {prevTrack && (
              <Link
                href={`/programs/${prevTrack.slug}`}
                className="group flex flex-col border border-hairline bg-paper p-5 transition-colors hover:border-charcoal/40"
              >
                <span className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-muted">
                  <ArrowLeft className="h-3 w-3" />
                  Previous Track ({prevTrack.index})
                </span>
                <span className="mt-1.5 text-base font-semibold text-charcoal group-hover:text-pine">
                  {prevTrack.title}
                </span>
              </Link>
            )}
          </div>

          <div>
            {nextTrack && (
              <Link
                href={`/programs/${nextTrack.slug}`}
                className="group flex flex-col items-end border border-hairline bg-paper p-5 text-right transition-colors hover:border-charcoal/40"
              >
                <span className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-muted">
                  Next Track ({nextTrack.index})
                  <ArrowRight className="h-3 w-3" />
                </span>
                <span className="mt-1.5 text-base font-semibold text-charcoal group-hover:text-pine">
                  {nextTrack.title}
                </span>
              </Link>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}