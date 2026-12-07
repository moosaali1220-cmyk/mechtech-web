"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { FIELD_NOTES } from "@/data/site";
import { EASE_MECHANICAL } from "@/components/Motion";

const TOPICS = ["All", ...Array.from(new Set(FIELD_NOTES.map((n) => n.topic)))];

export default function NotesExplorer() {
  const [activeTopic, setActiveTopic] = useState("All");
  const prefersReduced = useReducedMotion();

  const filtered =
    activeTopic === "All"
      ? FIELD_NOTES
      : FIELD_NOTES.filter((note) => note.topic === activeTopic);

  return (
    <div>
      {/* Topic Filter Bar */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-hairline pb-5">
        <div className="flex flex-wrap gap-2">
          {TOPICS.map((topic) => {
            const isSelected = activeTopic === topic;
            return (
              <button
                key={topic}
                type="button"
                onClick={() => setActiveTopic(topic)}
                className={`border px-3.5 py-1.5 font-mono text-xs uppercase tracking-wider transition-colors ${
                  isSelected
                    ? "border-charcoal bg-charcoal text-paper"
                    : "border-hairline bg-paper text-graphite hover:border-charcoal/50 hover:text-charcoal"
                }`}
              >
                {topic}
              </button>
            );
          })}
        </div>
        <span className="font-mono text-xs text-muted">
          Showing {filtered.length} of {FIELD_NOTES.length} notes
        </span>
      </div>

      {/* Editorial Ledger List */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTopic}
          initial={prefersReduced ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
          transition={{ duration: 0.25, ease: EASE_MECHANICAL }}
          className="divide-y divide-hairline border-y border-hairline bg-paper"
        >
          {filtered.map((note, idx) => (
            <Link
              key={note.slug}
              href={`/notes/${note.slug}`}
              className="group grid gap-4 px-6 py-7 transition-colors hover:bg-canvas/80 sm:px-8 lg:grid-cols-12 lg:items-start"
            >
              {/* Left Meta */}
              <div className="flex items-center gap-4 font-mono text-xs text-muted lg:col-span-3 lg:flex-col lg:items-start lg:gap-1.5">
                <span className="text-rust">
                  FN-0{idx + 1} · {note.date}
                </span>
                <span className="uppercase tracking-wider text-pine">
                  {note.topic}
                </span>
                <span>{note.readTime}</span>
              </div>

              {/* Center Title & Excerpt */}
              <div className="lg:col-span-7">
                <h2 className="text-xl font-semibold leading-snug text-charcoal transition-colors group-hover:text-pine sm:text-2xl">
                  {note.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-graphite sm:text-base">
                  {note.excerpt}
                </p>
              </div>

              {/* Right Link Cue */}
              <div className="flex items-center lg:col-span-2 lg:justify-end">
                <span className="inline-flex items-center gap-1 font-mono text-xs font-medium uppercase tracking-wider text-charcoal group-hover:text-pine">
                  Read Note
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}