import { Envelope, WhatsappLogo, GlobeHemisphereWest, Clock, ShieldCheck } from "@phosphor-icons/react/dist/ssr";
import { SITE } from "@/data/site";
import type { Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionary";
import { RichText, richTextPlain } from "@/components/ui/rich-text";

export function ContactPageView({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const c = dict.contactPage;

  return (
    <div className="pt-24 lg:pt-32 pb-20 lg:pb-28">
      <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left: Contact Channels */}
          <div>
            <h1 className="text-4xl lg:text-5xl font-bold tracking-tighter text-foreground">
              {c.title}
            </h1>
            <p className="mt-4 text-muted-foreground leading-relaxed max-w-[54ch]">
              <RichText locale={locale} text={c.subtitle} />
            </p>

            <div className="mt-10 space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/20">
                  <Envelope weight="fill" className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-foreground">{c.emailTitle}</h2>
                  <a
                    href={`mailto:${SITE.contact.email}`}
                    className="mt-1 inline-block text-sm text-primary hover:underline"
                  >
                    {SITE.contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#25D366]/15 text-[#25D366] ring-1 ring-[#25D366]/30">
                  <WhatsappLogo weight="fill" className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-foreground">{c.whatsappTitle}</h2>
                  <div className="mt-1 flex flex-wrap items-center gap-3">
                    <span className="text-sm text-foreground font-medium">
                      {SITE.contact.whatsappDisplay}
                    </span>
                    <a
                      href={SITE.contact.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-[#25D366] hover:underline"
                    >
                      {c.whatsappAction} &rarr;
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/20">
                  <GlobeHemisphereWest weight="fill" className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-foreground">{c.operationsTitle}</h2>
                  <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                    <RichText locale={locale} text={c.operationsValue} />
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/20">
                  <Clock weight="fill" className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-sm font-semibold text-foreground">{c.hoursTitle}</h2>
                  <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                    {c.hoursValue}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Industrial Facility Image */}
          <div className="space-y-6">
            <div className="relative rounded-2xl overflow-hidden border border-border/40 aspect-[4/3] bg-card/40">
              <img
                src="/images/factory-production.webp"
                alt={c.imageAlt}
                fetchPriority="high"
                decoding="async"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/85 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5">
                <p className="text-base font-semibold text-foreground">{c.imageCaptionTitle}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{c.imageCaptionSub}</p>
              </div>
            </div>

            {/* Legal / Impressum Disclosure */}
            <section
              id="legal"
              className="rounded-xl border border-border/40 bg-card/45 p-5 lg:p-6"
            >
              <div className="flex items-center gap-2 mb-2.5">
                <ShieldCheck weight="fill" className="h-5 w-5 text-primary shrink-0" aria-hidden="true" />
                <h2 className="text-sm font-semibold text-foreground">{c.legalTitle}</h2>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">{c.legalBody}</p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
