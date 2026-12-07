"use client";

import { motion, useReducedMotion } from "framer-motion";
import { EASE_MECHANICAL } from "@/components/Motion";

type SectionRuleProps = {
  index: string;
  label: string;
  rightText?: string;
};

export default function SectionRule({
  index,
  label,
  rightText,
}: SectionRuleProps) {
  const prefersReduced = useReducedMotion();

  return (
    <div className="mb-7 sm:mb-9">
      <div className="flex flex-col gap-1 pb-2.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-wider">
          <span className="font-semibold text-rust tabular-nums">{index}</span>
          <span className="text-hairline">{"//"}</span>
          <span className="font-medium text-charcoal">{label}</span>
        </div>

        {rightText && (
          <p className="font-mono text-[11px] text-muted">{rightText}</p>
        )}
      </div>

      <motion.div
        initial={prefersReduced ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.55, ease: EASE_MECHANICAL }}
        style={{ transformOrigin: "0% 50%" }}
        className="h-px w-full bg-hairline"
        aria-hidden="true"
      />
    </div>
  );
}