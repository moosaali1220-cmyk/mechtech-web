"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, ChevronDown } from "lucide-react";
import { TRACKS, type TrackItem } from "@/data/site";
import { EASE_MECHANICAL } from "@/components/Motion";

function TrackSpecContent({ track }: { track: TrackItem }) {
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-4 font-mono text-xs">
        <span className="font-semibold text-rust">
          TRACK {track.index} {"//"} {track.duration}
        </span>
        <span className="text-muted">{track.format}</span>
      </div>

      <h3 className="mt-5 text-lg font-semibold text-charcoal sm:text-2xl">
        {track.title}
      </h3>

      <p className="mt-3 text-sm leading-relaxed text-graphite sm:text-[15px]">
        {track.summary}
      </p>

      {/* Outcomes */}
      <div className="mt-6">
        <p className="font-mono text-[11px] uppercase tracking-wider text-pine">
          What You Build &amp; Defend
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

      {/* Tools & Actions */}
      <div className="mt-6 border-t border-hairline pt-5">
        <div className="flex flex-wrap gap-1.5">
          {track.tools.map((tool) => (
            <span
              key={tool}
              className="border border-hairline bg-canvas px-2.5 py-1 font-mono text-[11px] text-graphite"
            >
              {tool}
            </span>
          ))}
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
          <Link
            href={`/programs/${track.slug}`}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-sm bg-pine px-4 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-pine-hover sm:w-auto"
          >
            Inspect Full Syllabus
            <ArrowUpRight className="h-4 w-4" />
          </Link>
          <Link
            href={`/contact?track=${track.slug}`}
            className="inline-flex min-h-[40px] items-center justify-center text-sm font-medium text-charcoal underline underline-offset-4 hover:text-pine sm:justify-start"
          >
            Book intro call for Track {track.index}
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function TrackLedger() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileOpenIndex, setMobileOpenIndex] = useState<number | null>(0);
  const prefersReduced = useReducedMotion();
  const activeTrack = TRACKS[activeIndex];

  return (
    <>
      {/* Mobile & Tablet Inline Accordion (< lg) */}
      <div className="divide-y divide-hairline border border-hairline bg-paper lg:hidden">
        {TRACKS.map((track, idx) => {
          const isOpen = mobileOpenIndex === idx;
          return (
            <div key={track.slug}>
              <button
                type="button"
                onClick={() => setMobileOpenIndex(isOpen ? null : idx)}
                aria-expanded={isOpen}
                className={`relative flex w-full items-start justify-between gap-3 px-4 py-4 text-left transition-colors sm:px-6 ${
                  isOpen ? "bg-canvas" : "hover:bg-canvas/50"
                }`}
              >
                {isOpen && (
                  <span
                    className="absolute inset-y-0 left-0 w-[3px] bg-pine"
                    aria-hidden="true"
                  />
                )}

                <div className="flex items-start gap-3">
                  <span
                    className={`mt-0.5 font-mono text-xs font-semibold tabular-nums ${
                      isOpen ? "text-rust" : "text-muted"
                    }`}
                  >
                    {track.index}
                  </span>
                  <div>
                    <p
                      className={`text-sm font-semibold sm:text-[15px] ${
                        isOpen ? "text-charcoal" : "text-graphite"
                      }`}
                    >
                      {track.title}
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-muted">
                      {track.duration} · {track.format}
                    </p>
                  </div>
                </div>

                <ChevronDown
                  className={`mt-1 h-4 w-4 shrink-0 text-graphite transition-transform duration-200 ${
                    isOpen ? "rotate-180 text-pine" : ""
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={prefersReduced ? false : { height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={
                      prefersReduced ? undefined : { height: 0, opacity: 0 }
                    }
                    transition={{ duration: 0.28, ease: EASE_MECHANICAL }}
                    className="overflow-hidden border-t border-hairline bg-paper"
                  >
                    <div className="p-5 sm:p-6">
                      <TrackSpecContent track={track} />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* Desktop Split-Screen Track Inspector (lg+) */}
      <div className="hidden border border-hairline bg-paper lg:grid lg:grid-cols-12">
        {/* Left Selector Rail */}
        <div className="divide-y divide-hairline border-r border-hairline lg:col-span-5">
          {TRACKS.map((track, idx) => {
            const isSelected = activeIndex === idx;
            return (
              <button
                key={track.slug}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`relative flex w-full items-start gap-3.5 px-6 py-4 text-left transition-colors ${
                  isSelected ? "bg-canvas" : "hover:bg-canvas/50"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="track-ledger-indicator"
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 32,
                    }}
                    className="absolute inset-y-0 left-0 w-[3px] bg-pine"
                  />
                )}

                <span
                  className={`mt-0.5 font-mono text-xs font-semibold tabular-nums ${
                    isSelected ? "text-rust" : "text-muted"
                  }`}
                >
                  {track.index}
                </span>

                <div className="min-w-0 flex-1">
                  <p
                    className={`text-[15px] font-semibold ${
                      isSelected ? "text-charcoal" : "text-graphite"
                    }`}
                  >
                    {track.title}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-muted">
                    {track.duration} · {track.format}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Specification Sheet */}
        <div className="p-8 lg:col-span-7">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTrack.slug}
              initial={prefersReduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.24, ease: EASE_MECHANICAL }}
            >
              <TrackSpecContent track={activeTrack} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </>
  );
}