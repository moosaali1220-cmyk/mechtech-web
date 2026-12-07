import { BRAND, TRACKS } from "@/data/site";
import { HOME_FAQS } from "@/data/faq";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://mechtechcareers.com";

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function HomeStructuredData() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "EducationalOrganization",
        "@id": `${SITE_URL}/#organization`,
        name: BRAND.name,
        url: SITE_URL,
        email: BRAND.email,
        description:
          "Live small-batch and 1:1 mechanical product design, CAD modeling, GD&T, manufacturing readiness, and US MS mentorship led by Sameer Abass.",
        sameAs: [BRAND.linkedinCompany, BRAND.linkedinFounder],
        founder: {
          "@id": `${SITE_URL}/#founder`,
        },
        areaServed: "Worldwide",
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#founder`,
        name: BRAND.founder,
        jobTitle: "Founder & Principal Mechanical Engineering Mentor",
        url: `${SITE_URL}/about`,
        sameAs: [BRAND.linkedinFounder],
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
        knowsAbout: [
          "Automotive Product Design",
          "CATIA V5",
          "SolidWorks",
          "ASME Y14.5 GD&T",
          "DFM and DFA",
          "Injection Moulding and Sheet Metal",
          "Composites Research",
          "MS Mechanical Engineering Admissions",
        ],
      },
      {
        "@type": "ItemList",
        name: "MechTech Careers Mentorship Tracks",
        itemListElement: TRACKS.map((track, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          item: {
            "@type": "Course",
            name: track.title,
            description: track.summary,
            url: `${SITE_URL}/programs/${track.slug}`,
            provider: {
              "@id": `${SITE_URL}/#organization`,
            },
          },
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: HOME_FAQS.map((faq) => ({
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

  return <JsonLd data={graph} />;
}