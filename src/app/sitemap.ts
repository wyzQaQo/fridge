import type { MetadataRoute } from "next";
import { LOCALES } from "@/lib/i18n";
import { CANONICAL_ROUTES, absoluteLocaleUrl } from "@/lib/seo";

const ROUTE_PRIORITY: Record<string, { priority: number; freq: "weekly" | "monthly" }> = {
  "/": { priority: 1.0, freq: "weekly" },
  "/products": { priority: 0.9, freq: "weekly" },
  "/products/thermal-shock-chamber": { priority: 0.95, freq: "weekly" },
  "/products/freeze-dryer": { priority: 0.85, freq: "monthly" },
  "/products/ultra-low-freezer": { priority: 0.85, freq: "monthly" },
  "/products/humidity-chamber": { priority: 0.85, freq: "monthly" },
  "/applications": { priority: 0.8, freq: "monthly" },
  "/industries": { priority: 0.8, freq: "monthly" },
  "/technology": { priority: 0.8, freq: "monthly" },
  "/oem": { priority: 0.75, freq: "monthly" },
  "/resources": { priority: 0.7, freq: "monthly" },
  "/catalog": { priority: 0.6, freq: "monthly" },
  "/quote": { priority: 0.9, freq: "monthly" },
  "/contact": { priority: 0.7, freq: "monthly" },
};

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const entries: MetadataRoute.Sitemap = [];

  for (const route of CANONICAL_ROUTES) {
    const cfg = ROUTE_PRIORITY[route] ?? { priority: 0.7, freq: "monthly" as const };
    for (const locale of LOCALES) {
      entries.push({
        url: absoluteLocaleUrl(locale, route),
        lastModified,
        changeFrequency: cfg.freq,
        priority: locale === "en" ? cfg.priority : Number((cfg.priority * 0.95).toFixed(2)),
      });
    }
  }

  return entries;
}
