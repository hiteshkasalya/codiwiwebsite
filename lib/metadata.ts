import type { Metadata } from "next";
import { canonicalUrl } from "@/lib/site-url";

const DEFAULT_OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Codiwi — Vibe coding, together.",
};

export function buildPageMetadata(params: {
  title: string;
  absoluteTitle?: boolean;
  description: string;
  path: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImagePath?: string;
  ogImageAlt?: string;
  type?: "website" | "article";
  publishedTime?: string;
  keywords?: string[];
  languages?: Record<string, string>;
  locale?: string;
}): Metadata {
  const url = canonicalUrl(params.path);
  const ogTitle =
    params.ogTitle ??
    (params.absoluteTitle ? params.title : `${params.title} | Codiwi`);
  const ogDescription = params.ogDescription ?? params.description;
  const ogImage = params.ogImagePath
    ? {
        url: params.ogImagePath,
        width: 1200,
        height: 630,
        alt: params.ogImageAlt ?? ogTitle,
      }
    : DEFAULT_OG_IMAGE;

  return {
    title: params.absoluteTitle ? { absolute: params.title } : params.title,
    description: params.description,
    ...(params.keywords ? { keywords: params.keywords } : {}),
    alternates: {
      canonical: url,
      languages: params.languages,
    },
    openGraph: {
      type: params.type ?? "website",
      locale: params.locale ?? "en_US",
      siteName: "Codiwi",
      url,
      title: ogTitle,
      description: ogDescription,
      images: [ogImage],
      ...(params.type === "article" && params.publishedTime
        ? { publishedTime: params.publishedTime }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: ogDescription,
      images: params.ogImagePath ? [ogImage] : ["/twitter-image"],
    },
  };
}
