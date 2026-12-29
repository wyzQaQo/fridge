import type { Metadata } from "next";
import { QuotePageView } from "@/components/pages/QuotePageView";
import { getDictionary } from "@/lib/dictionary";
import { buildPageMetadata } from "@/lib/seo";

export function generateMetadata(): Metadata {
  const dict = getDictionary("en");
  return buildPageMetadata("en", "/quote", dict.meta.quote);
}

export default function QuotePage() {
  return <QuotePageView locale="en" />;
}
