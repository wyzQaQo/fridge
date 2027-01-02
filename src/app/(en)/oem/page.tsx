import type { Metadata } from "next";
import { OemPageView } from "@/components/pages/OemPageView";
import { getDictionary } from "@/lib/dictionary";
import { buildPageMetadata } from "@/lib/seo";

export function generateMetadata(): Metadata {
  const dict = getDictionary("en");
  return buildPageMetadata("en", "/oem", dict.meta.oem);
}

export default function OemPage() {
  return <OemPageView locale="en" />;
}
