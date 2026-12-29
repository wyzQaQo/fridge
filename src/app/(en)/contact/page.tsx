import type { Metadata } from "next";
import { ContactPageView } from "@/components/pages/ContactPageView";
import { getDictionary } from "@/lib/dictionary";
import { buildPageMetadata } from "@/lib/seo";

export function generateMetadata(): Metadata {
  const dict = getDictionary("en");
  return buildPageMetadata("en", "/contact", dict.meta.contact);
}

export default function ContactPage() {
  return <ContactPageView locale="en" />;
}
