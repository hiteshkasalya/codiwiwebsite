import type { Metadata } from "next";
import { CodiwiLanding } from "@/components/CodiwiLanding";
import { JsonLd } from "@/components/JsonLd";
import {
  buildOrganizationSchema,
  buildSoftwareApplicationSchema,
  buildWebSiteSchema,
} from "@/lib/schema";
import { canonicalUrl } from "@/lib/site-url";

export const metadata: Metadata = {
  title: "Codiwi — Vibe coding, together.",
  description:
    "Build with Cursor, Codex, Antigravity or your preferred coding environment. Codiwi connects your team and keeps compatible changes synchronized across your shared project.",
  alternates: {
    canonical: canonicalUrl("/"),
  },
};

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={[
          buildOrganizationSchema(),
          buildWebSiteSchema(),
          buildSoftwareApplicationSchema(),
        ]}
      />
      <CodiwiLanding />
    </>
  );
}
