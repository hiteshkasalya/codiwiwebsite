import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Codiwi — Vibe coding, together.",
  description:
    "Build with Codex, Antigravity, Cursor or your favorite coding environment. Codiwi connects your team and keeps everyone's local project synchronized in real time.",
  keywords: [
    "Codiwi",
    "AI coding collaboration",
    "real-time code sync",
    "Cursor",
    "OpenAI Codex",
    "Google Antigravity",
    "VS Code",
  ],
  openGraph: {
    title: "Codiwi — Vibe coding, together.",
    description:
      "One project. Every AI. Your entire team. Keep everyone's local project synchronized in real time.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="light">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Geist:wght@100..900&family=JetBrains+Mono:wght@100..900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-surface-canvas font-sans text-text-primary antialiased selection:bg-zinc-900 selection:text-white">
        {children}
      </body>
    </html>
  );
}
