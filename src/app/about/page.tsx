import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Award, MapPin } from "lucide-react";
import sameerPhoto from "@/assets/sameer-abass.jpg";
import SectionRule from "@/components/SectionRule";
import {
  Reveal,
  LineReveal,
  StaggerGroup,
  StaggerItem,
  MagneticAction,
} from "@/components/Motion";
import { JsonLd, SITE_URL } from "@/components/JsonLd";
import OfficeShowcase from "@/components/OfficeShowcase";
import { BRAND, CAREER_LEDGER, HONORS } from "@/data/site";

export const metadata: Metadata = {
  title: `About ${BRAND.founder} — Principal Mentor`,
  description:
    "Over 10 years across automotive OEM R&D (Volvo Group / VECV, Force Motors) and NASA MUREP composites research at the University of North Texas.",
  alternates: {
    canonical: `${SITE_URL}/about`,
  },
};

export default function AboutPage() {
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
            name: "About",
            item: `${SITE_URL}/about`,
          },
        ],
      },
      {
        "@type": "Person",
        name: BRAND.founder,
        jobTitle: "Founder & Principal Mentor",
        worksFor: {
          "@type": "EducationalOrganization",
          name: BRAND.name,
          url: SITE_URL,
        },
        sameAs: [BRAND.linkedinFounder],
        alumniOf: ["University of North Texas", "Anna University"],
      },
    ],
  };

  return (
    <div>
      <JsonLd data={schema} />

      {/* Mentor Header + Portrait */}
      <section className="drafting-surface border-b border-hairline">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Bio Copy */}
            <div className="lg:col-span-7">
              <Reveal y={10}>
                <p className="font-mono text-xs uppercase tracking-widest text-rust">
                  Principal Mentor · Verified Engineering Ledger
                </p>
              </Reveal>

              <h1 className="mt-4 text-3xl font-semibold leading-[1.12] text-charcoal sm:text-4xl lg:text-[42px]">
                <LineReveal delay={0.04}>
                  Ten years shipping production vehicles and{" "}
                  <span className="font-serif font-normal italic text-pine">
                    funded US research.
                  </span>
                </LineReveal>
              </h1>

              <Reveal delay={0.14}>
                <p className="mt-5 max-w-[60ch] text-[15px] leading-[1.75] text-graphite sm:text-base">
                  {BRAND.founder} founded {BRAND.name} to give mechanical
                  engineering students and early-career engineers the direct,
                  unfiltered technical mentorship that usually takes years on an
                  OEM R&amp;D floor to pick up.
                </p>
                <p className="mt-4 max-w-[60ch] text-[15px] leading-[1.75] text-graphite sm:text-base">
                  From heavy-truck cab trims for Volvo and Mack in India and
                  North Carolina to full-vehicle system ownership on Force
                  Motors&apos; Project T1N and NASA MUREP composites research in
                  Texas, every lesson is grounded in drawings that had to survive
                  tooling quotes, supplier audits, and physical prototype builds.
                </p>
              </Reveal>

              <Reveal delay={0.2}>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                  <MagneticAction className="w-full sm:w-auto">
                    <Link
                      href="/contact"
                      className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-sm bg-pine px-5 py-3 text-sm font-medium text-paper transition-colors hover:bg-pine-hover sm:w-auto"
                    >
                      Book a 20-Min Intro Call
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </MagneticAction>
                  <a
                    href={BRAND.linkedinFounder}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-1.5 border border-charcoal/25 bg-paper px-5 py-3 text-sm font-medium text-charcoal transition-colors hover:border-charcoal sm:w-auto"
                  >
                    Connect on LinkedIn
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </Reveal>
            </div>

            {/* Studio Portrait Frame */}
            <Reveal delay={0.1} className="lg:col-span-5">
              <div className="relative border border-hairline bg-paper p-4 sm:p-5">
                <span
                  className="pointer-events-none absolute top-2 left-2 h-2.5 w-2.5 border-t border-l border-charcoal/40"
                  aria-hidden="true"
                />
                <span
                  className="pointer-events-none absolute top-2 right-2 h-2.5 w-2.5 border-t border-r border-charcoal/40"
                  aria-hidden="true"
                />

                <div className="flex items-center justify-between border-b border-hairline pb-2.5 font-mono text-[11px] uppercase tracking-wider text-muted">
                  <span>{BRAND.founder}</span>
                  <span className="text-pine">M.Eng. · B.E. Auto</span>
                </div>

                <div className="relative mt-3.5 aspect-square overflow-hidden border border-hairline bg-stone/50 sm:aspect-[4/5]">
                  <Image
                    src={sameerPhoto}
                    alt="Sameer Abass, Founder and Principal Mentor at MechTech Careers"
                    fill
                    priority
                    unoptimized
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-[50%_15%]"
                  />
                </div>

                <div className="mt-3.5 flex items-center justify-between font-mono text-[11px] text-graphite">
                  <span>Volvo / VECV · Force Motors · UNT</span>
                  <span className="text-rust">10+ Yrs</span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 01 // Career Timeline Ledger */}
      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-6 sm:py-18 lg:px-8 lg:py-20">
        <SectionRule
          index="01"
          label="Industry & Academic Career Ledger"
          rightText="2007 – Present"
        />

        <StaggerGroup className="divide-y divide-hairline border border-hairline bg-paper">
          {CAREER_LEDGER.map((entry) => (
            <StaggerItem key={`${entry.years}-${entry.company}`}>
              <div className="grid gap-4 p-5 sm:p-7 lg:grid-cols-12 lg:gap-8">
                <div className="lg:col-span-4">
                  <p className="font-mono text-xs font-semibold text-rust">
                    {entry.years}
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1.5 font-mono text-[11px] text-muted">
                    <MapPin className="h-3 w-3 shrink-0" />
                    {entry.place}
                  </p>
                </div>

                <div className="lg:col-span-8">
                  <h2 className="text-lg font-semibold text-charcoal">
                    {entry.role}
                  </h2>
                  <p className="mt-0.5 font-mono text-xs font-medium text-pine">
                    {entry.company}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-graphite sm:text-[15px]">
                    {entry.note}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      {/* 02 // MechTech Careers & Technology Centre */}
      <section className="border-y border-hairline bg-stone/40">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-6 sm:py-18 lg:px-8 lg:py-20">
          <SectionRule
            index="02"
            label="The Space"
            rightText="MechTech Careers & Technology Centre"
          />

          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <Reveal className="lg:col-span-5">
              <h2 className="text-2xl font-semibold text-charcoal sm:text-3xl">
                Built as a focused engineering desk, not a noisy coaching hall.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-graphite sm:text-[15px]">
                Whether you join a live online cohort from India, Europe, the
                Middle East, or the US, or sit down for a private 1:1 CAD and
                career review, every session runs out of a dedicated advisory
                setup focused on deep technical feedback.
              </p>
              <div className="mt-6 border-l-2 border-pine bg-paper px-4 py-3 text-xs leading-relaxed text-graphite">
                <span className="font-mono font-semibold uppercase tracking-wider text-charcoal">
                  Direct Access:{" "}
                </span>
                No middlemen, counselors, or third-party sales reps—every review
                and roadmap session happens directly with {BRAND.founder}.
              </div>
            </Reveal>

            <div className="lg:col-span-7">
              <OfficeShowcase />
            </div>
          </div>
        </div>
      </section>

      {/* 03 // Awards & Recognition */}
      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-6 sm:py-18 lg:px-8 lg:py-20">
        <SectionRule
          index="03"
          label="Awards, Scholarships & Recognition"
          rightText="Industry & US graduate honors"
        />

        <StaggerGroup className="grid gap-5 sm:grid-cols-2">
          {HONORS.map((honor) => (
            <StaggerItem key={`${honor.year}-${honor.title}`}>
              <div className="flex h-full items-start gap-4 border border-hairline bg-paper p-5 sm:p-6">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-hairline bg-canvas text-pine">
                  <Award className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[11px] font-semibold text-rust">
                    {honor.year}
                  </p>
                  <h3 className="mt-1 text-base font-semibold text-charcoal">
                    {honor.title}
                  </h3>
                  <p className="mt-1 text-sm text-graphite">{honor.org}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>
    </div>
  );
}