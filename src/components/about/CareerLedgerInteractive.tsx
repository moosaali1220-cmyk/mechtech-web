"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { CAREER_LEDGER } from "@/data/site";
import { EASE_MECHANICAL } from "@/components/Motion";

const MENTEE_TAKEAWAYS: Record<string, string> = {
  "MechTech Careers":
    "Direct access to live redline reviews and small cohorts—no middleman trainers.",
  "University of North Texas (UNT)":
    "Firsthand strategy for shortlisting research labs, pitching professors, and securing funded RA/TA roles in the US.",
  "Force Motors Ltd.":
    "Complete vehicle-level perspective—how GA layouts, modular assemblies, fitment trials, and homologation actually connect.",
  "VE Commercial Vehicles (Volvo Group & Eicher)":
    "Global heavy-truck OEM discipline across plastic trim, sheet metal, lightweighting, and working with international teams.",
  "Anna University · Intent Designs":
    "Empathy for where fresh graduates start—having crossed the exact college-to-industry divide personally.",
};

export default function CareerLedgerInteractive() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const prefersReduced = useReducedMotion();

  return (
    <div className="divide-y divide-hairline border-y border-hairline bg-paper">
      {CAREER_LEDGER.map((entry, idx) => {
        const isExpanded = selectedIndex === idx;
        const takeaway = MENTEE_TAKEAWAYS[entry.company];

        return (
          <div key={`${entry.years}-${entry.company}`}>
            <button
              type="button"
              onClick={() => setSelectedIndex(idx)}
              aria-expanded={isExpanded}
              className={`grid w-full gap-4 px-6 py-6 text-left transition-colors sm:px-8 lg:grid-cols-12 ${
                isExpanded ? "bg-canvas/90" : "hover:bg-canvas/50"
              }`}
            >
              {/* Years & Place */}
              <div className="lg:col-span-3">
                <p
                  className={`font-mono text-xs font-semibold uppercase tracking-wider ${
                    isExpanded ? "text-rust" : "text-muted"
                  }`}
                >
                  {entry.years}
                </p>
                <p className="mt-1 font-mono text-[11px] text-muted">
                  {entry.place}
                </p>
              </div>

              {/* Role & Company */}
              <div className="lg:col-span-8">
                <h3 className="text-lg font-semibold text-charcoal sm:text-xl">
                  {entry.role}
                </h3>
                <p className="mt-0.5 text-sm font-medium text-pine">
                  {entry.company}
                </p>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={
                        prefersReduced ? false : { height: 0, opacity: 0 }
                      }
                      animate={{ height: "auto", opacity: 1 }}
                      exit={
                        prefersReduced ? undefined : { height: 0, opacity: 0 }
                      }
                      transition={{ duration: 0.3, ease: EASE_MECHANICAL }}
                      className="overflow-hidden"
                    >
                      <p className="mt-4 text-sm leading-relaxed text-graphite sm:text-base">
                        {entry.note}
                      </p>
                      {takeaway && (
                        <div className="mt-4 border-l-2 border-pine bg-paper px-4 py-3">
                          <p className="font-mono text-[10px] uppercase tracking-widest text-pine">
                            What this gives you as a mentee
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-charcoal sm:text-sm">
                            {takeaway}
                          </p>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Indicator */}
              <div className="hidden items-start justify-end font-mono text-xs text-muted lg:col-span-1 lg:flex">
                <span>{isExpanded ? "−" : "+"}</span>
              </div>
            </button>
          </div>
        );
      })}
    </div>
  );
}