import Link from "next/link";
import { ArrowRight, Snowflake, Thermometer, Drop, Lightning } from "@phosphor-icons/react/dist/ssr";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { localePath, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionary";
import { RichText, richTextPlain } from "@/components/ui/rich-text";

const productIcons = {
  "thermal-shock-chamber": Lightning,
  "freeze-dryer": Snowflake,
  "ultra-low-freezer": Thermometer,
  "humidity-chamber": Drop,
} as const;

interface ProductCategoriesProps {
  locale: Locale;
}

export function ProductCategories({ locale }: ProductCategoriesProps) {
  const dict = getDictionary(locale);

  return (
    <section className="py-16 lg:py-24 border-t border-border/20 section-auto-vis">
      <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
        <div className="mb-10 lg:mb-14">
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tighter text-foreground">
            {dict.home.categoriesHeading}
          </h2>
          <p className="mt-3 text-muted-foreground max-w-[60ch] leading-relaxed">
            <RichText locale={locale} text={dict.home.categoriesSub} />
          </p>
        </div>

        {/* 4-Family Grid with container-query aware cards */}
        <div className="grid md:grid-cols-2 gap-5 lg:gap-6">
          {dict.products.map((product) => {
            const Icon =
              productIcons[product.slug as keyof typeof productIcons] || Snowflake;
            const isBlueOcean = "isBlueOcean" in product && Boolean(product.isBlueOcean);
            return (
              <div key={product.slug} className="card-container">
                <Link
                  href={localePath(locale, `/products/${product.slug}`)}
                  className="group block h-full"
                >
                  <Card
                    className={`relative overflow-hidden border-border/40 bg-card/55 hover:bg-card/85 hover:border-primary/40 transition-all duration-300 h-full flex flex-col ${
                      isBlueOcean ? "ring-1 ring-primary/30" : ""
                    }`}
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-secondary/40">
                      <img
                        src={product.heroImage}
                        alt={product.heroImageAlt}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-card via-card/25 to-transparent" />
                      <div className="absolute top-3 left-3 flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-md bg-background/80 backdrop-blur-sm border border-border/40">
                          <Icon weight="fill" className="h-4 w-4 text-primary" aria-hidden="true" />
                        </div>
                        {isBlueOcean && (
                          <Badge className="text-[10px] tracking-wider bg-primary text-primary-foreground">
                            {dict.productsPage.badgeNew}
                          </Badge>
                        )}
                      </div>
                    </div>

                    <div className="p-5 lg:p-6 flex-1 flex flex-col">
                      <h3 className="text-lg lg:text-xl font-semibold tracking-tight text-foreground group-hover:text-primary transition-colors">
                        {product.name}
                      </h3>
                      <p className="mt-2 text-sm text-muted-foreground leading-relaxed line-clamp-2">
                        {richTextPlain(product.subtitle)}
                      </p>

                      <div className="mt-4 grid grid-cols-1 card-spec-grid gap-2">
                        {product.specs.slice(0, 4).map((spec) => (
                          <div
                            key={spec.label}
                            className="rounded-md bg-secondary/60 px-2.5 py-1.5 text-xs"
                          >
                            <span className="text-[10px] uppercase tracking-wider text-muted-foreground block">
                              {spec.label}
                            </span>
                            <span className="font-medium text-foreground">{spec.value}</span>
                          </div>
                        ))}
                      </div>

                      <div className="mt-5 pt-3 border-t border-border/30 flex items-center justify-between text-sm font-medium text-primary">
                        <span>{dict.home.viewDetails}</span>
                        <ArrowRight
                          weight="bold"
                          className="h-4 w-4 transition-transform group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </div>
                    </div>
                  </Card>
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
