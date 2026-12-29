import type { Metadata } from "next";
import { ProductDetailView } from "@/components/pages/ProductDetailView";
import { getDictionary } from "@/lib/dictionary";
import { buildPageMetadata } from "@/lib/seo";

export function generateMetadata(): Metadata {
  const dict = getDictionary("en");
  return buildPageMetadata("en", "/products/freeze-dryer", {
    ...dict.meta.freezeDryer,
    ogImage: "/images/freeze-dryer.webp",
  });
}

export default function FreezeDryerPage() {
  return <ProductDetailView locale="en" slug="freeze-dryer" />;
}
