import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Mail } from "lucide-react";
import { BRAND, TRACKS } from "@/data/site";

function LinkedinIcon({ className }: { className?: string }) {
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

const SITE_LINKS = [
  { href: "/", label: "Home" },
  { href: "/programs", label: "All Programs" },
  { href: "/projects", label: "Portfolio Work" },
  { href: "/notes", label: "Field Notes" },
  { href: "/about", label: "About Sameer" },
  { href: "/contact", label: "Book an Intro Call" },
];

export default function Footer() {
  return (
    <footer className="border-t border-hairline bg-charcoal text-stone">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center rounded-sm border border-stone/20 bg-paper px-3.5 py-2 transition-opacity hover:opacity-95 sm:px-4 sm:py-2.5"
              aria-label="MechTech Careers Home"
            >
              <Image
                src="/logo.png"
                alt="MechTech Careers — A Launchpad for Future Professionals"
                width={1571}
                height={643}
                className="h-9 w-auto max-w-[200px] select-none object-contain object-left sm:h-11 sm:max-w-[220px]"
              />
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-stone/75 sm:mt-5">
              Practical, small-batch and 1:1 mechanical engineering mentorship
              led by {BRAND.founder} — built around real automotive OEM design
              standards and funded US graduate research.
            </p>

            <div className="mt-5 flex flex-col gap-2 text-xs text-stone/80 sm:mt-6">
              <a
                href={`mailto:${BRAND.email}`}
                className="inline-flex min-h-[34px] w-fit items-center gap-2 transition-colors hover:text-paper"
              >
                <Mail className="h-3.5 w-3.5 text-rust" />
                {BRAND.email}
              </a>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1">
                <a
                  href={BRAND.linkedinFounder}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[34px] items-center gap-1.5 transition-colors hover:text-paper"
                >
                  <LinkedinIcon className="h-3.5 w-3.5 text-rust" />
                  {BRAND.founder}
                  <ArrowUpRight className="h-3 w-3" />
                </a>
                <a
                  href={BRAND.linkedinCompany}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[34px] items-center gap-1.5 transition-colors hover:text-paper"
                >
                  <LinkedinIcon className="h-3.5 w-3.5 text-rust" />
                  {BRAND.name}
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
            </div>
          </div>

          {/* Navigation + Tracks Grid */}
          <div className="grid gap-8 border-t border-stone/15 pt-8 sm:grid-cols-2 lg:col-span-7 lg:grid-cols-7 lg:border-t-0 lg:pt-0">
            {/* Navigation Column */}
            <div className="lg:col-span-3">
              <p className="font-mono text-[11px] uppercase tracking-widest text-rust">
                Navigation
              </p>
              <ul className="mt-3.5 grid grid-cols-2 gap-x-4 gap-y-1 text-sm sm:block sm:space-y-2">
                {SITE_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex min-h-[34px] items-center text-stone/75 transition-colors hover:text-paper sm:min-h-0"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tracks Column */}
            <div className="lg:col-span-4">
              <p className="font-mono text-[11px] uppercase tracking-widest text-rust">
                Mentorship Tracks
              </p>
              <ul className="mt-3.5 space-y-2 text-sm">
                {TRACKS.map((track) => (
                  <li key={track.slug}>
                    <Link
                      href={`/programs/${track.slug}`}
                      className="inline-flex min-h-[34px] items-baseline gap-2 text-stone/75 transition-colors hover:text-paper sm:min-h-0"
                    >
                      <span className="font-mono text-[11px] text-stone/50">
                        {track.index}
                      </span>
                      <span>{track.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-10 flex flex-col items-start justify-between gap-2.5 border-t border-stone/15 pt-6 font-mono text-[11px] text-stone/55 sm:mt-14 sm:flex-row sm:items-center">
          <p>© 2026 {BRAND.name}. All rights reserved.</p>
          <p>Live Online · IST · Europe · Middle East · US</p>
        </div>
      </div>
    </footer>
  );
}