import type { Metadata } from "next";
import { IndustriesPageView } from "@/components/pages/IndustriesPageView";
import { getDictionary } from "@/lib/dictionary";
import { buildPageMetadata } from "@/lib/seo";

export function generateMetadata(): Metadata {
  const dict = getDictionary("en");
  return buildPageMetadata("en", "/industries", dict.meta.industries);
}

export default function IndustriesPage() {
  return <IndustriesPageView locale="en" />;
}
