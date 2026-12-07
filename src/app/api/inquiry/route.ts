import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { Resend } from "resend";
import { getSupabaseAdmin } from "@/lib/supabase";
import { BRAND, TRACKS } from "@/data/site";

const InquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name.").max(100),
  email: z.string().trim().email("Please enter a valid email address.").max(150),
  stage: z.string().trim().min(2, "Please select your current stage.").max(80),
  track: z.string().trim().min(2, "Please select a track or topic.").max(100),
  cadTool: z.string().trim().max(80).optional().default(""),
  message: z
    .string()
    .trim()
    .min(15, "Share a brief note (at least 15 characters) about your goal.")
    .max(2000),
  // Invisible honeypot field — humans leave this empty
  website: z.string().max(200).optional().default(""),
});

// Lightweight in-memory rate limiter (5 requests per 10 minutes per IP)
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const ipHits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (ipHits.get(ip) ?? []).filter(
    (ts) => now - ts < RATE_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX) {
    ipHits.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipHits.set(ip, timestamps);
  return false;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function POST(request: NextRequest) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      request.headers.get("x-real-ip") ||
      "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many requests. Please wait a few minutes and try again." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = InquirySchema.safeParse(body);

    if (!parsed.success) {
      const firstIssue =
        parsed.error.issues[0]?.message || "Invalid form submission.";
      return NextResponse.json({ error: firstIssue }, { status: 400 });
    }

    const data = parsed.data;

    // Bot trap: pretend it succeeded without storing or emailing
    if (data.website && data.website.trim().length > 0) {
      return NextResponse.json({ ok: true }, { status: 200 });
    }

    const matchedTrack = TRACKS.find((t) => t.slug === data.track);
    const trackLabel = matchedTrack ? matchedTrack.title : data.track;

    // 1. Store in Supabase (if configured)
    const supabase = getSupabaseAdmin();
    if (supabase) {
      const { error: dbError } = await supabase.from("inquiries").insert({
        full_name: data.name,
        email: data.email,
        career_stage: data.stage,
        track_slug: data.track,
        track_label: trackLabel,
        cad_tool: data.cadTool || null,
        message: data.message,
        source_ip: ip,
        status: "new",
      });

      if (dbError) {
        console.error("[inquiry] Supabase insert failed:", dbError.message);
      }
    } else {
      console.warn(
        "[inquiry] Supabase env vars not set — skipping DB insert."
      );
    }

    // 2. Send transactional emails via Resend (if configured)
    const resendKey = process.env.RESEND_API_KEY;
    const fromEmail =
      process.env.RESEND_FROM_EMAIL ||
      "MechTech Careers <onboarding@resend.dev>";
    const toEmail = process.env.INQUIRY_TO_EMAIL || BRAND.email;

    if (resendKey) {
      const resend = new Resend(resendKey);

      const safeName = escapeHtml(data.name);
      const safeEmail = escapeHtml(data.email);
      const safeStage = escapeHtml(data.stage);
      const safeTrack = escapeHtml(trackLabel);
      const safeCad = escapeHtml(data.cadTool || "Not specified");
      const safeMessage = escapeHtml(data.message).replaceAll("\n", "<br />");

      // Alert to Sameer
      await resend.emails.send({
        from: fromEmail,
        to: [toEmail],
        replyTo: data.email,
        subject: `[MechTech Inquiry] ${data.name} — ${trackLabel}`,
        html: `
          <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #141615; max-width: 600px;">
            <p style="font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: #B5441C;">New Intro Call Request</p>
            <h2 style="margin: 8px 0 16px;">${safeName}</h2>
            <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
              <tr><td style="padding: 8px 0; color: #525654; width: 130px;">Email</td><td style="padding: 8px 0;"><strong>${safeEmail}</strong></td></tr>
              <tr><td style="padding: 8px 0; color: #525654;">Current Stage</td><td style="padding: 8px 0;">${safeStage}</td></tr>
              <tr><td style="padding: 8px 0; color: #525654;">Track</td><td style="padding: 8px 0;">${safeTrack}</td></tr>
              <tr><td style="padding: 8px 0; color: #525654;">Primary CAD</td><td style="padding: 8px 0;">${safeCad}</td></tr>
            </table>
            <div style="margin-top: 16px; padding: 14px; background: #F4F3EE; border-left: 3px solid #1B4332; font-size: 14px; line-height: 1.6;">
              ${safeMessage}
            </div>
            <p style="margin-top: 16px; font-size: 12px; color: #767A77;">Reply directly to this email to respond to ${safeName}.</p>
          </div>
        `,
      });

      // Confirmation receipt to the applicant
      await resend.emails.send({
        from: fromEmail,
        to: [data.email],
        replyTo: toEmail,
        subject: `Received your note — ${BRAND.name}`,
        html: `
          <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #141615; max-width: 600px; line-height: 1.6;">
            <p>Hi ${safeName},</p>
            <p>Thanks for reaching out to <strong>${BRAND.name}</strong> regarding <strong>${safeTrack}</strong>.</p>
            <p>I review every inquiry personally—no sales reps. You can expect a direct reply within 24–48 hours with a couple of time slots for a 20-minute intro call.</p>
            <p>If you already have a resume, portfolio PDF, or a specific CAD part you'd like feedback on, feel free to reply to this email and attach it ahead of our call.</p>
            <p style="margin-top: 24px;">Best,<br /><strong>${BRAND.founder}</strong><br />Founder, ${BRAND.name}</p>
          </div>
        `,
      });
    } else {
      console.warn(
        "[inquiry] RESEND_API_KEY not set — skipping email dispatch."
      );
    }

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (err) {
    console.error("[inquiry] Unexpected error:", err);
    return NextResponse.json(
      { error: "Something went wrong sending your note. Please email us directly." },
      { status: 500 }
    );
  }
}