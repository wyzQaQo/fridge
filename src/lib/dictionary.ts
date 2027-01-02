import en from "@/messages/en.json";
import de from "@/messages/de.json";
import ja from "@/messages/ja.json";
import fr from "@/messages/fr.json";
import type { Locale } from "@/lib/i18n";

export type Dictionary = typeof en;

const dictionaries: Record<Locale, Dictionary> = {
  en,
  de: de as Dictionary,
  ja: ja as Dictionary,
  fr: fr as Dictionary,
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? en;
}

export function getProductBySlug(locale: Locale, slug: string) {
  const dict = getDictionary(locale);
  return dict.products.find((p) => p.slug === slug);
}
