"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { BRAND } from "@/data/site";
import { Reveal } from "@/components/Motion";

export default function PortraitCard() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <Reveal delay={0.08}>
      <aside className="relative border border-hairline bg-paper p-4 sm:p-6">
        {/* Drafting Corner Registration Ticks */}
        <span
          className="pointer-events-none absolute top-2 left-2 h-2.5 w-2.5 border-t border-l border-charcoal/40"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute top-2 right-2 h-2.5 w-2.5 border-t border-r border-charcoal/40"
          aria-hidden="true"
        />

        <div className="flex items-center justify-between border-b border-hairline pb-3 font-mono text-[11px] uppercase tracking-wider text-muted">
          <span>Principal Mentor</span>
          <span className="text-pine">10+ Yrs OEM &amp; R&amp;D</span>
        </div>

        {/* Portrait Frame with Tuned Headshot Crop */}
        <div className="relative mt-4 aspect-[5/4] overflow-hidden border border-hairline bg-stone/50">
          {!imgFailed ? (
            <Image
              src="/images/sameer-abass.jpg"
              alt="Sameer Abass, Founder and Principal Mentor at MechTech Careers"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              onError={() => setImgFailed(true)}
              className="object-cover object-[50%_16%]"
            />
          ) : (
            <div className="flex h-full w-full flex-col justify-between bg-canvas p-5 sm:p-6">
              <div className="flex items-center justify-between font-mono text-[10px] text-muted sm:text-[11px]">
                <span>ID {"//"} MENTOR-01</span>
                <span>PUNE · GREENSBORO · DENTON</span>
              </div>
              <div className="my-auto flex items-center gap-3.5 sm:gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center border border-charcoal bg-pine font-serif text-xl italic text-paper sm:h-16 sm:w-16 sm:text-2xl">
                  SA
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-rust sm:text-[11px]">
                    Verified Industry Practitioner
                  </p>
                  <p className="mt-1 text-base font-semibold text-charcoal">
                    {BRAND.founder}
                  </p>
                  <p className="text-xs text-graphite">
                    M.Eng. Mechanical Engineering (UNT)
                  </p>
                </div>
              </div>
              <div className="border-t border-hairline pt-2.5 font-mono text-[10px] text-muted">
                VOLVO GROUP / VECV · FORCE MOTORS · NASA MUREP LAB
              </div>
            </div>
          )}
        </div>

        {/* Credentials Summary */}
        <div className="mt-4 sm:mt-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-lg font-semibold text-charcoal">
              {BRAND.founder}
            </h3>
            <span className="font-mono text-[11px] text-muted">
              M.Eng. · B.E. Auto
            </span>
          </div>

          <ul className="mt-3.5 space-y-2.5 border-t border-hairline pt-3.5 text-xs leading-relaxed text-graphite">
            <li className="flex items-start gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-pine" />
              <span>
                <strong className="font-medium text-charcoal">
                  Volvo Group / VECV (India &amp; USA):
                </strong>{" "}
                Heavy-truck plastic trim &amp; sheet-metal design
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-pine" />
              <span>
                <strong className="font-medium text-charcoal">
                  Force Motors (Project T1N):
                </strong>{" "}
                Full-vehicle system ownership &amp; homologation
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-rust" />
              <span>
                <strong className="font-medium text-charcoal">
                  UNT NASA MUREP Research:
                </strong>{" "}
                Composites fabrication &amp; lifecycle assessment
              </span>
            </li>
          </ul>

          <div className="mt-5 flex items-center justify-between border-t border-hairline pt-3.5">
            <Link
              href="/about"
              className="inline-flex min-h-[36px] items-center gap-1 font-mono text-xs font-medium text-pine hover:underline"
            >
              Full Career Ledger
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <a
              href={BRAND.linkedinFounder}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[36px] items-center font-mono text-xs text-graphite hover:text-charcoal"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>
      </aside>
    </Reveal>
  );
}