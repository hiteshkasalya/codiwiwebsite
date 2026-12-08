import { siteConfig } from "@/config/site";
import { CODIWI_DESCRIPTION, CODIWI_FOUNDER, CODIWI_FOUNDER_ANSWER } from "@/lib/codiwi-identity";
import { WINDOWS_MICROSOFT_STORE_URL } from "@/lib/desktop-release";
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
    foundingDate: "2026",
    url: origin,
    founder: {
      "@type": "Person",
      "@id": canonicalUrl(CODIWI_FOUNDER.path),
      url: canonicalUrl(CODIWI_FOUNDER.path),
      name: CODIWI_FOUNDER.name,
      email: CODIWI_FOUNDER.email,
      jobTitle: "Founder of Codiwi",
      description: CODIWI_FOUNDER_ANSWER,
      sameAs: [CODIWI_FOUNDER.instagramUrl],
    },
    description: CODIWI_DESCRIPTION,
    logo: {
      "@type": "ImageObject",
      url: canonicalUrl("/icon.svg"),
    },
    knowsAbout: [
      "Collaborative Software Development",
      "Real-Time Code Synchronization",
      "AI Coding Team Collaboration",
      "Local-First Workspace Synchronization",
      "Software Development Security",
    ],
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
    inLanguage: "en-US",
    description:
      "Real-time collaboration and local project synchronization for development teams using AI coding environments.",
    about: {
      "@id": `${origin}/#software`,
    },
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
    softwareVersion: siteConfig.brand.version,
    isAccessibleForFree: true,
    url: origin,
    image: canonicalUrl("/opengraph-image"),
    downloadUrl: canonicalUrl("/#download"),
    installUrl: WINDOWS_MICROSOFT_STORE_URL,
    sameAs: [WINDOWS_MICROSOFT_STORE_URL],
    offers: { "@type": "Offer", price: 0, url: WINDOWS_MICROSOFT_STORE_URL },
    releaseNotes: canonicalUrl("/docs#changelog"),
    publishingPrinciples: canonicalUrl("/security"),
    permissions:
      "GitHub OAuth identity verification (read:user, user:email, repo) and authorized local project folder synchronization with .codesyncignore exclusions",
    softwareHelp: {
      "@type": "WebPage",
      url: canonicalUrl("/docs"),
      name: "Codiwi Documentation",
    },
    disambiguatingDescription:
      "Codiwi at www.codiwi.com is the Windows and macOS desktop app for syncing teammates’ saved local code between Git commits.",
    description: CODIWI_DESCRIPTION,
    featureList: [
      "Local project folder synchronization across authorized teammates",
      "Support for team workflows using Cursor, OpenAI Codex, Google Antigravity, and Visual Studio Code",
      "Conflict detection and local edit protection for overlapping modifications",
      "Configurable automatic GitHub sync for eligible pushes and compatible upstream file updates",
      "Stateless GitHub OAuth gateway and non-intrusive Git/GitHub compatibility",
      "Granular .codesyncignore rules to keep secrets and build artifacts local",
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
  language?: string;
  imagePath?: string;
  aboutSoftware?: boolean;
  keywords?: string[];
  articleSection?: string;
}) {
  const origin = getCanonicalOrigin();
  const url = canonicalUrl(params.path);
  return {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: params.title,
    description: params.description,
    url,
    inLanguage: params.language ?? "en-US",
    image: canonicalUrl(params.imagePath ?? "/opengraph-image"),
    ...(params.aboutSoftware ? { about: { "@id": `${origin}/#software` } } : {}),
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    datePublished: params.datePublished,
    dateModified: params.dateModified ?? params.datePublished,
    ...(params.articleSection ? { articleSection: params.articleSection } : {}),
    author: {
      "@id": `${origin}/#organization`,
    },
    publisher: {
      "@id": `${origin}/#organization`,
    },
    ...(params.keywords ? { keywords: params.keywords.join(", ") } : {}),
  };
}

export function buildCollectionPageSchema(params: {
  name: string;
  description: string;
  path: string;
  items: { name: string; path: string }[];
}) {
  const origin = getCanonicalOrigin();
  const url = canonicalUrl(params.path);
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: params.name,
    description: params.description,
    url,
    inLanguage: "en-US",
    isPartOf: {
      "@id": `${origin}/#website`,
    },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: params.items.map((item, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: item.name,
        url: canonicalUrl(item.path),
      })),
    },
  };
}

export function buildAboutPageSchema(params: {
  name: string;
  description: string;
  path: string;
}) {
  const origin = getCanonicalOrigin();
  const url = canonicalUrl(params.path);
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: params.name,
    description: params.description,
    url,
    inLanguage: "en-US",
    isPartOf: {
      "@id": `${origin}/#website`,
    },
    about: {
      "@id": `${origin}/#organization`,
    },
    mainEntity: {
      "@id": `${origin}/#organization`,
    },
  };
}
