import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ApplicationsPageView } from "@/components/pages/ApplicationsPageView";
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
  return buildPageMetadata(locale, "/applications", dict.meta.applications);
}

export default async function LocaleApplicationsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isNonDefaultLocale(locale)) notFound();
  return <ApplicationsPageView locale={locale} />;
}
