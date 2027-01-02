import Link from "next/link";
import { ArrowRight, Factory, Pill, Flask, Lightning } from "@phosphor-icons/react/dist/ssr";
import { localePath, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionary";
import { RichText, richTextPlain } from "@/components/ui/rich-text";

const industryIcons: Record<
  string,
  React.ComponentType<{ className?: string; weight?: "fill" }>
> = {
  "ev-battery-power": Lightning,
  "bioprocessing-pharma": Pill,
  "food-processing": Factory,
  "laboratory-research": Flask,
};

export function IndustriesPageView({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);

  return (
    <div className="pt-24 lg:pt-32 pb-20 lg:pb-28">
      <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
        <div className="mb-12 lg:mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold tracking-tighter text-foreground">
            {dict.industries.title}
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-[66ch] leading-relaxed">
            <RichText locale={locale} text={dict.industries.subtitle} />
          </p>
        </div>

        <div className="space-y-14 lg:space-y-20">
          {dict.industries.items.map((industry, idx) => {
            const Icon = industryIcons[industry.slug] || Factory;
            const related = industry.relatedProducts
              .map((slug) => dict.products.find((p) => p.slug === slug))
              .filter((p): p is NonNullable<typeof p> => Boolean(p));

            return (
              <section
                key={industry.slug}
                id={industry.slug}
                className={`grid lg:grid-cols-2 gap-8 lg:gap-16 items-center scroll-mt-24 ${
                  idx > 0 ? "section-auto-vis" : ""
                }`}
              >
                <div className={idx % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="relative rounded-2xl overflow-hidden border border-border/40 aspect-[4/3] bg-card/50">
                    <img
                      src={industry.image}
                      alt={industry.imageAlt}
                      loading={idx === 0 ? "eager" : "lazy"}
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-tr from-background/40 via-transparent to-transparent" />
                  </div>
                </div>

                <div className={idx % 2 === 1 ? "lg:order-1" : ""}>
                  <div className="flex items-center gap-3 mb-3">
                    <Icon weight="fill" className="h-6 w-6 text-primary shrink-0" aria-hidden="true" />
                    <h2 className="text-2xl lg:text-3xl font-bold tracking-tighter text-foreground">
                      {industry.name}
                    </h2>
                  </div>
                  <p className="text-muted-foreground leading-relaxed"><RichText locale={locale} text={industry.description} /></p>

                  {related.length > 0 && (
                    <div className="mt-5">
                      <p className="text-xs uppercase tracking-wider text-muted-foreground mb-2">
                        {dict.industries.relatedEquipment}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {related.map((prod) => (
                          <Link
                            key={prod.slug}
                            href={localePath(locale, `/products/${prod.slug}`)}
                            className="text-xs px-3 py-1.5 rounded-md bg-primary/10 border border-primary/25 text-primary hover:bg-primary/20 transition-colors"
                          >
                            {prod.shortName}
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="mt-6">
                    <Link
                      href={localePath(locale, "/quote")}
                      className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors"
                    >
                      {dict.industries.ctaQuote}{" "}
                      <ArrowRight weight="bold" className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
