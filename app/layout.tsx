import type { Metadata, Viewport } from "next";
import "./globals.css";

const SITE_URL = "https://charitha-eranga-my-portfolio.vercel.app";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Charitha Eranga | Full-Stack, AI/ML & Systems Developer",
    template: "%s | Charitha Eranga",
  },
  description:
    "Cyber-Dark engineering portfolio of Charitha Eranga — 3 years at SeekersCloud, academics from UoC, UCSC & SITC, and projects across Next.js, RAG/AI, Flutter, and systems security.",
  keywords: [
    "Charitha Eranga",
    "Next.js",
    "TypeScript",
    "AI/ML",
    "RAG",
    "Full-Stack Developer",
    "Flutter",
    "Sri Lanka",
  ],
  authors: [{ name: "Charitha Eranga", url: SITE_URL }],
  creator: "Charitha Eranga",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [{ url: "/icon.svg?v=2", type: "image/svg+xml" }],
    shortcut: "/icon.svg?v=2",
    apple: "/icon.svg?v=2",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Charitha Eranga Portfolio",
    title: "Charitha Eranga | Full-Stack, AI/ML & Systems Developer",
    description:
      "Production Next.js apps, guardrailed RAG pipelines, AI/ML credentials (CAIEP, CMLE), and systems engineering notes.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Charitha Eranga | Full-Stack, AI/ML & Systems Developer",
    description:
      "Production Next.js apps, guardrailed RAG pipelines, AI/ML credentials, and systems engineering notes.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="overflow-x-clip">
      <body className="min-h-screen w-full overflow-x-clip bg-[#050711] text-slate-100 antialiased">
        {children}
      </body>
    </html>
  );
}
