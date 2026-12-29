import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { IndustriesPageView } from "@/components/pages/IndustriesPageView";
import { isNonDefaultLocale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionary";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isNonDefaultLocale(locale)) return {};
  const dict = getDictionary(locale);
  return buildPageMetadata(locale, "/industries", dict.meta.industries);
}

export default async function LocaleIndustriesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isNonDefaultLocale(locale)) notFound();
  return <IndustriesPageView locale={locale} />;
}
