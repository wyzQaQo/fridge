import type { Metadata } from "next";
import { CatalogPageView } from "@/components/pages/CatalogPageView";
import { getDictionary } from "@/lib/dictionary";
import { buildPageMetadata } from "@/lib/seo";

export function generateMetadata(): Metadata {
  const dict = getDictionary("en");
  return buildPageMetadata("en", "/catalog", dict.meta.catalog);
}

export default function CatalogPage() {
  return <CatalogPageView locale="en" />;
}
