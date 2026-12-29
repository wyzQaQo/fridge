import type { Metadata } from "next";
import { ProductDetailView } from "@/components/pages/ProductDetailView";
import { getDictionary } from "@/lib/dictionary";
import { buildPageMetadata } from "@/lib/seo";

export function generateMetadata(): Metadata {
  const dict = getDictionary("en");
  return buildPageMetadata("en", "/products/humidity-chamber", {
    ...dict.meta.humidityChamber,
    ogImage: "/images/humidity-chamber.webp",
  });
}

export default function HumidityChamberPage() {
  return <ProductDetailView locale="en" slug="humidity-chamber" />;
}
