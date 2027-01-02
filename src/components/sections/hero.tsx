import Link from "next/link";
import { ArrowRight, Cube, Lightning } from "@phosphor-icons/react/dist/ssr";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { localePath, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionary";
import { RichText, richTextPlain } from "@/components/ui/rich-text";

interface HeroProps {
  locale: Locale;
}

export function Hero({ locale }: HeroProps) {
  const dict = getDictionary(locale);
  const h = dict.home;

  return (
    <section className="relative min-h-[92dvh] flex items-center overflow-hidden pt-20 lg:pt-[88px] pb-12">
      {/* Background atmospheric glow */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/4 -left-20 w-[500px] h-[500px] rounded-full bg-primary/5 blur-[120px]" />
        <div className="absolute bottom-1/4 -right-20 w-[400px] h-[400px] rounded-full bg-primary/8 blur-[100px]" />
      </div>

      {/* Subtle technical grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        aria-hidden="true"
        style={{
          backgroundImage:
            "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <div className="relative mx-auto max-w-[1400px] px-4 lg:px-8 w-full space-y-10">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Text Column */}
          <div className="flex flex-col gap-5 lg:gap-7">
            <Badge
              variant="secondary"
              className="w-fit text-xs tracking-wider rounded-md border-primary/25 text-primary bg-primary/10"
            >
              {h.badge}
            </Badge>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tighter leading-[1.06] text-foreground">
              {h.heroTitleLine1}
              <br />
              <span className="text-primary">{h.heroTitleAccent}</span>
              <br />
              {h.heroTitleLine3}
            </h1>

            <p className="text-base lg:text-lg text-muted-foreground leading-relaxed max-w-[52ch]">
              <RichText locale={locale} text={h.heroSubtitle} />
            </p>

            <div className="flex flex-wrap gap-3">
              <Link
                href={localePath(locale, "/quote")}
                className={cn(buttonVariants({ variant: "default", size: "lg" }), "rounded-md gap-2")}
              >
                {h.ctaPrimary} <ArrowRight weight="bold" className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href={localePath(locale, "/products/thermal-shock-chamber")}
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "rounded-md gap-2 border-primary/40 text-primary hover:bg-primary/10"
                )}
              >
                <Lightning weight="fill" className="h-4 w-4" aria-hidden="true" />
                {h.ctaSecondary}
              </Link>
            </div>

            {/* Honest engineering pillars */}
            <div className="flex flex-wrap gap-6 pt-4 border-t border-border/50">
              {h.heroPillars.map((pillar) => (
                <div key={pillar.label}>
                  <div className="text-lg font-bold text-foreground tracking-tight">
                    {pillar.value}
                  </div>
                  <div className="text-xs text-muted-foreground">{pillar.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Visual Column */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden border border-border/40 bg-card/60 aspect-[4/3]">
              <img
                src="/images/hero-cryo-system.webp"
                alt={h.heroImageAlt}
                fetchPriority="high"
                decoding="async"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/85 via-background/15 to-transparent" />

              {/* Floating spec cards */}
              <div className="absolute bottom-4 left-4 right-4 grid grid-cols-3 gap-2">
                {h.heroSpecs.map((spec) => (
                  <div
                    key={spec.label}
                    className="rounded-lg bg-background/85 backdrop-blur-md border border-border/40 px-3 py-2"
                  >
                    <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
                      {spec.label}
                    </div>
                    <div className="text-xs sm:text-sm font-semibold text-foreground">
                      {spec.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div
              aria-hidden="true"
              className="hidden lg:flex absolute -top-5 -right-5 w-20 h-20 rounded-full border border-primary/25 bg-primary/10 items-center justify-center"
            >
              <Cube weight="fill" className="h-7 w-7 text-primary/60" />
            </div>
          </div>
        </div>

        {/* Blue-Ocean Spotlight Strip: Cascade -86C Bioprocessing & EV Thermal-Shock */}
        <div className="rounded-2xl border border-primary/30 bg-card/70 p-6 lg:p-8">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-6">
            <div>
              <Badge
                variant="secondary"
                className="text-[11px] tracking-wider rounded-md border-primary/30 text-primary bg-primary/15 mb-2"
              >
                {h.blueOceanBanner.badge}
              </Badge>
              <h2 className="text-xl lg:text-2xl font-bold tracking-tight text-foreground">
                {h.blueOceanBanner.title}
              </h2>
              <p className="mt-2 text-sm text-muted-foreground max-w-[78ch] leading-relaxed">
                <RichText locale={locale} text={h.blueOceanBanner.description} />
              </p>
            </div>
            <Link
              href={localePath(locale, "/products/thermal-shock-chamber")}
              className={cn(
                buttonVariants({ variant: "default", size: "sm" }),
                "rounded-md gap-1.5 shrink-0 w-fit"
              )}
            >
              {h.blueOceanBanner.cta} <ArrowRight weight="bold" className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-3 lg:gap-4">
            {h.blueOceanBanner.skus.map((sku) => (
              <Link
                key={sku.code}
                href={localePath(locale, `/products/thermal-shock-chamber#${sku.code.toLowerCase()}`)}
                className="group rounded-xl border border-border/50 bg-background/60 hover:border-primary/50 hover:bg-background/90 p-4 transition-colors"
              >
                <div className="text-xs font-mono font-semibold text-primary">{sku.code}</div>
                <div className="mt-1 text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                  {sku.title}
                </div>
                <div className="mt-1.5 text-xs text-muted-foreground">{sku.spec}</div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
