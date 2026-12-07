import { Suspense } from "react";
import type { Metadata } from "next";
import { ArrowUpRight, Clock, Globe2, Mail } from "lucide-react";
import { Reveal } from "@/components/Motion";
import { JsonLd, SITE_URL } from "@/components/JsonLd";
import ContactForm from "@/components/contact/ContactForm";
import { BRAND } from "@/data/site";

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
  title: "Book a 20-Minute Intro Call",
  description:
    "Schedule a direct 20-minute call with Sameer Abass to discuss OEM product design mentorship, CAD & GD&T tracks, or US MS & funded research strategy.",
  alternates: {
    canonical: `${SITE_URL}/contact`,
  },
};

const CALL_AGENDA = [
  {
    step: "01",
    text: "Quick look at your current degree, CAD experience, or work background.",
  },
  {
    step: "02",
    text: "Straight feedback on whether a technical track, portfolio rework, or 1:1 MS guidance fits best.",
  },
  {
    step: "03",
    text: "Clear schedule, batch sizing, and fee details—zero hard-sell pressure.",
  },
];

export default function ContactPage() {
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
            name: "Contact",
            item: `${SITE_URL}/contact`,
          },
        ],
      },
      {
        "@type": "ContactPage",
        name: `Contact ${BRAND.name}`,
        url: `${SITE_URL}/contact`,
        mainEntity: {
          "@type": "EducationalOrganization",
          name: BRAND.name,
          email: BRAND.email,
          url: SITE_URL,
        },
      },
    ],
  };

  return (
    <div>
      <JsonLd data={schema} />

      <section className="drafting-surface border-b border-hairline">
        <div className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
          <Reveal y={12}>
            <p className="font-mono text-xs uppercase tracking-widest text-rust">
              Contact · Direct With {BRAND.founder}
            </p>
            <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-[1.1] text-charcoal sm:text-5xl">
              Start with an honest{" "}
              <span className="font-serif font-normal italic text-pine">
                20-minute conversation.
              </span>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-graphite sm:text-lg">
              No sales counselors, no cold-call follow-ups. Tell me where you
              are in your mechanical engineering journey and what you are trying
              to achieve next.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Context */}
          <Reveal className="space-y-8 lg:col-span-5">
            <div className="border border-hairline bg-paper p-6">
              <p className="font-mono text-[11px] uppercase tracking-widest text-pine">
                What happens on the intro call
              </p>
              <ol className="mt-4 space-y-4">
                {CALL_AGENDA.map((item) => (
                  <li key={item.step} className="flex items-start gap-3">
                    <span className="font-mono text-xs font-semibold text-rust">
                      {item.step}
                    </span>
                    <p className="text-sm leading-relaxed text-graphite">
                      {item.text}
                    </p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="space-y-4 border-t border-hairline pt-6 text-sm">
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-pine" />
                <div>
                  <p className="font-medium text-charcoal">Response Time</p>
                  <p className="text-xs text-graphite">
                    Within 24–48 hours personally by {BRAND.founder}.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Globe2 className="mt-0.5 h-4 w-4 shrink-0 text-pine" />
                <div>
                  <p className="font-medium text-charcoal">Time Zones</p>
                  <p className="text-xs text-graphite">
                    Flexible slots across India (IST), Europe, Middle East, and
                    US.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-pine" />
                <div>
                  <p className="font-medium text-charcoal">Direct Email</p>
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="text-xs text-pine hover:underline"
                  >
                    {BRAND.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Linkedin className="mt-0.5 h-4 w-4 shrink-0 text-pine" />
                <div>
                  <p className="font-medium text-charcoal">LinkedIn</p>
                  <div className="mt-1 flex flex-wrap gap-3 text-xs">
                    <a
                      href={BRAND.linkedinFounder}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-pine hover:underline"
                    >
                      Sameer Abass
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                    <a
                      href={BRAND.linkedinCompany}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-pine hover:underline"
                    >
                      MechTech Careers
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Form */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="border border-hairline bg-paper p-8 font-mono text-xs text-muted">
                  Loading intake form...
                </div>
              }
            >
              <ContactForm />
            </Suspense>
          </Reveal>
        </div>
      </section>
    </div>
  );
}