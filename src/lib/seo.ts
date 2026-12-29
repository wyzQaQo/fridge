import type { Metadata } from "next";
import { LOCALE_META, localePath, type Locale } from "@/lib/i18n";
import { SITE } from "@/data/site";

export const CANONICAL_ROUTES = [
  "/",
  "/products",
  "/products/freeze-dryer",
  "/products/ultra-low-freezer",
  "/products/humidity-chamber",
  "/products/thermal-shock-chamber",
  "/applications",
  "/industries",
  "/technology",
  "/oem",
  "/resources",
  "/catalog",
  "/quote",
  "/contact",
] as const;

export type CanonicalRoute = (typeof CANONICAL_ROUTES)[number];

/**
 * Build an absolute HTTPS URL for a given locale and route path.
 */
export function absoluteLocaleUrl(locale: Locale, path: string): string {
  const rel = localePath(locale, path);
  if (rel === "/") {
    return SITE.url;
  }
  return `${SITE.url}${rel}`;
}

/**
 * Build server-rendered HTML hreflang alternates with self-referencing canonical,
 * full bidirectional links across en/de/ja/fr, and x-default pointing to English.
 */
export function buildAlternates(locale: Locale, path: string): Metadata["alternates"] {
  return {
    canonical: absoluteLocaleUrl(locale, path),
    languages: {
      en: absoluteLocaleUrl("en", path),
      de: absoluteLocaleUrl("de", path),
      ja: absoluteLocaleUrl("ja", path),
      fr: absoluteLocaleUrl("fr", path),
      "x-default": absoluteLocaleUrl("en", path),
    },
  };
}

interface PageMetaInput {
  title: string;
  description: string;
  keywords?: string[];
  ogImage?: string;
}

/**
 * Construct full Next.js Metadata for any localized page using absolute titles
 * so every market stays strictly within its target SERP display width limits.
 */
export function buildPageMetadata(
  locale: Locale,
  path: string,
  input: PageMetaInput
): Metadata {
  const url = absoluteLocaleUrl(locale, path);
  const ogImg = input.ogImage
    ? input.ogImage.startsWith("http")
      ? input.ogImage
      : `${SITE.url}${input.ogImage}`
    : `${SITE.url}${SITE.ogImage}`;

  return {
    metadataBase: new URL(SITE.url),
    title: {
      absolute: input.title,
    },
    description: input.description,
    keywords: input.keywords,
    alternates: buildAlternates(locale, path),
    openGraph: {
      type: "website",
      url,
      siteName: SITE.name,
      locale: LOCALE_META[locale].ogLocale,
      title: input.title,
      description: input.description,
      images: [
        {
          url: ogImg,
          width: 1200,
          height: 630,
          alt: input.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: input.title,
      description: input.description,
      images: [ogImg],
    },
  };
}
