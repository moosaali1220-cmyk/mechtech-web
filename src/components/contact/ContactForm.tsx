"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { TRACKS, BRAND } from "@/data/site";

const STAGES = [
  "Final-Year Engineering Student",
  "Diploma Holder",
  "Fresh Graduate (0–1 Yr)",
  "Working Mechanical Engineer (1–4 Yrs)",
  "Planning US MS / Funded Research",
];

const CAD_OPTIONS = [
  "CATIA V5",
  "SolidWorks",
  "Siemens NX",
  "PTC Creo",
  "AutoCAD / Beginner",
  "Not focused on CAD (MS / Career Advisory)",
];

export default function ContactForm() {
  const searchParams = useSearchParams();
  const preselectedTrack = searchParams.get("track");
  const validInitialTrack = TRACKS.some((t) => t.slug === preselectedTrack)
    ? (preselectedTrack as string)
    : "not-sure";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [stage, setStage] = useState(STAGES[0]);
  const [track, setTrack] = useState(validInitialTrack);
  const [cadTool, setCadTool] = useState(CAD_OPTIONS[0]);
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // Honeypot

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          stage,
          track,
          cadTool,
          message,
          website,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Could not submit your inquiry.");
        setSubmitting(false);
        return;
      }

      setSubmitted(true);
    } catch {
      setError(
        `Network error. Please try again or email ${BRAND.email} directly.`
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="border border-pine/40 bg-paper p-8 sm:p-10">
        <div className="flex items-center gap-3 text-pine">
          <CheckCircle2 className="h-6 w-6" />
          <span className="font-mono text-xs uppercase tracking-widest">
            Note Received
          </span>
        </div>
        <h2 className="mt-4 text-2xl font-semibold text-charcoal">
          Thanks, {name}. Your request is with {BRAND.founder}.
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-graphite">
          Every inquiry is read personally—expect a direct email within 24–48
          hours with time options for your 20-minute intro call. Check your
          inbox (and spam folder just in case) at{" "}
          <span className="font-medium text-charcoal">{email}</span>.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setMessage("");
          }}
          className="mt-6 border border-charcoal/25 px-4 py-2 text-xs font-medium text-charcoal hover:border-charcoal"
        >
          Send another inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-hairline bg-paper p-6 sm:p-8"
      noValidate
    >
      <div className="border-b border-hairline pb-4">
        <p className="font-mono text-xs uppercase tracking-widest text-rust">
          Intake Brief
        </p>
        <h2 className="mt-1.5 text-xl font-semibold text-charcoal">
          Request a 20-Minute Intro Call
        </h2>
      </div>

      {/* Invisible honeypot field */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="mt-6 space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="name"
              className="block font-mono text-[11px] uppercase tracking-wider text-graphite"
            >
              Full Name *
            </label>
            <input
              id="name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Danish Mir"
              className="mt-2 w-full border border-hairline bg-canvas px-3.5 py-2.5 text-sm text-charcoal placeholder:text-muted focus:border-pine focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="block font-mono text-[11px] uppercase tracking-wider text-graphite"
            >
              Email Address *
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="mt-2 w-full border border-hairline bg-canvas px-3.5 py-2.5 text-sm text-charcoal placeholder:text-muted focus:border-pine focus:outline-none"
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="stage"
              className="block font-mono text-[11px] uppercase tracking-wider text-graphite"
            >
              Current Stage *
            </label>
            <select
              id="stage"
              value={stage}
              onChange={(e) => setStage(e.target.value)}
              className="mt-2 w-full border border-hairline bg-canvas px-3.5 py-2.5 text-sm text-charcoal focus:border-pine focus:outline-none"
            >
              {STAGES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="cadTool"
              className="block font-mono text-[11px] uppercase tracking-wider text-graphite"
            >
              Primary CAD / Focus
            </label>
            <select
              id="cadTool"
              value={cadTool}
              onChange={(e) => setCadTool(e.target.value)}
              className="mt-2 w-full border border-hairline bg-canvas px-3.5 py-2.5 text-sm text-charcoal focus:border-pine focus:outline-none"
            >
              {CAD_OPTIONS.map((tool) => (
                <option key={tool} value={tool}>
                  {tool}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="track"
            className="block font-mono text-[11px] uppercase tracking-wider text-graphite"
          >
            Track You Are Considering *
          </label>
          <select
            id="track"
            value={track}
            onChange={(e) => setTrack(e.target.value)}
            className="mt-2 w-full border border-hairline bg-canvas px-3.5 py-2.5 text-sm text-charcoal focus:border-pine focus:outline-none"
          >
            <option value="not-sure">
              Not sure yet — help me choose the right track
            </option>
            {TRACKS.map((t) => (
              <option key={t.slug} value={t.slug}>
                Track {t.index} · {t.title} ({t.duration})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="message"
            className="block font-mono text-[11px] uppercase tracking-wider text-graphite"
          >
            Where are you stuck or aiming next? *
          </label>
          <textarea
            id="message"
            rows={4}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share your target role (e.g., OEM plastic trim design, Tier-1 CAD, or Fall 2027 US MS) and your current background."
            className="mt-2 w-full border border-hairline bg-canvas px-3.5 py-2.5 text-sm text-charcoal placeholder:text-muted focus:border-pine focus:outline-none"
          />
        </div>

        {error && (
          <div className="flex items-start gap-2.5 border border-rust/40 bg-rust/5 px-4 py-3 text-xs text-rust">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <div className="flex flex-col items-start justify-between gap-4 border-t border-hairline pt-5 sm:flex-row sm:items-center">
          <p className="font-mono text-[11px] text-muted">
            Direct reply within 24–48 hrs · Zero spam
          </p>
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-pine px-6 py-3 text-sm font-medium text-paper transition-colors hover:bg-pine-hover disabled:opacity-60 sm:w-auto"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Sending...
              </>
            ) : (
              <>
                Send Inquiry
                <ArrowUpRight className="h-4 w-4" />
              </>
            )}
          </button>
        </div>
      </div>
    </form>
  );
}