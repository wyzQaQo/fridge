import Link from "next/link";
import { ArrowRight, FileText, Envelope, WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import { buttonVariants } from "@/components/ui/button";
import { SITE } from "@/data/site";
import { cn } from "@/lib/utils";
import { localePath, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionary";

interface RFQCTAProps {
  locale: Locale;
}

export function RFQCTA({ locale }: RFQCTAProps) {
  const dict = getDictionary(locale);
  const h = dict.home;

  return (
    <section className="py-16 lg:py-24 border-t border-border/20 section-auto-vis">
      <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl border border-border/40 bg-card/60">
          <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
            <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-primary/5 blur-[100px]" />
            <div className="absolute bottom-0 left-0 w-[300px] h-[300px] rounded-full bg-primary/5 blur-[80px]" />
          </div>

          <div className="relative grid lg:grid-cols-2 gap-8 lg:gap-12 items-center p-7 lg:p-14">
            {/* Left: CTA Copy */}
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold tracking-tighter text-foreground">
                {h.rfqHeading}
              </h2>
              <p className="mt-4 text-muted-foreground leading-relaxed max-w-[52ch]">
                {h.rfqSub}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href={localePath(locale, "/quote")}
                  className={cn(buttonVariants({ variant: "default", size: "lg" }), "rounded-md gap-2")}
                >
                  {h.rfqBtnPrimary} <ArrowRight weight="bold" className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={`mailto:${SITE.contact.email}`}
                  className={cn(buttonVariants({ variant: "outline", size: "lg" }), "rounded-md gap-2")}
                >
                  <Envelope weight="bold" className="h-4 w-4" aria-hidden="true" />
                  {h.rfqBtnEmail}
                </a>
                <a
                  href={SITE.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "rounded-md gap-2 border-[#25D366]/40 text-[#25D366] hover:bg-[#25D366]/10"
                  )}
                >
                  <WhatsappLogo weight="fill" className="h-4 w-4" aria-hidden="true" />
                  {SITE.contact.whatsappDisplay}
                </a>
              </div>
            </div>

            {/* Right: Verified Internal Resource Links */}
            <div className="lg:border-l lg:border-border/40 lg:pl-12">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">
                {h.rfqResourcesTitle}
              </h3>
              <div className="space-y-3">
                {h.rfqLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={localePath(locale, link.href)}
                    className="flex items-center gap-2.5 text-sm text-muted-foreground hover:text-foreground transition-colors py-1"
                  >
                    <FileText weight="bold" className="h-4 w-4 text-primary shrink-0" aria-hidden="true" />
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
