import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { personSchema, websiteSchema, projectsSchema } from "@/lib/jsonld";
import { profile, SITE_URL } from "@/lib/portfolio";

const inter = Inter({
  subsets: ["latin", "vietnamese"],
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  referrer: 'origin-when-cross-origin',

  title: {
    default: `${profile.name} | ${profile.role} — React, Next.js, TypeScript`,
    template: `%s | ${profile.name}`,
  },
  description:
    `Portfolio of ${profile.name} — ${profile.role} with ${profile.years} years of experience building web applications with React.js, Next.js, and TypeScript.`,

  keywords: [
    profile.name,
    "Dao Quang Thiet",
    "Dao Quang Thiet Portfolio",
    "quangthietdev",
    "Frontend Software Engineer",
    "Frontend Developer",
    "React.js Developer",
    "Next.js Developer",
    "TypeScript Developer",
    "JavaScript Developer",
    "Frontend Developer Hanoi",
    "Frontend Developer Vietnam",
    "Developer Portfolio",
  ],

  authors: [{ name: profile.name, url: SITE_URL }],
  creator: profile.name,
  publisher: profile.name,

  applicationName: `${profile.name} Portfolio`,
  category: "technology",
  classification: "Software Engineer Portfolio",

  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },

  alternates: {
    canonical: "/",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  // ── Open Graph ────────────────────────────────────────────────────────────
  openGraph: {
    type: "website",
    title: `${profile.name} | ${profile.role} Portfolio`,
    description:
      `${profile.role} with ${profile.years} years of experience in React.js, Next.js, and TypeScript, currently building an AI-powered freelancer marketplace.`,
    url: SITE_URL,
    siteName: `${profile.name} Portfolio`,
    locale: "en_US",
    images: [
      {
        url: "/portfolio_hero_section.png",
        width: 1200,
        height: 630,
        alt: `${profile.name} — ${profile.role} Portfolio Preview`,
        type: "image/png",
      },
    ],
  },

  // ── Twitter Card ──────────────────────────────────────────────────────────
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} | ${profile.role} — React, Next.js, TypeScript`,
    description:
      `${profile.role} specializing in React.js, Next.js, and TypeScript.`,
    images: [
      {
        url: "/portfolio_hero_section.png",
        alt: `${profile.name} Portfolio Preview`,
      },
    ],
  },

  // ── Icons ─────────────────────────────────────────────────────────────────
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.ico", type: "image/x-icon" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },

  manifest: "/manifest.json",

  other: {
    "theme-color": "#0f172a",
    "color-scheme": "dark",
    "msapplication-TileColor": "#0f172a",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* ── Theme color (Chrome/Android) ── */}
        <meta name="theme-color" content="#0f172a" />
        <meta name="color-scheme" content="dark" />

        {/* ── JSON-LD: Person Schema ── */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />

        {/* ── JSON-LD: WebSite Schema ── */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />

        {/* ── JSON-LD: Projects ItemList Schema ── */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(projectsSchema) }}
        />
      </head>
      <body className={`${inter.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}
