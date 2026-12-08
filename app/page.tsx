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
  title: "Codiwi | Vibe Coding Together with Cursor, Codex & More",
  absoluteTitle: true,
  ogTitle: "Codiwi — Vibe coding, together.",
  description:
    "Sync saved code across your team's local project folders while each person uses their own editor. Get Codiwi for Windows on Microsoft Store or download for Mac.",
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
