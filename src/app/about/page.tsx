import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Award, Mail } from "lucide-react";
import SectionRule from "@/components/SectionRule";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/Motion";
import { JsonLd, SITE_URL } from "@/components/JsonLd";
import PortraitCard from "@/components/home/PortraitCard";
import CareerLedgerInteractive from "@/components/about/CareerLedgerInteractive";
import { BRAND, HONORS } from "@/data/site";

function Linkedin({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export const metadata: Metadata = {
  title: `About ${BRAND.founder} — Career, Research & Teaching Philosophy`,
  description:
    "Meet Sameer Abass, founder of MechTech Careers. 10+ years across Volvo Group/VECV (India & USA), Force Motors Project T1N, and NASA MUREP composites research at UNT.",
  alternates: {
    canonical: `${SITE_URL}/about`,
  },
};

const PRINCIPLES = [
  {
    code: "01",
    title: "Small rooms over mass enrollments",
    detail:
      "You cannot redline a student's CAD specification tree or 2D datum scheme in a webinar with 300 people. Cohorts stay intentionally small so every learner defends their own files.",
  },
  {
    code: "02",
    title: "Engineering reasoning before software clicks",
    detail:
      "Software buttons change every release; tooling pull directions, load paths, draft logic, and stack-up physics do not. We start with why a feature exists before modeling it.",
  },
  {
    code: "03",
    title: "Straight talk on jobs and MS ROI",
    detail:
      "No commission deals with overseas universities and no fake placement guarantees. If staying in industry for a year serves you better than taking a loan for an MS, you will hear it plainly.",
  },
];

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
            name: "About Sameer Abass",
            item: `${SITE_URL}/about`,
          },
        ],
      },
      {
        "@type": "ProfilePage",
        mainEntity: {
          "@type": "Person",
          name: BRAND.founder,
          jobTitle: "Founder & Principal Mentor, MechTech Careers",
          url: `${SITE_URL}/about`,
          sameAs: [BRAND.linkedinFounder],
          email: BRAND.email,
          alumniOf: [
            {
              "@type": "CollegeOrUniversity",
              name: "University of North Texas",
            },
            {
              "@type": "CollegeOrUniversity",
              name: "Anna University",
            },
          ],
          worksFor: {
            "@type": "EducationalOrganization",
            name: BRAND.name,
            url: SITE_URL,
          },
          award: HONORS.map((h) => `${h.title} (${h.org}, ${h.year})`),
        },
      },
    ],
  };

  return (
    <div>
      <JsonLd data={schema} />

      {/* Hero Split */}
      <section className="drafting-surface border-b border-hairline">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-22">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-widest text-rust">
                About the Founder
              </p>
              <h1 className="mt-4 text-4xl font-semibold leading-[1.08] text-charcoal sm:text-5xl">
                Built by a practicing engineer who still{" "}
                <span className="font-serif font-normal italic text-pine">
                  remembers starting at zero.
                </span>
              </h1>
              <p className="mt-6 text-base leading-relaxed text-graphite sm:text-lg">
                I am {BRAND.founder}. Over the past decade-plus, I have designed
                production truck components for Volvo and Mack (including onsite
                work in Greensboro, USA), led full-vehicle systems on Force
                Motors’ Project T1N Urbania platform, and worked on federally
                funded NASA MUREP composites research during my Master’s at the
                University of North Texas.
              </p>
              <p className="mt-4 text-base leading-relaxed text-graphite">
                Along the way, I watched hundreds of smart mechanical graduates
                stall—not because they lacked talent, but because nobody ever
                showed them how real OEM drawings get reviewed or how funded US
                labs actually pick graduate researchers. MechTech Careers is my
                way of passing those standards on directly.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={BRAND.linkedinFounder}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-charcoal/25 bg-paper px-4 py-2.5 text-sm font-medium text-charcoal transition-colors hover:border-charcoal hover:bg-stone/60"
                >
                  <Linkedin className="h-4 w-4 text-pine" />
                  Verify on LinkedIn
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={`mailto:${BRAND.email}`}
                  className="inline-flex items-center gap-2 border border-hairline bg-paper px-4 py-2.5 text-sm font-medium text-graphite transition-colors hover:border-charcoal/40 hover:text-charcoal"
                >
                  <Mail className="h-4 w-4 text-pine" />
                  {BRAND.email}
                </a>
              </div>
            </Reveal>

            <div className="lg:col-span-5">
              <PortraitCard />
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Career Ledger */}
      <section className="mx-auto max-w-6xl px-6 py-20 lg:px-8">
        <SectionRule
          index="01"
          label="Career & Research Ledger"
          rightText="Click any milestone to inspect details"
        />

        <Reveal className="mb-8 max-w-2xl">
          <h2 className="text-3xl font-semibold text-charcoal">
            From Indian automotive shop floors to NASA-funded composites in
            Texas.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-graphite">
            Every track inside MechTech Careers maps straight to work actually
            delivered across these roles.
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <CareerLedgerInteractive />
        </Reveal>
      </section>

      {/* Teaching Principles */}
      <section className="border-y border-hairline bg-stone/40">
        <div className="mx-auto max-w-6xl px-6 py-20 lg:px-8">
          <SectionRule
            index="02"
            label="How Mentorship Works Here"
            rightText="Three non-negotiable standards"
          />

          <StaggerGroup className="grid gap-6 md:grid-cols-3">
            {PRINCIPLES.map((item) => (
              <StaggerItem
                key={item.code}
                className="border border-hairline bg-paper p-7"
              >
                <p className="font-mono text-xs font-semibold text-rust">
                  {item.code}
                </p>
                <h3 className="mt-3 text-xl font-semibold text-charcoal">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-graphite">
                  {item.detail}
                </p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Verified Awards & Honors */}
      <section className="mx-auto max-w-6xl px-6 py-20 lg:px-8">
        <SectionRule
          index="03"
          label="Selected Honors & Scholarships"
          rightText="Industry & academic recognition"
        />

        <StaggerGroup className="grid gap-5 sm:grid-cols-2">
          {HONORS.map((honor) => (
            <StaggerItem
              key={`${honor.year}-${honor.title}`}
              className="flex items-start justify-between gap-4 border border-hairline bg-paper p-6"
            >
              <div className="flex items-start gap-3.5">
                <Award className="mt-0.5 h-5 w-5 shrink-0 text-pine" />
                <div>
                  <h3 className="text-base font-semibold text-charcoal">
                    {honor.title}
                  </h3>
                  <p className="mt-1 text-sm text-graphite">{honor.org}</p>
                </div>
              </div>
              <span className="shrink-0 font-mono text-xs font-semibold text-rust">
                {honor.year}
              </span>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      {/* Closing CTA */}
      <section className="border-t border-hairline bg-charcoal text-stone">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 px-6 py-16 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-xl">
            <p className="font-mono text-xs uppercase tracking-widest text-rust">
              Talk Directly With {BRAND.founder}
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-paper">
              Ready to plan your next engineering step?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-stone/70">
              Book a 20-minute intro call—no sales scripts, just an honest read
              on your background and what you should focus on next.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-sm bg-paper px-6 py-3.5 text-sm font-semibold text-charcoal transition-colors hover:bg-stone"
          >
            Book a 20-Min Intro Call
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}