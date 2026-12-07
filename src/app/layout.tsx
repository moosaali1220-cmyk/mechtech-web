import type { Metadata, Viewport } from "next";
import { DM_Sans, Instrument_Serif, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import { BRAND } from "@/data/site";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-mono",
  display: "swap",
});

const BASE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://mechtechcareers.com";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F4F3EE",
};

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: `${BRAND.name} — Practical Mechanical Engineering Mentorship`,
    template: `%s | ${BRAND.name}`,
  },
  description:
    "Direct mechanical product design, CAD, GD&T, manufacturing, and US MS mentorship taught by Sameer Abass (ex-Volvo Group, Force Motors, UNT NASA research).",
  keywords: [
    "Mechanical Engineering Mentorship",
    "Automotive OEM Product Design",
    "CATIA V5 SolidWorks NX Training",
    "ASME Y14.5 GD&T Course",
    "DFM DFA Plastic Sheet Metal Design",
    "US MS Mechanical Engineering Funded Research",
    "Sameer Abass",
    "MechTech Careers",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": "large",
    },
  },
  openGraph: {
    title: `${BRAND.name} — Practical Mechanical Engineering Mentorship`,
    description:
      "Learn how parts actually get designed, tolerated, manufactured, and released at automotive OEMs.",
    url: BASE_URL,
    type: "website",
    locale: "en_US",
    siteName: BRAND.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND.name} — Practical Mechanical Engineering Mentorship`,
    description:
      "Live small-batch & 1:1 OEM product design, CAD, GD&T, and US MS mentorship led by Sameer Abass.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${instrumentSerif.variable} ${ibmPlexMono.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-canvas font-sans text-charcoal antialiased selection:bg-pine selection:text-paper">
        <SmoothScroll />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}