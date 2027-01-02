import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { Badge } from "@/components/ui/badge";
import { localePath, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionary";
import { RichText, richTextPlain } from "@/components/ui/rich-text";

export function ProductsPageView({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);

  return (
    <div className="pt-24 lg:pt-32 pb-20 lg:pb-28">
      <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
        <div className="mb-12 lg:mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold tracking-tighter text-foreground">
            {dict.productsPage.title}
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-[66ch] leading-relaxed">
            <RichText locale={locale} text={dict.productsPage.subtitle} />
          </p>
        </div>

        <div className="space-y-14 lg:space-y-20">
          {dict.products.map((product, idx) => {
            const isBlueOcean = "isBlueOcean" in product && Boolean(product.isBlueOcean);
            return (
              <section
                key={product.slug}
                className={`grid lg:grid-cols-2 gap-8 lg:gap-14 items-center ${
                  idx > 0 ? "section-auto-vis" : ""
                }`}
              >
                {/* Image */}
                <div className={idx % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="relative rounded-2xl overflow-hidden border border-border/40 aspect-[4/3] bg-card/50">
                    <img
                      src={product.heroImage}
                      alt={product.heroImageAlt}
                      loading={idx === 0 ? "eager" : "lazy"}
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-tr from-background/40 via-transparent to-transparent" />
                    {isBlueOcean && (
                      <div className="absolute top-4 left-4">
                        <Badge className="bg-primary text-primary-foreground text-xs tracking-wider">
                          {dict.productsPage.badgeNew}
                        </Badge>
                      </div>
                    )}
                  </div>
                </div>

                {/* Details */}
                <div className={idx % 2 === 1 ? "lg:order-1" : ""}>
                  {isBlueOcean && (
                    <p className="text-xs font-mono font-semibold text-primary uppercase tracking-wider mb-2">
                      {dict.productsPage.skuCountLabel}
                    </p>
                  )}
                  <h2 className="text-2xl lg:text-3xl font-bold tracking-tighter text-foreground">
                    {product.name}
                  </h2>
                  <p className="mt-2 text-sm text-primary font-medium"><RichText locale={locale} text={product.subtitle} /></p>
                  <p className="mt-4 text-muted-foreground leading-relaxed">
                    <RichText locale={locale} text={product.description} />
                  </p>

                  <div className="mt-6 grid grid-cols-2 gap-3">
                    {product.specs.slice(0, 4).map((spec) => (
                      <div key={spec.label} className="rounded-lg bg-secondary/60 px-3 py-2">
                        <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
                          {spec.label}
                        </div>
                        <div className="text-sm font-medium text-foreground">{spec.value}</div>
                      </div>
                    ))}
                  </div>

                  <p className="mt-3 text-xs text-muted-foreground/90 leading-relaxed">
                    {product.specNote}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link
                      href={localePath(locale, `/products/${product.slug}`)}
                      className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
                    >
                      {dict.productsPage.viewDetails}{" "}
                      <ArrowRight weight="bold" className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <Link
                      href={localePath(locale, "/quote")}
                      className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-2 text-sm font-medium text-foreground hover:bg-secondary transition-colors"
                    >
                      {dict.productsPage.requestQuote}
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
