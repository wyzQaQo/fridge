import type { Metadata } from "next";
import { ProductDetailView } from "@/components/pages/ProductDetailView";
import { getDictionary } from "@/lib/dictionary";
import { buildPageMetadata } from "@/lib/seo";

export function generateMetadata(): Metadata {
  const dict = getDictionary("en");
  return buildPageMetadata("en", "/products/thermal-shock-chamber", {
    ...dict.meta.thermalShockChamber,
    ogImage: "/images/thermal-shock-chamber.webp",
  });
}

export default function ThermalShockChamberPage() {
  return <ProductDetailView locale="en" slug="thermal-shock-chamber" />;
}
