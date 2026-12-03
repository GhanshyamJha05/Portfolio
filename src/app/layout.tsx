import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  IBM_Plex_Mono,
  IBM_Plex_Sans,
  Instrument_Serif,
} from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { CustomCursor } from "@/components/CustomCursor";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ||
      (process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
        : process.env.VERCEL_URL
        ? `https://${process.env.VERCEL_URL}`
        : "https://ghanshyamjha05.github.io")
  ),
  alternates: {
    canonical: "/",
  },
  title: "Ghanshyam Jha — Backend Developer | Go & Python | AI Agents",
  description:
    "B.Tech CSE '27 student in New Delhi building backend services in Go and Python, REST APIs, microservices, CLI tools, and multi-agent AI platforms.",
  keywords: [
    "Ghanshyam Jha",
    "Backend Developer",
    "Go Developer",
    "Python Developer",
    "AI Agent Engineer",
    "FastAPI",
    "LangGraph",
    "Microservices",
    "New Delhi",
  ],
  authors: [{ name: "Ghanshyam Jha", url: "https://github.com/GhanshyamJha05" }],
  openGraph: {
    title: "Ghanshyam Jha — Backend Developer | Go & Python | AI Agents",
    description:
      "Cut API response times by over 20% at MyUnione. Built three Go CLI tools, Sentinel, Munim, Music-Cli, and the Nexus AI multi-agent platform.",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/og-card.svg",
        width: 1200,
        height: 630,
        alt: "Ghanshyam Jha — Backend & AI Engineer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ghanshyam Jha — Backend Developer | Go & Python | AI Agents",
    description:
      "Backend services in Go & Python, REST APIs, CLI tooling, and LangGraph multi-agent systems.",
    images: ["/og-card.svg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Ghanshyam Jha",
  jobTitle: "Backend Developer & AI Agent Engineer",
  email: "mailto:ghanshyam05.tech@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "New Delhi",
    addressCountry: "IN",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Kanpur Institute of Technology",
  },
  sameAs: [
    "https://github.com/GhanshyamJha05",
    "https://www.linkedin.com/in/ghanshyam-jha-b967732a2",
    "https://dev.to/ghanshyam_jha",
  ],
  knowsAbout: [
    "Go",
    "Python",
    "FastAPI",
    "REST APIs",
    "Microservices",
    "PostgreSQL",
    "Redis",
    "LangGraph",
    "Multi-Agent Systems",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${instrumentSerif.variable} ${ibmPlexSans.variable} ${ibmPlexMono.variable}`}
    >
      <body className="antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:border focus:border-[#101113] focus:bg-[#F59E0B] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#101113]"
        >
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SmoothScrollProvider>
          <CustomCursor />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
