import type { Metadata } from "next";
import { HomePageView } from "@/components/pages/HomePageView";
import { getDictionary } from "@/lib/dictionary";
import { buildPageMetadata } from "@/lib/seo";

export function generateMetadata(): Metadata {
  const dict = getDictionary("en");
  return buildPageMetadata("en", "/", dict.meta.home);
}

export default function HomePage() {
  return <HomePageView locale="en" />;
}
