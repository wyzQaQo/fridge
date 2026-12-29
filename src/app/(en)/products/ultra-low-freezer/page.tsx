import type { Metadata } from "next";
import { ProductDetailView } from "@/components/pages/ProductDetailView";
import { getDictionary } from "@/lib/dictionary";
import { buildPageMetadata } from "@/lib/seo";

export function generateMetadata(): Metadata {
  const dict = getDictionary("en");
  return buildPageMetadata("en", "/products/ultra-low-freezer", {
    ...dict.meta.ultraLowFreezer,
    ogImage: "/images/ultra-low-freezer.webp",
  });
}

export default function UltraLowFreezerPage() {
  return <ProductDetailView locale="en" slug="ultra-low-freezer" />;
}
