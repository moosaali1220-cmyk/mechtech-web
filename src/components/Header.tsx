"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Mail,
  Menu,
  X,
} from "lucide-react";
import { CaliperScrollBar, EASE_MECHANICAL } from "@/components/Motion";
import { BRAND, TRACKS } from "@/data/site";

const NAV_LINKS = [
  { href: "/", label: "Home", hasDropdown: false },
  { href: "/programs", label: "Programs", hasDropdown: true },
  { href: "/projects", label: "Portfolio Work", hasDropdown: false },
  { href: "/notes", label: "Field Notes", hasDropdown: false },
  { href: "/about", label: "About", hasDropdown: false },
];

export default function Header() {
  const pathname = usePathname();
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const [programsOpenPath, setProgramsOpenPath] = useState<string | null>(null);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const mobileOpen = mobileOpenPath === pathname;
  const programsOpen = programsOpenPath === pathname;

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 24);
  });

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setProgramsOpenPath(null);
        setMobileOpenPath(null);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  function openProgramsMenu() {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    setProgramsOpenPath(pathname);
  }

  function scheduleCloseProgramsMenu() {
    closeTimeoutRef.current = setTimeout(() => {
      setProgramsOpenPath(null);
    }, 140);
  }

  return (
    <header
      className={`sticky top-0 z-50 transition-shadow duration-300 ${
        scrolled
          ? "border-b border-hairline bg-paper/95 shadow-[0_6px_24px_rgba(20,22,21,0.06)] backdrop-blur-md"
          : "border-b border-hairline bg-canvas/95 backdrop-blur-sm"
      }`}
    >
      {/* Collapsible Top Engineering Status Bar (Desktop) */}
      <AnimatePresence initial={false}>
        {!scrolled && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: EASE_MECHANICAL }}
            className="hidden overflow-hidden border-b border-hairline bg-charcoal text-stone md:block"
          >
            <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-1.5 font-mono text-[11px] lg:px-8">
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rust opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-rust" />
                </span>
                <span className="tracking-wide text-paper">
                  LIVE SMALL-BATCH &amp; 1:1 INTAKE OPEN
                </span>
                <span className="text-stone/40">|</span>
                <span className="text-stone/75">
                  IST · Europe · Middle East · US
                </span>
              </div>

              <div className="flex items-center gap-4 text-stone/80">
                <a
                  href={`mailto:${BRAND.email}`}
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-paper"
                >
                  <Mail className="h-3 w-3 text-rust" />
                  {BRAND.email}
                </a>
                <span className="text-stone/35">·</span>
                <a
                  href={BRAND.linkedinFounder}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-paper"
                >
                  Mentor LinkedIn ↗
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Navigation Row */}
      <div
        className={`relative mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 transition-[height] duration-300 sm:px-6 lg:px-8 ${
          scrolled ? "h-15 sm:h-16" : "h-16 sm:h-20"
        }`}
      >
        {/* Brand Logo Lockup */}
        <Link
          href="/"
          onClick={() => setMobileOpenPath(null)}
          className="group flex shrink-0 items-center"
          aria-label="MechTech Careers Home"
        >
          <motion.img
            src="/logo.png"
            alt="MechTech Careers — A Launchpad for Future Professionals"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2, ease: EASE_MECHANICAL }}
            className={`w-auto select-none object-contain object-left transition-[height] duration-300 ${
              scrolled ? "h-8 sm:h-11" : "h-9 sm:h-12"
            }`}
          />
        </Link>

        {/* Desktop Navigation with Spring Hover Pill + Programs Mega-Menu */}
        <nav
          className="hidden h-full items-center gap-1 md:flex"
          aria-label="Primary"
          onMouseLeave={() => setHoveredNav(null)}
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              pathname === link.href || pathname.startsWith(`${link.href}/`);
            const isHovered = hoveredNav === link.href;

            if (link.hasDropdown) {
              return (
                <div
                  key={link.href}
                  className="relative flex h-full items-center"
                  onMouseEnter={() => {
                    setHoveredNav(link.href);
                    openProgramsMenu();
                  }}
                  onMouseLeave={scheduleCloseProgramsMenu}
                >
                  <Link
                    href={link.href}
                    className={`relative z-10 inline-flex items-center gap-1 px-3.5 py-2 text-sm font-medium transition-colors ${
                      isActive || programsOpen
                        ? "text-charcoal"
                        : "text-graphite hover:text-charcoal"
                    }`}
                  >
                    {(isHovered || programsOpen) && (
                      <motion.span
                        layoutId="nav-hover-pill"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 32,
                        }}
                        className="absolute inset-0 -z-10 rounded-sm bg-stone/80"
                      />
                    )}
                    <span>{link.label}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        programsOpen ? "rotate-180 text-pine" : "text-muted"
                      }`}
                    />
                  </Link>

                  {isActive && (
                    <motion.span
                      layoutId="header-active-nav"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-x-3 bottom-0 h-[2px] bg-pine"
                    />
                  )}
                </div>
              );
            }

            return (
              <div
                key={link.href}
                className="relative flex h-full items-center"
                onMouseEnter={() => {
                  setHoveredNav(link.href);
                  setProgramsOpenPath(null);
                }}
              >
                <Link
                  href={link.href}
                  className={`relative z-10 px-3.5 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? "text-charcoal"
                      : "text-graphite hover:text-charcoal"
                  }`}
                >
                  {isHovered && (
                    <motion.span
                      layoutId="nav-hover-pill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 -z-10 rounded-sm bg-stone/80"
                    />
                  )}
                  {link.label}
                </Link>
                {isActive && (
                  <motion.span
                    layoutId="header-active-nav"
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 32,
                    }}
                    className="absolute inset-x-3 bottom-0 h-[2px] bg-pine"
                  />
                )}
              </div>
            );
          })}
        </nav>

        {/* Desktop Right CTA */}
        <div className="hidden shrink-0 items-center gap-3 md:flex">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-1.5 rounded-sm bg-pine px-4 py-2 text-sm font-medium text-paper transition-all duration-200 hover:bg-pine-hover"
          >
            <span>Book a Call</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* Mobile Right Actions: Quick CTA + Menu Button */}
        <div className="flex shrink-0 items-center gap-2 md:hidden">
          <Link
            href="/contact"
            onClick={() => setMobileOpenPath(null)}
            className="inline-flex h-10 items-center gap-1 rounded-sm bg-pine px-3 text-xs font-medium text-paper transition-colors active:bg-pine-hover"
          >
            <span>Book Call</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>

          <button
            type="button"
            onClick={() =>
              setMobileOpenPath((prev) => (prev === pathname ? null : pathname))
            }
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-hairline bg-paper text-charcoal active:bg-stone"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>

        {/* Desktop Programs Mega-Menu Panel */}
        <AnimatePresence>
          {programsOpen && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.99 }}
              transition={{ duration: 0.22, ease: EASE_MECHANICAL }}
              onMouseEnter={openProgramsMenu}
              onMouseLeave={scheduleCloseProgramsMenu}
              className="absolute top-full right-6 left-6 z-50 mt-0 hidden border border-hairline bg-paper shadow-[0_20px_48px_rgba(20,22,21,0.12)] md:block lg:right-8 lg:left-8"
            >
              <div className="grid lg:grid-cols-12">
                {/* 5 Tracks Grid */}
                <div className="grid gap-1 p-4 sm:grid-cols-2 lg:col-span-9 lg:grid-cols-3">
                  {TRACKS.map((track) => (
                    <Link
                      key={track.slug}
                      href={`/programs/${track.slug}`}
                      onClick={() => setProgramsOpenPath(null)}
                      className="group flex flex-col justify-between rounded-sm border border-transparent p-3.5 transition-colors hover:border-hairline hover:bg-canvas"
                    >
                      <div>
                        <div className="flex items-center justify-between font-mono text-[11px]">
                          <span className="font-semibold text-rust">
                            TRACK {track.index}
                          </span>
                          <span className="text-muted">{track.duration}</span>
                        </div>
                        <p className="mt-1.5 text-sm font-semibold text-charcoal group-hover:text-pine">
                          {track.title}
                        </p>
                        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-graphite">
                          {track.summary}
                        </p>
                      </div>
                      <span className="mt-3 inline-flex items-center gap-1 font-mono text-[11px] text-pine">
                        Inspect syllabus
                        <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </Link>
                  ))}
                </div>

                {/* Right Guidance Callout */}
                <div className="flex flex-col justify-between border-t border-hairline bg-canvas p-5 lg:col-span-3 lg:border-t-0 lg:border-l">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-pine">
                      Not Sure Where to Start?
                    </p>
                    <p className="mt-2 text-sm font-semibold text-charcoal">
                      Compare all 5 tracks by experience level.
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-graphite">
                      Review our student, working-engineer, and US MS starting
                      paths—or book a 20-minute intro call directly with{" "}
                      {BRAND.founder}.
                    </p>
                  </div>

                  <div className="mt-5 space-y-2">
                    <Link
                      href="/programs"
                      onClick={() => setProgramsOpenPath(null)}
                      className="flex w-full items-center justify-between border border-charcoal/20 bg-paper px-3.5 py-2 text-xs font-medium text-charcoal transition-colors hover:border-charcoal"
                    >
                      <span>View All Programs</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      href="/contact"
                      onClick={() => setProgramsOpenPath(null)}
                      className="flex w-full items-center justify-between bg-pine px-3.5 py-2 text-xs font-medium text-paper transition-colors hover:bg-pine-hover"
                    >
                      <span>Book 20-Min Intro Call</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Scroll-Linked Precision Caliper Gauge */}
      <CaliperScrollBar />

      {/* Scroll-Safe Mobile Dropdown Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: EASE_MECHANICAL }}
            className="overflow-hidden border-t border-hairline bg-paper shadow-[0_18px_36px_rgba(20,22,21,0.12)] md:hidden"
          >
            <nav
              className="mx-auto max-h-[calc(100dvh-4.25rem)] max-w-6xl overflow-y-auto overscroll-contain px-4 py-4 pb-7"
              aria-label="Mobile Primary"
            >
              {/* Mobile Live Intake Pill */}
              <div className="mb-3 flex items-center gap-2 border border-hairline bg-canvas px-3 py-2 font-mono text-[10px] tracking-wide text-charcoal">
                <span className="h-2 w-2 shrink-0 rounded-full bg-rust" />
                <span>LIVE SMALL-BATCH &amp; 1:1 INTAKE OPEN</span>
              </div>

              {/* Primary Routes */}
              <div className="flex flex-col divide-y divide-hairline/70">
                {NAV_LINKS.map((link) => {
                  const isActive =
                    pathname === link.href ||
                    pathname.startsWith(`${link.href}/`);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpenPath(null)}
                      className={`flex min-h-[46px] items-center justify-between text-[15px] font-medium transition-colors ${
                        isActive
                          ? "text-pine"
                          : "text-charcoal hover:text-pine"
                      }`}
                    >
                      <span>{link.label}</span>
                      <ArrowRight className="h-4 w-4 text-muted" />
                    </Link>
                  );
                })}
              </div>

              {/* Direct Track Shortcuts */}
              <div className="mt-4 border-t border-hairline pt-4">
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                  Direct Track Links
                </p>
                <div className="mt-2 grid gap-1">
                  {TRACKS.map((track) => (
                    <Link
                      key={track.slug}
                      href={`/programs/${track.slug}`}
                      onClick={() => setMobileOpenPath(null)}
                      className="flex min-h-[42px] items-center gap-2.5 rounded-sm px-2 text-xs text-graphite transition-colors active:bg-canvas hover:text-pine"
                    >
                      <span className="font-mono text-[11px] font-semibold text-rust">
                        {track.index}
                      </span>
                      <span className="font-medium text-charcoal">
                        {track.title}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Direct Mentor Contact Strip */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4 font-mono text-[11px] text-graphite">
                <a
                  href={`mailto:${BRAND.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-charcoal"
                >
                  <Mail className="h-3.5 w-3.5 text-rust" />
                  {BRAND.email}
                </a>
                <a
                  href={BRAND.linkedinFounder}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-pine"
                >
                  Mentor LinkedIn ↗
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}