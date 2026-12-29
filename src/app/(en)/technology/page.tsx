import type { Metadata } from "next";
import { TechnologyPageView } from "@/components/pages/TechnologyPageView";
import { getDictionary } from "@/lib/dictionary";
import { buildPageMetadata } from "@/lib/seo";

export function generateMetadata(): Metadata {
  const dict = getDictionary("en");
  return buildPageMetadata("en", "/technology", dict.meta.technology);
}

export default function TechnologyPage() {
  return <TechnologyPageView locale="en" />;
}
