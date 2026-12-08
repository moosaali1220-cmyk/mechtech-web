import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check, X } from "lucide-react";
import SectionRule from "@/components/SectionRule";
import {
  Reveal,
  LineReveal,
  StaggerGroup,
  StaggerItem,
  MagneticAction,
  AnimatedMetric,
  HeroCadSchematic,
} from "@/components/Motion";
import { JsonLd, SITE_URL } from "@/components/JsonLd";
import PortraitCard from "@/components/home/PortraitCard";
import TrackLedger from "@/components/home/TrackLedger";
import FaqSection from "@/components/home/FaqSection";
import OfficeShowcase from "@/components/OfficeShowcase";
import {
  BRAND,
  METRICS,
  COMPARISON_ROWS,
  FIELD_NOTES,
  FAQS,
} from "@/data/site";

const WORKFLOW_STEPS = [
  {
    step: "STEP 01",
    title: "20-Min Skill & Goal Audit",
    detail:
      "Speak directly with Sameer to review your current CAD level, target OEM roles or US labs, and confirm the right track before enrolling.",
  },
  {
    step: "STEP 02",
    title: "Live Engineering Workshops",
    detail:
      "Work through master sections, draft rules, 3-2-1 datums, and manufacturing constraints live in small batches—never passive video dumps.",
  },
  {
    step: "STEP 03",
    title: "1:1 CAD & Drawing Redlines",
    detail:
      "Submit your actual specification trees, tolerance sheets, or US lab emails each week for line-by-line engineering markup and rework.",
  },
  {
    step: "STEP 04",
    title: "Mock OEM Gate-Review Sign-Off",
    detail:
      "Defend your finished assembly, stack-up calculations, and design trade-offs in a realistic technical interview review.",
  },
];

