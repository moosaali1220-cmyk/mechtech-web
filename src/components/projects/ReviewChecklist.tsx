"use client";

import { useState } from "react";
import { Check, AlertCircle } from "lucide-react";

const REVIEW_GATES = [
  {
    id: "tree",
    code: "CHK-01",
    label: "Parametric Tree Resilience",
    failSymptom:
      "Changing a hard-point mounting coordinate by 3 mm breaks downstream fillets and sketches.",
    passStandard:
      "Master-section driven geometry with clean Boolean bodies, named inputs, and zero dangling references.",
  },
  {
    id: "draft",
    code: "CHK-02",
    label: "Tooling Pull Direction & Draft Verification",
    failSymptom:
      "Vertical 0° walls or accidental undercuts that force expensive mechanical sliders into the mould.",
    passStandard:
      "Verified draft color map (nominal 2° on textured faces, ≥0.5° on ribs) aligned to core/cavity split.",
  },
  {
    id: "wall",
    code: "CHK-03",
    label: "Wall Uniformity & Sink Prevention",
    failSymptom:
      "Thick bosses or ribs exceeding 80% of nominal wall thickness causing visible sink marks on A-surfaces.",
    passStandard:
      "Consistent nominal wall, ribs capped at 50–60% wall thickness, and cored-out bosses with proper radii.",
  },
  {
    id: "datum",
    code: "CHK-04",
    label: "Functional 3-2-1 Datum Strategy",
    failSymptom:
      "Datums assigned arbitrarily to non-mating cosmetic faces or over-constraining duplicate holes.",
    passStandard:
      "Primary Datum A on seating plane, Datum B on locating hole, Datum C on slot—matching fixture clamping.",
  },
  {
    id: "access",
    code: "CHK-05",
    label: "Assembly & Tooling Access Clearance",
    failSymptom:
      "Fasteners placed in pockets a standard socket or nutrunner cannot reach on the assembly line.",
    passStandard:
      "Checked tool-approach envelope, ergonomic insertion path, and minimum clearance to adjacent harnesses.",
  },
];

export default function ReviewChecklist() {
  const [checked, setChecked] = useState<string[]>(["tree", "draft"]);

  const toggle = (id: string) => {
    setChecked((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const allPassed = checked.length === REVIEW_GATES.length;

  return (
    <div className="border border-hairline bg-paper">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline bg-stone/60 px-6 py-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-charcoal">
            OEM Gate-Review Self-Audit
          </p>
          <p className="mt-0.5 text-xs text-graphite">
            Tick the checks your current portfolio CAD files can genuinely pass
            live in an interview.
          </p>
        </div>
        <div
          className={`border px-3 py-1 font-mono text-xs ${
            allPassed
              ? "border-pine bg-pine text-paper"
              : "border-hairline bg-paper text-charcoal"
          }`}
        >
          {checked.length} / {REVIEW_GATES.length} VERIFIED
        </div>
      </div>

      <div className="divide-y divide-hairline">
        {REVIEW_GATES.map((gate) => {
          const isChecked = checked.includes(gate.id);
          return (
            <button
              key={gate.id}
              type="button"
              onClick={() => toggle(gate.id)}
              className="grid w-full gap-4 px-6 py-5 text-left transition-colors hover:bg-canvas/70 sm:grid-cols-12"
            >
              <div className="flex items-start gap-3 sm:col-span-4">
                <span
                  className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border transition-colors ${
                    isChecked
                      ? "border-pine bg-pine text-paper"
                      : "border-charcoal/30 bg-paper"
                  }`}
                >
                  {isChecked && <Check className="h-3.5 w-3.5" />}
                </span>
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-rust">
                    {gate.code}
                  </span>
                  <p className="text-sm font-semibold text-charcoal">
                    {gate.label}
                  </p>
                </div>
              </div>

              <div className="text-xs leading-relaxed text-muted sm:col-span-4">
                <span className="font-mono uppercase tracking-wider text-rust/90">
                  Typical Reject:{" "}
                </span>
                {gate.failSymptom}
              </div>

              <div className="text-xs leading-relaxed text-charcoal sm:col-span-4">
                <span className="font-mono uppercase tracking-wider text-pine">
                  OEM Release:{" "}
                </span>
                {gate.passStandard}
              </div>
            </button>
          );
        })}
      </div>

      {!allPassed && (
        <div className="flex items-center gap-2.5 border-t border-hairline bg-canvas px-6 py-4 text-xs text-graphite">
          <AlertCircle className="h-4 w-4 shrink-0 text-rust" />
          <span>
            Missing even two of these checks is why strong academic profiles get
            screened out during technical CAD rounds. Every MechTech project is
            redlined against all five.
          </span>
        </div>
      )}
    </div>
  );
}