"use client";

import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type MouseEvent,
  type KeyboardEvent,
} from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValue,
  useMotionTemplate,
  useInView,
  useReducedMotion,
  animate,
} from "framer-motion";

export const EASE_MECHANICAL: [number, number, number, number] = [
  0.22, 1, 0.36, 1,
];

export function CaliperScrollBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX, transformOrigin: "0% 50%" }}
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-pine via-pine to-rust"
      aria-hidden="true"
    />
  );
}

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
};

export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 14,
}: RevealProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.52,
        delay,
        ease: EASE_MECHANICAL,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

type LineRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

export function LineReveal({
  children,
  className = "",
  delay = 0,
}: LineRevealProps) {
  const prefersReduced = useReducedMotion();

  return (
    <span className={`block overflow-hidden ${className}`}>
      <motion.span
        className="block"
        initial={prefersReduced ? false : { y: "105%", opacity: 0 }}
        animate={{ y: "0%", opacity: 1 }}
        transition={{
          duration: 0.62,
          delay,
          ease: EASE_MECHANICAL,
        }}
      >
        {children}
      </motion.span>
    </span>
  );
}

type StaggerGroupProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

export function StaggerGroup({
  children,
  className = "",
  delay = 0,
}: StaggerGroupProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            delayChildren: delay,
            staggerChildren: 0.08,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      variants={
        prefersReduced
          ? undefined
          : {
              hidden: { opacity: 0, y: 16 },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.48, ease: EASE_MECHANICAL },
              },
            }
      }
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function MagneticAction({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 280, damping: 20 });
  const springY = useSpring(y, { stiffness: 280, damping: 20 });

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    if (prefersReduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    x.set(offsetX * 0.16);
    y.set(offsetY * 0.22);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={prefersReduced ? undefined : { x: springX, y: springY }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

export function AnimatedMetric({
  value,
  suffix = "",
}: {
  value: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState(prefersReduced ? value : 0);

  useEffect(() => {
    if (!inView || prefersReduced) {
      setDisplay(value);
      return;
    }

    const controls = animate(0, value, {
      duration: 1.1,
      ease: EASE_MECHANICAL,
      onUpdate(latest) {
        setDisplay(Math.round(latest));
      },
    });

    return () => controls.stop();
  }, [inView, value, prefersReduced]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}

export function ParallaxLayer({
  children,
  className = "",
  offset = 24,
}: {
  children: ReactNode;
  className?: string;
  offset?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={prefersReduced ? undefined : { y }}>
        {children}
      </motion.div>
    </div>
  );
}

const INSPECTION_NODES = [
  {
    id: "01",
    shortLabel: "Wall & Draft",
    label: "Wall & Draft Check",
    spec: "2.4 mm nominal · 2.5° pull",
    note: "Prevents sink marks opposite B-side ribs and ensures clean core ejection.",
    cx: 175,
    cy: 112,
  },
  {
    id: "02",
    shortLabel: "3-2-1 Datum",
    label: "3-2-1 Datum Scheme",
    spec: "Datum A: 3 pads · Pos 0.30 mm",
    note: "Locks six degrees of freedom using actual vehicle mounting locators.",
    cx: 274,
    cy: 198,
  },
  {
    id: "03",
    shortLabel: "RSS Stack-Up",
    label: "RSS Stack-Up Gate",
    spec: "Gap 3.5 ± 0.45 mm · Cpk 1.33",
    note: "Verifies flushness across adjacent trim panels before tooling release.",
    cx: 152,
    cy: 222,
  },
];

export function HeroCadSchematic() {
  const [activeNode, setActiveNode] = useState(0);
  const [coords, setCoords] = useState({ x: "142.0", y: "088.5" });
  const prefersReduced = useReducedMotion();

  const mouseX = useMotionValue(190);
  const mouseY = useMotionValue(165);
  const spotlight = useMotionTemplate`radial-gradient(240px circle at ${mouseX}px ${mouseY}px, rgba(27, 67, 50, 0.08), transparent 75%)`;

  function handlePointerMove(e: MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;
    mouseX.set(relX);
    mouseY.set(relY);
    setCoords({
      x: ((relX / rect.width) * 280).toFixed(1).padStart(5, "0"),
      y: ((relY / rect.height) * 210).toFixed(1).padStart(5, "0"),
    });
  }

  function handleNodeKeyDown(e: KeyboardEvent<SVGGElement>, index: number) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setActiveNode(index);
    }
  }

  const current = INSPECTION_NODES[activeNode];

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, delay: 0.15, ease: EASE_MECHANICAL }}
      onMouseMove={handlePointerMove}
      className="relative overflow-hidden border border-hairline bg-paper"
    >
      {/* Interactive Cursor Spotlight */}
      <motion.div
        style={prefersReduced ? undefined : { background: spotlight }}
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      />

      {/* Top Engineering Title Block */}
      <div className="flex items-center justify-between border-b border-hairline bg-canvas/80 px-4 py-2.5 font-mono text-[11px] text-graphite">
        <span className="flex items-center gap-2 font-medium text-charcoal">
          <span className="inline-block h-2 w-2 rounded-full bg-pine" />
          DWG // OEM-GATE-04
        </span>
        <span className="tabular-nums text-muted">
          X:{coords.x} Y:{coords.y} MM
        </span>
      </div>

      {/* Interactive SVG Technical Assembly */}
      <div className="relative px-3 pt-3 pb-2 sm:px-4 sm:pt-4">
        <svg
          viewBox="0 0 380 310"
          className="h-auto w-full select-none"
          role="img"
          aria-label="Interactive mechanical engineering datum and tolerance diagram"
        >
          <defs>
            <pattern
              id="cad-subgrid"
              width="19"
              height="19"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 19 0 L 0 0 0 19"
                fill="none"
                stroke="#141615"
                strokeOpacity="0.06"
                strokeWidth="0.75"
              />
            </pattern>
          </defs>
          <rect
            x="10"
            y="10"
            width="360"
            height="290"
            fill="url(#cad-subgrid)"
          />

          {/* Centerlines */}
          <line
            x1="190"
            y1="22"
            x2="190"
            y2="288"
            stroke="#B5441C"
            strokeOpacity="0.35"
            strokeWidth="1"
            strokeDasharray="6 4 2 4"
          />
          <line
            x1="28"
            y1="165"
            x2="352"
            y2="165"
            stroke="#B5441C"
            strokeOpacity="0.35"
            strokeWidth="1"
            strokeDasharray="6 4 2 4"
          />

          {/* Slow Rotating Pitch Circle */}
          <motion.g
            style={{ transformOrigin: "190px 165px" }}
            animate={prefersReduced ? undefined : { rotate: 360 }}
            transition={{ duration: 48, repeat: Infinity, ease: "linear" }}
          >
            <circle
              cx="190"
              cy="165"
              r="104"
              fill="none"
              stroke="#1B4332"
              strokeOpacity="0.28"
              strokeWidth="1.2"
              strokeDasharray="8 6"
            />
          </motion.g>

          {/* Counter-Rotating Inner Tolerance Zone */}
          <motion.g
            style={{ transformOrigin: "190px 165px" }}
            animate={prefersReduced ? undefined : { rotate: -360 }}
            transition={{ duration: 34, repeat: Infinity, ease: "linear" }}
          >
            <circle
              cx="190"
              cy="165"
              r="68"
              fill="none"
              stroke="#141615"
              strokeOpacity="0.22"
              strokeWidth="1"
              strokeDasharray="3 5"
            />
          </motion.g>

          {/* Structural Bracket Profile */}
          <motion.path
            d="M 108 112 L 245 112 L 274 142 L 274 222 L 136 222 L 108 192 Z"
            fill="#1B4332"
            fillOpacity="0.06"
            stroke="#141615"
            strokeWidth="1.6"
            initial={prefersReduced ? false : { pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.1, ease: EASE_MECHANICAL }}
          />

          {/* Inner Rib & Datum Bosses */}
          <circle
            cx="190"
            cy="165"
            r="30"
            fill="#FAF9F5"
            stroke="#141615"
            strokeWidth="1.5"
          />
          <circle
            cx="190"
            cy="165"
            r="14"
            fill="none"
            stroke="#1B4332"
            strokeWidth="1.4"
          />
          <line
            x1="136"
            y1="142"
            x2="245"
            y2="142"
            stroke="#141615"
            strokeOpacity="0.4"
            strokeWidth="1"
          />

          {/* Dimension Extension Lines */}
          <line
            x1="108"
            y1="82"
            x2="108"
            y2="106"
            stroke="#4A4E4C"
            strokeWidth="0.9"
          />
          <line
            x1="274"
            y1="82"
            x2="274"
            y2="136"
            stroke="#4A4E4C"
            strokeWidth="0.9"
          />
          <line
            x1="108"
            y1="88"
            x2="274"
            y2="88"
            stroke="#4A4E4C"
            strokeWidth="0.9"
          />
          <rect x="157" y="79" width="66" height="17" fill="#FAF9F5" />
          <text
            x="190"
            y="91"
            textAnchor="middle"
            className="fill-charcoal font-mono text-[9.5px]"
          >
            166.0 ±0.15
          </text>

          {/* Datum Flag A (Clear of Node 02) */}
          <g transform="translate(310, 155)">
            <line
              x1="-36"
              y1="10"
              x2="0"
              y2="10"
              stroke="#141615"
              strokeWidth="1.2"
            />
            <polygon points="-36,6 -29,10 -36,14" fill="#141615" />
            <rect
              x="0"
              y="0"
              width="20"
              height="20"
              fill="#FAF9F5"
              stroke="#141615"
              strokeWidth="1.2"
            />
            <text
              x="10"
              y="14"
              textAnchor="middle"
              className="fill-charcoal font-mono text-[10px] font-semibold"
            >
              A
            </text>
          </g>

          {/* Interactive Inspection Nodes with 48px-equivalent Touch Hit Areas */}
          {INSPECTION_NODES.map((node, index) => {
            const isSelected = activeNode === index;
            return (
              <g
                key={node.id}
                role="button"
                tabIndex={0}
                aria-label={`Inspect ${node.label}`}
                onClick={() => setActiveNode(index)}
                onKeyDown={(e) => handleNodeKeyDown(e, index)}
                className="cursor-pointer focus:outline-none"
              >
                {/* Enlarged invisible thumb-tap target */}
                <circle cx={node.cx} cy={node.cy} r="24" fill="transparent" />

                {isSelected && !prefersReduced && (
                  <motion.circle
                    cx={node.cx}
                    cy={node.cy}
                    r="16"
                    fill="none"
                    stroke="#B5441C"
                    strokeWidth="1.2"
                    initial={{ scale: 0.7, opacity: 0.9 }}
                    animate={{ scale: 1.35, opacity: 0 }}
                    transition={{
                      duration: 1.4,
                      repeat: Infinity,
                      ease: "easeOut",
                    }}
                  />
                )}
                <circle
                  cx={node.cx}
                  cy={node.cy}
                  r="10"
                  fill={isSelected ? "#B5441C" : "#1B4332"}
                  stroke="#FAF9F5"
                  strokeWidth="2"
                />
                <text
                  x={node.cx}
                  y={node.cy + 3.5}
                  textAnchor="middle"
                  className="fill-paper font-mono text-[9px] font-semibold"
                >
                  {node.id}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Touch-Friendly Two-Line Node Selector Tabs */}
      <div className="grid grid-cols-3 border-t border-hairline bg-canvas/70">
        {INSPECTION_NODES.map((node, index) => {
          const isSelected = activeNode === index;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setActiveNode(index)}
              className={`relative min-h-[52px] px-2.5 py-2.5 text-left transition-colors sm:px-3 ${
                index > 0 ? "border-l border-hairline" : ""
              } ${
                isSelected
                  ? "bg-paper text-charcoal"
                  : "text-graphite hover:text-charcoal"
              }`}
            >
              {isSelected && (
                <motion.span
                  layoutId="schematic-active-bar"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute inset-x-0 top-0 h-[2px] bg-rust"
                />
              )}
              <span className="block font-mono text-[10px] font-semibold text-rust">
                CHECK {node.id}
              </span>
              <span className="mt-0.5 block truncate text-[11px] font-medium sm:text-xs">
                {node.shortLabel}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Node Readout */}
      <div className="border-t border-hairline bg-paper px-4 py-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-charcoal">{current.label}</p>
          <span className="font-mono text-[11px] text-pine">{current.spec}</span>
        </div>
        <p className="mt-1.5 text-xs leading-relaxed text-graphite">
          {current.note}
        </p>
      </div>
    </motion.div>
  );
}