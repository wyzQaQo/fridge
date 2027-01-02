import Link from "next/link";
import { Fragment } from "react";
import { localePath, type Locale } from "@/lib/i18n";

/**
 * Renders message strings that contain markdown-style inline links:
 *   "Explore our [freeze dryers](/products/freeze-dryer)."
 * Product paths ("/products/<slug>") are localized with localePath so the
 * link stays inside the current locale.
 *
 * Only the exact "[anchor](/path)" pattern is turned into an <a>; anything
 * else is emitted as plain text.
 */
const LINK_RE = /\[([^\[\]]+)\]\((\/[^()\s]*)\)/g;

interface RichTextProps {
  locale: Locale;
  text: string;
  linkClassName?: string;
}

export function RichText({ locale, text, linkClassName }: RichTextProps) {
  const parts: React.ReactNode[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  let key = 0;
  LINK_RE.lastIndex = 0;
  while ((m = LINK_RE.exec(text)) !== null) {
    if (m.index > last) {
      parts.push(<Fragment key={key++}>{text.slice(last, m.index)}</Fragment>);
    }
    const anchor = m[1];
    const path = m[2];
    const href = localePath(locale, path);
    parts.push(
      <Link
        key={key++}
        href={href}
        className={
          linkClassName ??
          "text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary"
        }
      >
        {anchor}
      </Link>
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) {
    parts.push(<Fragment key={key++}>{text.slice(last)}</Fragment>);
  }
  return <>{parts}</>;
}

/** Strip markdown links to plain text (used for metadata, JSON-LD, placeholders). */
export function richTextPlain(text: string): string {
  return text.replace(LINK_RE, (_all, anchor: string) => anchor);
}
