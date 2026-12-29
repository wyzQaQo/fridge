import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetailView } from "@/components/pages/ProductDetailView";
import { isNonDefaultLocale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionary";
import { buildPageMetadata } from "@/lib/seo";

const PRODUCT_SLUGS = [
  "freeze-dryer",
  "ultra-low-freezer",
  "humidity-chamber",
  "thermal-shock-chamber",
] as const;

type ProductSlug = (typeof PRODUCT_SLUGS)[number];

const META_KEY_BY_SLUG: Record<
  ProductSlug,
  {
    key: "freezeDryer" | "ultraLowFreezer" | "humidityChamber" | "thermalShockChamber";
    ogImage: string;
  }
> = {
  "freeze-dryer": { key: "freezeDryer", ogImage: "/images/freeze-dryer.webp" },
  "ultra-low-freezer": { key: "ultraLowFreezer", ogImage: "/images/ultra-low-freezer.webp" },
  "humidity-chamber": { key: "humidityChamber", ogImage: "/images/humidity-chamber.webp" },
  "thermal-shock-chamber": {
    key: "thermalShockChamber",
    ogImage: "/images/thermal-shock-chamber.webp",
  },
};

export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCT_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isNonDefaultLocale(locale) || !(slug in META_KEY_BY_SLUG)) return {};
  const dict = getDictionary(locale);
  const cfg = META_KEY_BY_SLUG[slug as ProductSlug];
  return buildPageMetadata(locale, `/products/${slug}`, {
    ...dict.meta[cfg.key],
    ogImage: cfg.ogImage,
  });
}

export default async function LocaleProductDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isNonDefaultLocale(locale) || !(slug in META_KEY_BY_SLUG)) notFound();
  return <ProductDetailView locale={locale} slug={slug} />;
}
