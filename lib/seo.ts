import type { Metadata } from "next";

interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  tags?: string[];
  noIndex?: boolean;
}

const SITE_NAME = "PromptCraft";
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://promptcraft.vercel.app";
const DEFAULT_DESCRIPTION = "Discover the best AI prompts for ChatGPT, Claude, Gemini, Midjourney, DALL-E, and more. Free community-driven prompt marketplace.";
const DEFAULT_IMAGE = `${SITE_URL}/og-image.png`;

export function generateSEO({
  title,
  description = DEFAULT_DESCRIPTION,
  image = DEFAULT_IMAGE,
  type = "website",
  publishedTime,
  modifiedTime,
  authors,
  tags,
  noIndex = false,
}: SEOProps = {}): Metadata {
  const fullTitle = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} - AI Prompt Marketplace`;

  return {
    title: fullTitle,
    description,
    ...(noIndex && { robots: { index: false, follow: false } }),
    openGraph: {
      title: fullTitle,
      description,
      siteName: SITE_NAME,
      url: SITE_URL,
      images: [{ url: image, width: 1200, height: 630 }],
      type,
      ...(publishedTime && { publishedTime }),
      ...(modifiedTime && { modifiedTime }),
      ...(authors && { authors }),
      ...(tags && { tags }),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
    alternates: {
      canonical: SITE_URL,
    },
  };
}

export function promptSEO(prompt: {
  title: string;
  description?: string | null;
  category?: { name: string } | null;
  model?: { name: string } | null;
  slug: string;
  createdAt: Date;
  updatedAt: Date;
}): Metadata {
  const desc = prompt.description || `AI prompt for ${prompt.model?.name || "AI"}: ${prompt.title}. ${prompt.category ? `Category: ${prompt.category.name}.` : ""}`;

  return generateSEO({
    title: `${prompt.title} - ${prompt.model?.name || "AI"} Prompt`,
    description: desc,
    type: "article",
    publishedTime: prompt.createdAt.toISOString(),
    modifiedTime: prompt.updatedAt.toISOString(),
    tags: [prompt.model?.name || "AI", prompt.category?.name || "prompts"].filter(Boolean) as string[],
  });
}

export function generateOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    description: DEFAULT_DESCRIPTION,
    sameAs: [
      "https://twitter.com/promptcraft",
      "https://github.com/promptcraft",
    ],
  };
}
