import { siteConfig } from "@/config/site";
import { canonicalUrl, getCanonicalOrigin } from "@/lib/site-url";

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface FaqEntry {
  question: string;
  answer: string;
}

export function buildOrganizationSchema() {
  const origin = getCanonicalOrigin();
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${origin}/#organization`,
    name: "Codiwi",
    url: origin,
    logo: canonicalUrl("/icon.svg"),
    sameAs: [siteConfig.brand.githubUrl],
  };
}

export function buildWebSiteSchema() {
  const origin = getCanonicalOrigin();
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${origin}/#website`,
    name: "Codiwi",
    url: origin,
    description:
      "Real-time collaboration and local project synchronization for development teams using AI coding environments.",
    publisher: {
      "@id": `${origin}/#organization`,
    },
  };
}

export function buildSoftwareApplicationSchema() {
  const origin = getCanonicalOrigin();
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${origin}/#software`,
    name: "Codiwi",
    applicationCategory: "DeveloperApplication",
    operatingSystem: "macOS, Windows",
    url: origin,
    description:
      "Codiwi connects developers using different AI coding environments—such as Cursor, OpenAI Codex, Google Antigravity, and Visual Studio Code—and synchronizes compatible saved code changes across authorized local project folders.",
    featureList: [
      "Local project folder synchronization across authorized teammates",
      "Support for workflows alongside Cursor, OpenAI Codex, Google Antigravity, and Visual Studio Code",
      "Conflict detection and local stash protection for overlapping edits",
      "GitHub OAuth gateway and repository-friendly workflow",
      "Granular .codiwiignore controls to keep secrets local",
    ],
    publisher: {
      "@id": `${origin}/#organization`,
    },
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: canonicalUrl(item.path),
    })),
  };
}

export function buildFaqSchema(items: FaqEntry[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildArticleSchema(params: {
  title: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified?: string;
  keywords?: string[];
}) {
  const origin = getCanonicalOrigin();
  const url = canonicalUrl(params.path);
  return {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: params.title,
    description: params.description,
    url,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    datePublished: params.datePublished,
    dateModified: params.dateModified ?? params.datePublished,
    author: {
      "@id": `${origin}/#organization`,
    },
    publisher: {
      "@id": `${origin}/#organization`,
    },
    ...(params.keywords ? { keywords: params.keywords.join(", ") } : {}),
  };
}
