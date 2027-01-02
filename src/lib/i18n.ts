export const LOCALES = ["en", "de", "ja", "fr"] as const;
export type Locale = (typeof LOCALES)[number];

export const NON_DEFAULT_LOCALES = ["de", "ja", "fr"] as const;
export type NonDefaultLocale = (typeof NON_DEFAULT_LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

export const LOCALE_META: Record<
  Locale,
  {
    code: Locale;
    shortLabel: string;
    nativeName: string;
    ogLocale: string;
    hrefLang: string;
  }
> = {
  en: {
    code: "en",
    shortLabel: "EN",
    nativeName: "English",
    ogLocale: "en_US",
    hrefLang: "en",
  },
  de: {
    code: "de",
    shortLabel: "DE",
    nativeName: "Deutsch",
    ogLocale: "de_DE",
    hrefLang: "de",
  },
  ja: {
    code: "ja",
    shortLabel: "JA",
    nativeName: "日本語",
    ogLocale: "ja_JP",
    hrefLang: "ja",
  },
  fr: {
    code: "fr",
    shortLabel: "FR",
    nativeName: "Français",
    ogLocale: "fr_FR",
    hrefLang: "fr",
  },
};

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

export function isNonDefaultLocale(value: string): value is NonDefaultLocale {
  return (NON_DEFAULT_LOCALES as readonly string[]).includes(value);
}

/**
 * Build a localized internal path preserving root English URLs without prefix.
 * Examples:
 * - localePath("en", "/") -> "/"
 * - localePath("en", "/products") -> "/products"
 * - localePath("de", "/") -> "/de"
 * - localePath("de", "/products") -> "/de/products"
 */
export function localePath(locale: Locale, path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  if (locale === "en") {
    return normalized;
  }
  if (normalized === "/") {
    return `/${locale}`;
  }
  return `/${locale}${normalized}`;
}

/**
 * Extract current locale and canonical unprefixed base path from any pathname.
 */
export function parsePathname(pathname: string): {
  locale: Locale;
  basePath: string;
} {
  const clean = pathname || "/";
  for (const loc of NON_DEFAULT_LOCALES) {
    if (clean === `/${loc}`) {
      return { locale: loc, basePath: "/" };
    }
    if (clean.startsWith(`/${loc}/`)) {
      return { locale: loc, basePath: clean.slice(loc.length + 1) || "/" };
    }
  }
  return { locale: "en", basePath: clean };
}
