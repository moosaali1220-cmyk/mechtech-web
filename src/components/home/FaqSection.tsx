"use client";

import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";
import { FAQS } from "@/data/site";
import { EASE_MECHANICAL } from "@/components/Motion";

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const prefersReduced = useReducedMotion();

  return (
    <div className="divide-y divide-hairline border-y border-hairline bg-paper">
      {FAQS.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex min-h-[56px] w-full items-center justify-between gap-3 px-4 py-4 text-left transition-colors active:bg-canvas sm:px-7 sm:py-5 hover:bg-canvas/70"
            >
              <div className="flex items-baseline gap-3 sm:gap-3.5">
                <span className="shrink-0 font-mono text-xs text-rust tabular-nums">
                  0{idx + 1}
                </span>
                <span className="text-sm font-semibold leading-snug text-charcoal sm:text-base">
                  {item.question}
                </span>
              </div>
              <motion.span
                animate={{ rotate: isOpen ? 45 : 0 }}
                transition={{ duration: 0.22, ease: EASE_MECHANICAL }}
                className="shrink-0 text-graphite"
              >
                <Plus className="h-4 w-4" />
              </motion.span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={prefersReduced ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={prefersReduced ? undefined : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: EASE_MECHANICAL }}
                  className="overflow-hidden"
                >
                  <p className="px-4 pb-5 text-sm leading-relaxed text-graphite sm:px-7 sm:pb-6 sm:pl-14 sm:text-[15px]">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}