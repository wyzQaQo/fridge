import type { Metadata } from "next";
import { ResourcesPageView } from "@/components/pages/ResourcesPageView";
import { getDictionary } from "@/lib/dictionary";
import { buildPageMetadata } from "@/lib/seo";

export function generateMetadata(): Metadata {
  const dict = getDictionary("en");
  return buildPageMetadata("en", "/resources", dict.meta.resources);
}

export default function ResourcesPage() {
  return <ResourcesPageView locale="en" />;
}
