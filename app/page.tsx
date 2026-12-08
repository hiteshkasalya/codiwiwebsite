import type { Metadata } from "next";
import { CodiwiLanding } from "@/components/CodiwiLanding";
import { JsonLd } from "@/components/JsonLd";
import { HOME_FAQS } from "@/lib/home-faqs";
import { buildPageMetadata } from "@/lib/metadata";
import { getDesktopRelease } from "@/lib/desktop-release";
import {
  buildFaqSchema,
  buildOrganizationSchema,
  buildSoftwareApplicationSchema,
  buildWebSiteSchema,
} from "@/lib/schema";

export const metadata: Metadata = buildPageMetadata({
  title: "Codiwi | Real-Time Code Collaboration Across Editors",
  absoluteTitle: true,
  ogTitle: "Codiwi — Real-Time Code Collaboration",
  description:
    "Sync saved code across teammates using Cursor, Codex, Antigravity, or VS Code without constant Git push and pull. Download Codiwi for Windows or Mac.",
  path: "/",
  keywords: [
    "Codiwi",
    "vibe coding together",
    "AI coding collaboration platform",
    "real-time code synchronization",
    "collaborate using Cursor and Codex",
  ],
});

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={[
          buildOrganizationSchema(),
          buildWebSiteSchema(),
          buildSoftwareApplicationSchema(),
          buildFaqSchema(HOME_FAQS),
        ]}
      />
      <CodiwiLanding desktopRelease={getDesktopRelease()} />
    </>
  );
}