export default function HomePage() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "EducationalOrganization",
        name: BRAND.name,
        url: SITE_URL,
        email: BRAND.email,
        sameAs: [BRAND.linkedinCompany, BRAND.linkedinFounder],
        founder: {
          "@type": "Person",
          name: BRAND.founder,
          url: `${SITE_URL}/about`,
        },
        description:
          "Live small-batch and 1:1 mechanical engineering mentorship in automotive product design, production CAD, GD&T, composites, and US MS research strategy.",
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <div>
      <JsonLd data={schema} />

      {/* 00 // Hero Section */}
      <section className="drafting-surface border-b border-hairline">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Editorial Column */}
            <div className="lg:col-span-7">
              <Reveal y={10}>
                <p className="inline-flex items-center gap-2 border border-hairline bg-paper px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-pine sm:text-[11px]">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-rust" />
                  Small-Batch &amp; 1:1 Mechanical Engineering Mentorship
                </p>
              </Reveal>

              <h1 className="mt-5 text-[28px] font-semibold leading-[1.14] text-charcoal sm:text-4xl lg:text-[44px]">
                <LineReveal delay={0.05}>
                  Learn how parts actually get
                </LineReveal>
                <LineReveal delay={0.14}>
                  designed, tolerated, and{" "}
                  <span className="font-serif font-normal italic text-pine">
                    released at real OEMs.
                  </span>
                </LineReveal>
              </h1>

              <Reveal delay={0.22}>
                <p className="mt-5 max-w-[60ch] text-[15px] leading-[1.7] text-graphite sm:text-base">
                  University courses cover theory and basic CAD menus. Hiring
                  managers test whether you understand draft angles, 3-2-1
                  datums, tooling limits, and assembly stack-ups. Work directly
                  with an engineer who has shipped production vehicles and funded
                  US research.
                </p>
              </Reveal>

              <Reveal delay={0.28}>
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

                  <Link
                    href="/programs"
                    className="inline-flex min-h-[46px] w-full items-center justify-center gap-1.5 border border-charcoal/25 bg-paper px-5 py-3 text-sm font-medium text-charcoal transition-colors hover:border-charcoal hover:bg-stone/50 sm:w-auto"
                  >
                    Browse the 5 Tracks
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </Reveal>

              {/* Compact Metric Strip */}
              <StaggerGroup
                delay={0.32}
                className="mt-9 grid grid-cols-2 gap-x-4 gap-y-5 border-t border-hairline pt-6 sm:mt-10 sm:grid-cols-4"
              >
                {METRICS.map((metric) => (
                  <StaggerItem key={metric.label}>
                    <p className="font-mono text-2xl font-semibold text-charcoal">
                      <AnimatedMetric
                        value={metric.value}
                        suffix={metric.suffix}
                      />
                    </p>
                    <p className="mt-1 text-xs leading-snug text-graphite">
                      {metric.label}
                    </p>
                  </StaggerItem>
                ))}
              </StaggerGroup>
            </div>

            {/* Right Interactive CAD Schematic */}
            <div className="lg:col-span-5">
              <HeroCadSchematic />
            </div>
          </div>
        </div>
      </section>

      {/* 01 // Interactive Mentorship Tracks */}
      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-6 sm:py-18 lg:px-8 lg:py-22">
        <SectionRule
          index="01"
          label="Curriculum & Mentorship Tracks"
          rightText="Tap or select a track to inspect"
        />

        <Reveal className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-semibold text-charcoal sm:text-3xl">
              Five focused tracks built around real engineering sign-offs.
            </h2>
            <p className="mt-2.5 text-[15px] leading-relaxed text-graphite">
              Join a single technical module or combine product design, CAD,
              and GD&amp;T into a complete portfolio build.
            </p>
          </div>
          <Link
            href="/programs"
            className="inline-flex shrink-0 items-center gap-1 font-mono text-xs font-medium uppercase tracking-wider text-pine hover:underline"
          >
            Compare Starting Paths
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </Reveal>

        <Reveal delay={0.08}>
          <TrackLedger />
        </Reveal>
      </section>

      {/* 02 // How Mentorship Works */}
      <section className="border-t border-hairline bg-paper">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-6 sm:py-18 lg:px-8 lg:py-20">
          <SectionRule
            index="02"
            label="Mentorship Process"
            rightText="From intro audit to gate-review defense"
          />

          <Reveal className="mb-8 max-w-2xl sm:mb-10">
            <h2 className="text-2xl font-semibold text-charcoal sm:text-3xl">
              How a cohort actually runs week by week.
            </h2>
          </Reveal>

          <StaggerGroup className="grid gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-4">
            {WORKFLOW_STEPS.map((item, idx) => (
              <StaggerItem key={item.step}>
                <div className="relative flex h-full flex-col justify-between border border-hairline bg-canvas p-5 transition-colors hover:border-charcoal/40 sm:p-6">
                  <div>
                    <div className="flex items-center justify-between border-b border-hairline pb-3 font-mono text-[11px]">
                      <span className="font-semibold text-rust">
                        {item.step}
                      </span>
                      <span className="text-muted">0{idx + 1} / 04</span>
                    </div>
                    <h3 className="mt-4 text-base font-semibold text-charcoal">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-graphite">
                      {item.detail}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* 03 // Why Small-Batch Beats Mass Coaching */}
      <section className="border-y border-hairline bg-stone/40">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-6 sm:py-18 lg:px-8 lg:py-22">
          <SectionRule
            index="03"
            label="Standards Comparison"
            rightText="Direct mentorship vs. mass ed-tech"
          />

          <Reveal className="mb-8 max-w-2xl">
            <h2 className="text-2xl font-semibold text-charcoal sm:text-3xl">
              Why a practicing OEM engineer beats a 500-seat webinar.
            </h2>
          </Reveal>

          {/* Mobile Stacked Comparison Cards (< md) */}
          <StaggerGroup className="space-y-4 md:hidden">
            {COMPARISON_ROWS.map((row) => (
              <StaggerItem key={row.criterion}>
                <div className="border border-hairline bg-paper">
                  <div className="border-b border-hairline bg-canvas px-4 py-3 font-mono text-xs font-semibold text-charcoal">
                    {row.criterion}
                  </div>
                  <div className="divide-y divide-hairline text-sm">
                    <div className="p-4">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                        Mass Video Platforms
                      </p>
                      <div className="mt-1.5 flex items-start gap-2 text-graphite">
                        <X className="mt-0.5 h-4 w-4 shrink-0 text-rust/80" />
                        <span>{row.massPlatforms}</span>
                      </div>
                    </div>
                    <div className="bg-pine/[0.04] p-4">
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-pine">
                        MechTech Careers
                      </p>
                      <div className="mt-1.5 flex items-start gap-2 text-charcoal">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-pine" />
                        <span>{row.mechtech}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>

          {/* Desktop Comparison Table (md+) */}
          <Reveal delay={0.06} className="hidden md:block">
            <div className="overflow-hidden border border-hairline bg-paper">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-hairline bg-canvas font-mono text-[11px] uppercase tracking-wider text-muted">
                    <th className="w-1/4 px-5 py-3.5 font-medium">Area</th>
                    <th className="w-[37.5%] border-l border-hairline px-5 py-3.5 font-medium">
                      Mass Video Platforms
                    </th>
                    <th className="w-[37.5%] border-l border-hairline px-5 py-3.5 font-semibold text-pine">
                      MechTech Careers
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-hairline text-sm">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.criterion}>
                      <td className="px-5 py-4 font-semibold text-charcoal">
                        {row.criterion}
                      </td>
                      <td className="border-l border-hairline px-5 py-4 text-graphite">
                        <div className="flex items-start gap-2">
                          <X className="mt-0.5 h-4 w-4 shrink-0 text-rust/80" />
                          <span>{row.massPlatforms}</span>
                        </div>
                      </td>
                      <td className="border-l border-hairline bg-pine/[0.03] px-5 py-4 text-charcoal">
                        <div className="flex items-start gap-2">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-pine" />
                          <span>{row.mechtech}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 04 // Principal Mentor & Engineering Desk */}
      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-6 sm:py-18 lg:px-8 lg:py-22">
        <SectionRule
          index="04"
          label="Principal Mentor & Advisory Desk"
          rightText="Verified industry & research background"
        />

        <div className="grid items-start gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <h2 className="text-2xl font-semibold text-charcoal sm:text-3xl">
              Learn from someone who has defended real drawings in OEM gate
              reviews.
            </h2>
            <p className="mt-4 max-w-[62ch] text-[15px] leading-[1.75] text-graphite sm:text-base">
              Over more than ten years across automotive R&amp;D and US graduate
              research, Sameer Abass has engineered heavy-truck cab trim and
              sheet metal for Volvo Group and Mack (including onsite work in
              Greensboro, North Carolina), led full-vehicle systems on Force
              Motors&apos; Project T1N platform, and worked on NASA MUREP
              composites research at the University of North Texas.
            </p>
            <p className="mt-4 max-w-[62ch] text-[15px] leading-[1.75] text-graphite sm:text-base">
              Cohorts stay intentionally small so every learner gets direct
              redlines on their CAD trees, 2D tolerance frames, and US graduate
              lab applications.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <Link
                href="/about"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 border border-charcoal/25 bg-paper px-4 py-2.5 text-sm font-medium text-charcoal transition-colors hover:border-charcoal sm:w-auto"
              >
                Inspect Career &amp; Awards Ledger
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="/projects"
                className="inline-flex min-h-[40px] items-center justify-center text-sm font-medium text-pine underline underline-offset-4 hover:text-pine-hover sm:justify-start"
              >
                See student portfolio deliverables
              </Link>
            </div>
          </Reveal>

          <div className="lg:col-span-5">
            <PortraitCard />
          </div>
        </div>

        {/* Dedicated Studio & Consultation Room Showcase */}
        <div className="mt-12 grid items-center gap-8 border-t border-hairline pt-12 lg:mt-16 lg:grid-cols-12 lg:gap-10 lg:pt-16">
          <div className="lg:col-span-7">
            <OfficeShowcase />
          </div>

          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-rust">
              THE ADVISORY CENTRE
            </p>
            <h3 className="mt-2.5 text-xl font-semibold text-charcoal sm:text-2xl">
              Built like an engineering design office, not a mass coaching hall.
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-graphite sm:text-[15px]">
              Every live online workshop and private 1:1 roadmap call runs from
              a quiet, focused advisory setup—with zero third-party sales reps
              between you and your mentor.
            </p>

            <ul className="mt-5 space-y-2.5 border-t border-hairline pt-4 text-sm text-charcoal/90">
              <li className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-pine" />
                <span>Live screen-share CAD tree &amp; 2D drawing redlines</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-pine" />
                <span>Private 1:1 US MS lab &amp; career roadmap reviews</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-pine" />
                <span>Weekend &amp; evening slots across IST, EU, ME &amp; US</span>
              </li>
            </ul>
          </Reveal>
        </div>
      </section>

      {/* 05 // Field Notes Preview */}
      <section className="border-t border-hairline bg-stone/40">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-6 sm:py-18 lg:px-8 lg:py-22">
          <SectionRule
            index="05"
            label="Engineering Field Notes"
            rightText="Technical write-ups"
          />

          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="text-2xl font-semibold text-charcoal sm:text-3xl">
              Short notes on CAD reviews, GD&amp;T, and US research labs.
            </h2>
            <Link
              href="/notes"
              className="inline-flex shrink-0 items-center gap-1 font-mono text-xs font-medium uppercase tracking-wider text-pine hover:underline"
            >
              Read All Notes
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <StaggerGroup className="grid gap-5 sm:gap-6 md:grid-cols-3">
            {FIELD_NOTES.map((note, idx) => (
              <StaggerItem key={note.slug}>
                <Link
                  href={`/notes/${note.slug}`}
                  className="group flex h-full flex-col justify-between border border-hairline bg-paper p-5 transition-colors hover:border-charcoal/40 sm:p-6"
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-[11px] text-muted">
                      <span className="text-rust">FN-0{idx + 1}</span>
                      <span>{note.readTime}</span>
                    </div>
                    <h3 className="mt-3 text-lg font-semibold leading-snug text-charcoal transition-colors group-hover:text-pine">
                      {note.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-graphite">
                      {note.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-hairline pt-3.5 font-mono text-[11px] text-charcoal">
                    <span className="uppercase tracking-wider text-pine">
                      {note.topic}
                    </span>
                    <span className="inline-flex items-center gap-1 group-hover:text-pine">
                      Read
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* 06 // FAQs */}
      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-6 sm:py-18 lg:px-8 lg:py-22">
        <SectionRule
          index="06"
          label="Common Questions"
          rightText="Format, software & scheduling"
        />

        <div className="grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <h2 className="text-2xl font-semibold text-charcoal sm:text-3xl">
              Straight answers before you book a call.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-graphite">
              Still unsure which track matches your current experience? Book a
              20-minute intro conversation directly with {BRAND.founder}.
            </p>
            <Link
              href="/contact"
              className="mt-5 inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-sm bg-pine px-4 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-pine-hover sm:w-auto"
            >
              Book an Intro Call
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-8">
            <FaqSection />
          </Reveal>
        </div>
      </section>
    </div>
  );
}