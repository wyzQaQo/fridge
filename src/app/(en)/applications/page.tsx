import type { Metadata } from "next";
import { ApplicationsPageView } from "@/components/pages/ApplicationsPageView";
import { getDictionary } from "@/lib/dictionary";
import { buildPageMetadata } from "@/lib/seo";

export function generateMetadata(): Metadata {
  const dict = getDictionary("en");
  return buildPageMetadata("en", "/applications", dict.meta.applications);
}

export default function ApplicationsPage() {
  return <ApplicationsPageView locale="en" />;
}
