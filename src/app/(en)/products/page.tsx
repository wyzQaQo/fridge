import type { Metadata } from "next";
import { ProductsPageView } from "@/components/pages/ProductsPageView";
import { getDictionary } from "@/lib/dictionary";
import { buildPageMetadata } from "@/lib/seo";

export function generateMetadata(): Metadata {
  const dict = getDictionary("en");
  return buildPageMetadata("en", "/products", dict.meta.products);
}

export default function ProductsPage() {
  return <ProductsPageView locale="en" />;
}
