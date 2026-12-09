import type { MetadataRoute } from "next";
import { SITE } from "@/data/site";

/** 只列真实存在的路由（/products/[slug] 不是动态路由，仅下列三个具体页）。 */
const ROUTES: Array<[string, number, "weekly" | "monthly"]> = [
  ["", 1.0, "weekly"],
  ["/products", 0.9, "monthly"],
  ["/products/freeze-dryer", 0.8, "monthly"],
  ["/products/ultra-low-freezer", 0.8, "monthly"],
  ["/products/humidity-chamber", 0.8, "monthly"],
  ["/applications", 0.8, "monthly"],
  ["/industries", 0.8, "monthly"],
  ["/technology", 0.8, "monthly"],
  ["/oem", 0.7, "monthly"],
  ["/resources", 0.6, "monthly"],
  ["/catalog", 0.6, "monthly"],
  ["/quote", 0.9, "monthly"],
  ["/contact", 0.7, "monthly"],
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return ROUTES.map(([path, priority, changeFrequency]) => ({
    url: `${SITE.url}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }));
}
