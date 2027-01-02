import Link from "next/link";
import { ArrowRight, Wrench, Shield, Package, Gear } from "@phosphor-icons/react/dist/ssr";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { localePath, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionary";
import { RichText, richTextPlain } from "@/components/ui/rich-text";

const capIcons = [Gear, Shield, Package, Wrench] as const;

export function OemPageView({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const o = dict.oemPage;

  return (
    <div className="pt-24 lg:pt-32 pb-20 lg:pb-28">
      <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
        {/* Hero */}
        <section className="mb-14 lg:mb-20">
          <h1 className="text-4xl lg:text-5xl font-bold tracking-tighter text-foreground">
            {o.title}
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-[66ch] leading-relaxed">
            <RichText locale={locale} text={o.subtitle} />
          </p>
          <div className="mt-6">
            <Link
              href={localePath(locale, "/quote")}
              className={cn(buttonVariants({ variant: "default", size: "lg" }), "rounded-md gap-2")}
            >
              {o.ctaStart} <ArrowRight weight="bold" className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>

        {/* OEM 5-step process */}
        <section className="mb-14 lg:mb-20 section-auto-vis">
          <h2 className="text-2xl lg:text-3xl font-bold tracking-tighter mb-8">
            {o.processHeading}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {o.process.map((step) => (
              <div key={step.step} className="rounded-xl border border-border/40 bg-card/45 p-5">
                <div className="text-3xl font-bold text-primary/30 tabular-nums">{step.step}</div>
                <h3 className="mt-2 text-base font-semibold text-foreground">{step.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed"><RichText locale={locale} text={step.desc} /></p>
              </div>
            ))}
          </div>
        </section>

        {/* Capabilities */}
        <section className="mb-14 lg:mb-20 section-auto-vis">
          <h2 className="text-2xl lg:text-3xl font-bold tracking-tighter mb-8">
            {o.capabilitiesHeading}
          </h2>
          <div className="grid sm:grid-cols-2 gap-4 lg:gap-6">
            {o.capabilities.map((cap, idx) => {
              const Icon = capIcons[idx % capIcons.length];
              return (
                <div
                  key={cap.title}
                  className="rounded-xl border border-border/40 bg-card/45 p-5 lg:p-6"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/20">
                      <Icon weight="fill" className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-foreground">{cap.title}</h3>
                      <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">
                        {cap.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Compressor Brands */}
        <section className="mb-14 lg:mb-20 section-auto-vis">
          <h2 className="text-2xl lg:text-3xl font-bold tracking-tighter mb-3">
            {o.brandsHeading}
          </h2>
          <p className="text-muted-foreground mb-8 max-w-[60ch] leading-relaxed">{o.brandsSub}</p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
            {o.brands.map((brand) => (
              <div
                key={brand.name}
                className="rounded-xl border border-border/40 bg-card/45 hover:bg-card/70 hover:border-primary/30 transition-all duration-300 p-5 lg:p-6"
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <h3 className="text-lg font-semibold text-foreground">{brand.name}</h3>
                  <span className="text-xs text-muted-foreground">{brand.country}</span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  {brand.description}
                </p>
                <div className="space-y-1.5">
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                    {o.keyModelsLabel}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {brand.models.map((m) => (
                      <span
                        key={m}
                        className="text-[11px] px-2 py-0.5 rounded-sm bg-secondary text-muted-foreground"
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-4 pt-3 border-t border-border/30">
                  <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                    {o.bestForLabel}
                  </p>
                  <p className="text-xs text-primary font-medium mt-0.5">{brand.bestFor}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="rounded-2xl border border-border/40 bg-card/55 p-8 lg:p-12 text-center section-auto-vis">
          <h2 className="text-2xl lg:text-3xl font-bold tracking-tighter">{o.ctaHeading}</h2>
          <p className="mt-3 text-muted-foreground max-w-[56ch] mx-auto leading-relaxed">
            {o.ctaSub}
          </p>
          <div className="mt-6 flex flex-wrap gap-3 justify-center">
            <Link
              href={localePath(locale, "/quote")}
              className={cn(buttonVariants({ variant: "default", size: "lg" }), "rounded-md gap-2")}
            >
              {o.ctaPrimary} <ArrowRight weight="bold" className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href={localePath(locale, "/catalog")}
              className={cn(buttonVariants({ variant: "outline", size: "lg" }), "rounded-md")}
            >
              {o.ctaSecondary}
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
