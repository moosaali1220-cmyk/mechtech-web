import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import SectionRule from "@/components/SectionRule";
import {
  Reveal,
  LineReveal,
  StaggerGroup,
  StaggerItem,
  MagneticAction,
} from "@/components/Motion";
import { JsonLd, SITE_URL } from "@/components/JsonLd";
import ReviewChecklist from "@/components/projects/ReviewChecklist";
import { BRAND, PORTFOLIO_ARTIFACTS } from "@/data/site";

export const metadata: Metadata = {
  title: "Portfolio Work & Engineering Deliverables",
  description:
    "Inspect the real OEM-style CAD assemblies, master sections, VAVE teardowns, and 1D RSS tolerance stack-ups that learners build and defend inside MechTech Careers.",
  alternates: {
    canonical: `${SITE_URL}/projects`,
  },
};

export default function ProjectsPage() {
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
            name: "Portfolio Work",
            item: `${SITE_URL}/projects`,
          },
        ],
      },
      {
        "@type": "CollectionPage",
        name: `${BRAND.name} Engineering Portfolio Deliverables`,
        url: `${SITE_URL}/projects`,
        description:
          "Practical mechanical engineering deliverables including automotive trim CAD assemblies, VAVE studies, and ASME Y14.5 tolerance stack-ups.",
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
              Portfolio Work · Proof Over Certificates
            </p>
          </Reveal>

          <h1 className="mt-4 max-w-3xl text-3xl font-semibold leading-[1.12] text-charcoal sm:text-4xl lg:text-[42px]">
            <LineReveal delay={0.04}>
              Deliverables built to survive{" "}
              <span className="font-serif font-normal italic text-pine">
                technical interview scrutiny.
              </span>
            </LineReveal>
          </h1>

          <Reveal delay={0.14}>
            <p className="mt-5 max-w-[62ch] text-[15px] leading-[1.7] text-graphite sm:text-base">
              Hiring managers rarely trust attendance certificates. Every track
              inside MechTech Careers finishes with concrete engineering files
              you built, redlined, and can defend on a whiteboard.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Portfolio Artifacts Ledger */}
      <section className="mx-auto max-w-6xl px-6 py-18 lg:px-8 lg:py-20">
        <SectionRule
          index="01"
          label="Core Track Deliverables"
          rightText="5 verifiable engineering artifacts"
        />

        <StaggerGroup className="space-y-6">
          {PORTFOLIO_ARTIFACTS.map((item) => (
            <StaggerItem key={item.code}>
              <article className="border border-hairline bg-paper p-6 transition-colors hover:border-charcoal/40 sm:p-8">
                <div className="grid gap-6 lg:grid-cols-12">
                  {/* Left Overview */}
                  <div className="lg:col-span-7">
                    <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-wider">
                      <span className="font-semibold text-rust">
                        {item.code}
                      </span>
                      <span className="text-muted">/</span>
                      <span className="text-pine">{item.trackLabel}</span>
                    </div>

                    <h2 className="mt-3 text-xl font-semibold text-charcoal sm:text-2xl">
                      {item.title}
                    </h2>

                    <p className="mt-3 text-[15px] leading-relaxed text-graphite">
                      {item.brief}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {item.tools.map((tool) => (
                        <span
                          key={tool}
                          className="border border-hairline bg-canvas px-2.5 py-1 font-mono text-[11px] text-graphite"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right Engineering Checks */}
                  <div className="flex flex-col justify-between border-t border-hairline pt-5 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-7">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-pine">
                        What Gets Checked in Redlines
                      </p>
                      <ul className="mt-3 space-y-2.5">
                        {item.engineeringChecks.map((check) => (
                          <li
                            key={check}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-charcoal/90"
                          >
                            <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-pine" />
                            <span>{check}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 border-t border-hairline pt-4">
                      <p className="font-mono text-[10px] uppercase tracking-widest text-muted">
                        Final Sign-Off Output
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-charcoal">
                        {item.output}
                      </p>
                      <Link
                        href={`/programs/${item.trackSlug}`}
                        className="mt-4 inline-flex items-center gap-1 font-mono text-xs font-medium text-pine hover:underline"
                      >
                        Inspect Track Syllabus
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      {/* Interactive OEM Gate-Review Checklist */}
      <section className="border-y border-hairline bg-stone/40">
        <div className="mx-auto max-w-6xl px-6 py-18 lg:px-8 lg:py-20">
          <SectionRule
            index="02"
            label="Interactive OEM Gate-Review Checklist"
            rightText="Audit your own CAD & drawings"
          />

          <Reveal className="mb-8 max-w-2xl">
            <h2 className="text-2xl font-semibold text-charcoal sm:text-3xl">
              Test your current portfolio part against real release standards.
            </h2>
            <p className="mt-2.5 text-[15px] leading-relaxed text-graphite">
              Check off every item your existing CAD model and 2D drawing
              satisfy right now to see where reviewers typically push back.
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <ReviewChecklist />
          </Reveal>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="mx-auto max-w-6xl px-6 py-18 lg:px-8">
        <Reveal className="flex flex-col items-start justify-between gap-6 border border-hairline bg-paper p-7 sm:flex-row sm:items-center sm:p-9">
          <div className="max-w-xl">
            <p className="font-mono text-xs uppercase tracking-widest text-rust">
              Bring a File You Already Built
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-charcoal">
              Want straight feedback on your current CAD model or resume?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-graphite">
              Book a 20-minute call with {BRAND.founder} and walk through what
              would make your portfolio stand out to hiring teams.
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