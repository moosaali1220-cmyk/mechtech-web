# MechTech Careers — Website Specification

## 1. Brand & Design System
- **Aesthetic:** Industrial editorial / OEM engineering drafting standard (no generic SaaS gradients or AI-template bloat).
- **Palette:**
  - Canvas: `#F4F3EE` (Limestone base)
  - Paper: `#FAF9F5` (Elevated surfaces)
  - Stone: `#E9E7DF` (Subtle section bands)
  - Charcoal: `#141615` (Primary text & footer)
  - Graphite: `#4A4E4C` (Secondary body copy)
  - Pine: `#1B4332` (Primary brand accent & CTAs)
  - Rust: `#B5441C` (Technical indices & datum highlights)
  - Hairline: `#D8D6CD` (1px exposed drafting borders)
- **Typography:** `DM Sans` (UI/body), `Instrument Serif` (editorial emphasis), `IBM Plex Mono` (indices, coordinates, dates, badges).

## 2. Tech Stack
- **Framework:** Next.js 16 (App Router + Turbopack), React, TypeScript
- **Styling:** Tailwind CSS v4 (`@tailwindcss/postcss`)
- **Motion:** Framer Motion (UI springs, SVG CAD drawing, scroll caliper) + Lenis (desktop inertia scrolling)
- **Backend / Leads:** Supabase + Resend via `/api/inquiry`

## 3. Routes & Content Architecture
- **Single source of truth for copy:** `src/data/site.ts`
- **Core pages:** `/`, `/programs`, `/programs/[slug]`, `/projects`, `/notes`, `/notes/[slug]`, `/about`, `/contact`
- **SEO & System routes:** `/sitemap.xml`, `/robots.txt`, `/llms.txt`, `/icon`, `/opengraph-image`, `/api/health`, `/api/inquiry`

## 4. Required Production Environment Variables (Vercel)
- `NEXT_PUBLIC_SITE_URL`
- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`
- `RESEND_API_KEY`
- `RESEND_FROM_EMAIL` (must use a Resend-verified domain)
- `INQUIRY_TO_EMAIL`

## 5. Copy & Maintenance Guardrails
- Keep copy plainspoken and engineering-grounded (OEM design reviews, 3-2-1 datums, DFM/VAVE, funded US research labs).
- Always run `npx tsc --noEmit`, `npm run lint`, and `npm run build` before merging to `main`.