import type { Metadata } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import { canonicalUrl, getCanonicalOrigin } from "@/lib/site-url";
import "./globals.css";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteOrigin = getCanonicalOrigin();
const gaMeasurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();
const gscVerification = process.env.NEXT_PUBLIC_GSC_VERIFICATION?.trim();
const bingVerification = process.env.NEXT_PUBLIC_BING_VERIFICATION?.trim();

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: {
    default: "Codiwi — Vibe Coding, Together | AI Code Collaboration",
    template: "%s | Codiwi",
  },
  description:
    "Build with Cursor, Codex, Antigravity or VS Code. Codiwi connects your team and keeps compatible changes synchronized across your shared local project.",
  applicationName: "Codiwi",
  keywords: [
    "Codiwi",
    "AI coding collaboration platform",
    "real-time code synchronization",
    "collaborative AI coding",
    "AI development collaboration",
    "developer code synchronization",
    "collaborate using Cursor and Codex",
    "vibe coding with a team",
  ],
  authors: [{ name: "Codiwi", url: siteOrigin }],
  creator: "Codiwi",
  publisher: "Codiwi",
  alternates: {
    canonical: canonicalUrl("/"),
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
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteOrigin,
    siteName: "Codiwi",
    title: "Codiwi — Vibe coding, together.",
    description:
      "One project. Every AI. Your entire team. Codiwi connects developers using different AI coding environments and keeps authorized local projects synchronized.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Codiwi — Vibe coding, together.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Codiwi — Vibe coding, together.",
    description:
      "Real-time collaboration and local project synchronization for developers using Cursor, OpenAI Codex, Antigravity, and VS Code.",
    images: ["/twitter-image"],
  },
  ...(gscVerification || bingVerification
    ? {
        verification: {
          ...(gscVerification ? { google: gscVerification } : {}),
          ...(bingVerification
            ? { other: { "msvalidate.01": bingVerification } }
            : {}),
        },
      }
    : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`light ${geistSans.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
          rel="stylesheet"
        />
        <link
          rel="alternate"
          type="text/plain"
          title="Codiwi LLM Reference"
          href="/llms.txt"
        />
      </head>
      <body className="bg-surface-canvas font-sans text-text-primary antialiased selection:bg-zinc-900 selection:text-white">
        {children}
        {gaMeasurementId && /^G-[A-Z0-9]+$/i.test(gaMeasurementId) && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`}
              strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaMeasurementId}',{anonymize_ip:true});`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
