"use client";

import Link from "next/link";
import { Envelope, WhatsappLogo, ChatCircleDots, X, ArrowRight } from "@phosphor-icons/react";
import { SITE } from "@/data/site";
import { localePath, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionary";
import { RichText, richTextPlain } from "@/components/ui/rich-text";

interface QuickInquiryPopoverProps {
  locale: Locale;
}

const POPOVER_ID = "quick-inquiry-popover";

export function QuickInquiryPopover({ locale }: QuickInquiryPopoverProps) {
  const dict = getDictionary(locale);
  const q = dict.quickInquiry;

  return (
    <>
      {/* Native Popover API trigger button (zero external modal state library) */}
      <button
        type="button"
        popoverTarget={POPOVER_ID}
        aria-label={q.triggerAria}
        className="fixed z-50 bottom-6 right-6 inline-flex items-center gap-2.5 rounded-full bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors cursor-pointer"
      >
        <ChatCircleDots weight="fill" className="h-5 w-5" aria-hidden="true" />
        <span className="hidden sm:inline">{q.triggerLabel}</span>
      </button>

      {/* Native top-layer light-dismiss popover card */}
      <div
        id={POPOVER_ID}
        popover="auto"
        className="quick-inquiry-popover"
        role="region"
        aria-label={q.title}
      >
        <div className="flex items-start justify-between gap-3 border-b border-border/60 bg-card px-4 py-3.5">
          <div>
            <p className="text-sm font-semibold text-foreground">{q.title}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{q.subtitle}</p>
          </div>
          <button
            type="button"
            popoverTarget={POPOVER_ID}
            popoverTargetAction="hide"
            aria-label={q.closeAria}
            className="rounded-md p-1 text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-4 space-y-2.5">
          <a
            href={SITE.contact.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-lg border border-[#25D366]/30 bg-[#25D366]/10 px-3.5 py-2.5 text-left hover:bg-[#25D366]/15 transition-colors"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-white">
              <WhatsappLogo weight="fill" className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block text-xs font-semibold text-foreground">{q.whatsappTitle}</span>
              <span className="block text-xs text-muted-foreground truncate">
                {SITE.contact.whatsappDisplay}
              </span>
            </span>
          </a>

          <a
            href={`mailto:${SITE.contact.email}`}
            className="flex items-center gap-3 rounded-lg border border-primary/30 bg-primary/10 px-3.5 py-2.5 text-left hover:bg-primary/15 transition-colors"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <Envelope weight="fill" className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="block text-xs font-semibold text-foreground">{q.emailTitle}</span>
              <span className="block text-xs text-muted-foreground truncate">
                {SITE.contact.email}
              </span>
            </span>
          </a>

          <Link
            href={localePath(locale, "/quote")}
            className="flex items-center justify-between rounded-lg border border-border/60 bg-secondary/50 px-3.5 py-2.5 text-xs font-semibold text-foreground hover:border-primary/40 hover:text-primary transition-colors"
          >
            <span>{q.rfqCta}</span>
            <ArrowRight weight="bold" className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>

          <p className="text-[11px] text-muted-foreground leading-relaxed pt-1">
            <RichText locale={locale} text={q.directHint} />
          </p>
        </div>
      </div>
    </>
  );
}
