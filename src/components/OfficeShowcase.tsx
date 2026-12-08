import Image from "next/image";
import officePhoto from "@/assets/mechtech-office.jpg";
import { Reveal } from "@/components/Motion";

type OfficeShowcaseProps = {
  compact?: boolean;
};

export default function OfficeShowcase({
  compact = false,
}: OfficeShowcaseProps) {
  return (
    <Reveal delay={0.06}>
      <figure className="relative border border-hairline bg-paper p-3.5 sm:p-5">
        {/* Drafting Corner Ticks */}
        <span
          className="pointer-events-none absolute top-2 left-2 h-2.5 w-2.5 border-t border-l border-charcoal/40"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute top-2 right-2 h-2.5 w-2.5 border-t border-r border-charcoal/40"
          aria-hidden="true"
        />

        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-2.5 font-mono text-[10px] uppercase tracking-wider text-muted sm:text-[11px]">
          <span>STUDIO {"//"} MECHTECH CENTRE</span>
          <span className="text-pine">Mentorship &amp; Advisory Desk</span>
        </div>

        <div
          className={`relative mt-3.5 overflow-hidden border border-hairline bg-stone/50 ${
            compact ? "aspect-[16/10]" : "aspect-[16/10] sm:aspect-[16/9]"
          }`}
        >
          <Image
            src={officePhoto}
            alt="MechTech Careers and Technology Centre office workspace and consultation room"
            fill
            unoptimized
            sizes={
              compact
                ? "(max-width: 1024px) 100vw, 35vw"
                : "(max-width: 1024px) 100vw, 60vw"
            }
            className="object-cover object-center transition-transform duration-500 hover:scale-[1.02]"
          />
        </div>

        <figcaption className="mt-3.5 flex flex-col justify-between gap-1.5 text-xs text-graphite sm:flex-row sm:items-center">
          <span className="font-medium text-charcoal">
            MechTech Careers &amp; Technology Centre
          </span>
          <span className="font-mono text-[11px] text-muted">
            1:1 Design Reviews · Career Strategy · Live Online Worldwide
          </span>
        </figcaption>
      </figure>
    </Reveal>
  );
}