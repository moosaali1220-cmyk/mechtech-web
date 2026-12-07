"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Compass } from "lucide-react";
import { TRACKS } from "@/data/site";
import { EASE_MECHANICAL } from "@/components/Motion";

const STAGES = [
  { id: "student", label: "Final-Year / Diploma Student" },
  { id: "fresher", label: "Fresh Graduate (0–1 Yr)" },
  { id: "working", label: "Working Engineer (1–4 Yrs)" },
] as const;

const GOALS = [
  { id: "design", label: "Crack OEM / Tier-1 Design Roles" },
  { id: "cad", label: "Fix Weak CAD Modeling Habits" },
  { id: "mfg", label: "Learn Plastics, Sheet Metal & Composites" },
  { id: "gdt", label: "Master GD&T, Stack-Ups & Release Docs" },
  { id: "ms", label: "Plan US MS & Funded Research Labs" },
] as const;

type StageId = (typeof STAGES)[number]["id"];
type GoalId = (typeof GOALS)[number]["id"];

const GOAL_TO_SLUG: Record<GoalId, string> = {
  design: "mechanical-product-design",
  cad: "cad-engineering-workflows",
  mfg: "manufacturing-and-materials",
  gdt: "gdt-validation-quality",
  ms: "ms-and-global-career-advisory",
};

const STAGE_NOTES: Record<StageId, string> = {
  student:
    "Starting before graduation gives you time to replace generic college exercises with one clean, interview-defensible OEM assembly.",
  fresher:
    "Hiring managers expect you to talk through draft angles, datums, and manufacturing trade-offs—not just show renders.",
  working:
    "With shop-floor or junior experience behind you, we skip basics and focus directly on OEM gate-review depth or targeted global positioning.",
};

export default function TrackRecommender() {
  const [stage, setStage] = useState<StageId>("fresher");
  const [goal, setGoal] = useState<GoalId>("design");
  const prefersReduced = useReducedMotion();

  const recommended =
    TRACKS.find((t) => t.slug === GOAL_TO_SLUG[goal]) ?? TRACKS[0];

  return (
    <div className="border border-hairline bg-paper">
      <div className="flex items-center justify-between border-b border-hairline bg-stone/60 px-6 py-3.5">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-charcoal">
          <Compass className="h-3.5 w-3.5 text-rust" />
          <span>Track Finder</span>
        </div>
        <span className="font-mono text-[11px] text-muted">
          2 inputs · Instant match
        </span>
      </div>

      <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12">
        {/* Controls */}
        <div className="space-y-6 lg:col-span-7">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-muted">
              1. Where are you right now?
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {STAGES.map((item) => {
                const active = stage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setStage(item.id)}
                    className={`border px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm ${
                      active
                        ? "border-charcoal bg-charcoal text-paper"
                        : "border-hairline bg-canvas text-graphite hover:border-charcoal/50 hover:text-charcoal"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-muted">
              2. What do you need most next?
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {GOALS.map((item) => {
                const active = goal === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setGoal(item.id)}
                    className={`border px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm ${
                      active
                        ? "border-pine bg-pine text-paper"
                        : "border-hairline bg-canvas text-graphite hover:border-pine/50 hover:text-charcoal"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Live Recommendation */}
        <div className="flex flex-col justify-between border border-hairline bg-canvas p-6 lg:col-span-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${stage}-${goal}`}
              initial={prefersReduced ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.22, ease: EASE_MECHANICAL }}
            >
              <p className="font-mono text-[11px] uppercase tracking-widest text-rust">
                Recommended Starting Track · {recommended.index}
              </p>
              <h3 className="mt-2 text-xl font-semibold text-charcoal">
                {recommended.title}
              </h3>
              <p className="mt-1 font-mono text-xs text-pine">
                {recommended.duration} · {recommended.format}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-graphite">
                {STAGE_NOTES[stage]}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-hairline pt-4">
            <Link
              href={`/programs/${recommended.slug}`}
              className="inline-flex items-center gap-1.5 rounded-sm bg-pine px-4 py-2 text-xs font-medium text-paper transition-colors hover:bg-pine-hover sm:text-sm"
            >
              Open Syllabus
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href={`/contact?track=${recommended.slug}`}
              className="inline-flex items-center gap-1 text-xs font-medium text-charcoal underline underline-offset-4 hover:text-pine sm:text-sm"
            >
              Ask Sameer about this
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}