import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle, Envelope, CaretDown } from "@phosphor-icons/react/dist/ssr";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SITE } from "@/data/site";
import { cn } from "@/lib/utils";
import { localePath, type Locale } from "@/lib/i18n";
import { getDictionary, getProductBySlug } from "@/lib/dictionary";
import { absoluteLocaleUrl } from "@/lib/seo";
import { RichText, richTextPlain } from "@/components/ui/rich-text";

interface ProductDetailViewProps {
  locale: Locale;
  slug: string;
}

export function ProductDetailView({ locale, slug }: ProductDetailViewProps) {
  const dict = getDictionary(locale);
  const product = getProductBySlug(locale, slug);
  if (!product) {
    notFound();
  }

  const labels = dict.productDetail;
  const isBlueOcean = "isBlueOcean" in product && Boolean(product.isBlueOcean);
  const skus = "skus" in product && Array.isArray(product.skus) ? product.skus : [];
  const selectionGuide =
    "selectionGuide" in product && Array.isArray(product.selectionGuide)
      ? product.selectionGuide
      : [];

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: richTextPlain(product.description),
    image: `${SITE.url}${product.heroImage}`,
    brand: {
      "@type": "Brand",
      name: SITE.name,
    },
    url: absoluteLocaleUrl(locale, `/products/${product.slug}`),
  };

  return (
    <div className="pt-24 lg:pt-32 pb-20 lg:pb-28">
      <script type="application/ld+json">{JSON.stringify(productJsonLd)}</script>

      <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
        {/* Product Hero */}
        <section className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center mb-16 lg:mb-24">
          <div>
            <Badge
              variant="secondary"
              className="w-fit text-xs tracking-wider rounded-md border-primary/25 text-primary bg-primary/10 mb-4"
            >
              {isBlueOcean ? labels.blueOceanBadge : labels.badge}
            </Badge>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tighter leading-[1.08] text-foreground">
              {product.name}
            </h1>
            <p className="mt-3 text-primary font-medium"><RichText locale={locale} text={product.subtitle} /></p>
            <p className="mt-5 text-muted-foreground leading-relaxed"><RichText locale={locale} text={product.description} /></p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={localePath(locale, "/quote")}
                className={cn(buttonVariants({ variant: "default", size: "lg" }), "rounded-md gap-2")}
              >
                {labels.requestQuote} <ArrowRight weight="bold" className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href={localePath(locale, "/resources")}
                className={cn(buttonVariants({ variant: "outline", size: "lg" }), "rounded-md")}
              >
                {labels.viewGuides}
              </Link>
            </div>
          </div>

          <div className="relative rounded-2xl overflow-hidden border border-border/40 aspect-[4/3] bg-card/50">
            <img
              src={product.heroImage}
              alt={product.heroImageAlt}
              fetchPriority="high"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </div>
        </section>

        {/* Engineered SKUs Section (Blue-Ocean 3 Models) */}
        {skus.length > 0 && (
          <section className="mb-16 lg:mb-24 section-auto-vis">
            <div className="mb-8 lg:mb-10">
              <h2 className="text-2xl lg:text-3xl font-bold tracking-tighter text-foreground">
                {labels.skusHeading}
              </h2>
              <p className="mt-2 text-muted-foreground max-w-[68ch] leading-relaxed">
                {labels.skusSub}
              </p>
            </div>

            <div className="space-y-8">
              {skus.map((sku) => (
                <article
                  key={sku.code}
                  id={sku.code.toLowerCase()}
                  className="card-container rounded-2xl border border-border/40 bg-card/50 overflow-hidden scroll-mt-24"
                >
                  <div className="grid lg:grid-cols-[420px_1fr] gap-6 lg:gap-8 p-5 lg:p-8 items-start">
                    <div className="relative rounded-xl overflow-hidden border border-border/40 aspect-[4/3] bg-secondary/40">
                      <img
                        src={sku.image}
                        alt={sku.imageAlt}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-2.5 mb-2">
                        <span className="font-mono text-sm font-bold text-primary bg-primary/10 border border-primary/30 px-2.5 py-0.5 rounded">
                          {sku.code}
                        </span>
                        <Badge variant="secondary" className="text-xs rounded-md">
                          {sku.badge}
                        </Badge>
                      </div>

                      <h3 className="text-xl lg:text-2xl font-bold tracking-tight text-foreground">
                        {sku.name}
                      </h3>
                      <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                        {sku.summary}
                      </p>

                      {/* SKU Spec Grid */}
                      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-2.5">
                        {sku.specs.map((sp) => (
                          <div
                            key={sp.label}
                            className="rounded-lg bg-background/60 border border-border/30 px-3 py-2"
                          >
                            <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
                              {sp.label}
                            </div>
                            <div className="text-xs sm:text-sm font-medium text-foreground mt-0.5">
                              {sp.value}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Use Cases */}
                      <ul className="mt-5 space-y-1.5">
                        {sku.useCases.map((uc) => (
                          <li key={uc} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <CheckCircle
                              weight="fill"
                              className="h-4 w-4 text-primary shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{uc}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-6 flex flex-wrap gap-3">
                        <Link
                          href={localePath(locale, `/quote?model=${encodeURIComponent(sku.code)}`)}
                          className={cn(
                            buttonVariants({ variant: "default", size: "sm" }),
                            "rounded-md gap-1.5"
                          )}
                        >
                          {labels.requestSkuQuote}{" "}
                          <ArrowRight weight="bold" className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                        <a
                          href={`mailto:${SITE.contact.email}?subject=${encodeURIComponent(
                            `Datasheet & RFQ: ${sku.code}`
                          )}`}
                          className={cn(
                            buttonVariants({ variant: "outline", size: "sm" }),
                            "rounded-md gap-1.5"
                          )}
                        >
                          <Envelope weight="bold" className="h-3.5 w-3.5" aria-hidden="true" />
                          {SITE.contact.email}
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Engineering Selection Matrix */}
        {selectionGuide.length > 0 && (
          <section className="mb-16 lg:mb-24 section-auto-vis">
            <div className="mb-6">
              <h2 className="text-2xl lg:text-3xl font-bold tracking-tighter text-foreground">
                {labels.selectionGuideHeading}
              </h2>
              <p className="mt-2 text-muted-foreground max-w-[68ch] leading-relaxed">
                {labels.selectionGuideSub}
              </p>
            </div>

            <div className="overflow-x-auto rounded-xl border border-border/40 bg-card/40">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-border/50 bg-secondary/40 text-xs uppercase tracking-wider text-muted-foreground">
                    <th className="py-3.5 px-4 font-semibold">{labels.tableHeaders.criterion}</th>
                    <th className="py-3.5 px-4 font-semibold text-primary">
                      {labels.tableHeaders.cts250}
                    </th>
                    <th className="py-3.5 px-4 font-semibold text-primary">
                      {labels.tableHeaders.evts480}
                    </th>
                    <th className="py-3.5 px-4 font-semibold text-primary">
                      {labels.tableHeaders.evts1000}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/30">
                  {selectionGuide.map((row) => (
                    <tr key={row.criterion} className="hover:bg-secondary/20 transition-colors">
                      <th scope="row" className="py-3.5 px-4 font-semibold text-foreground">
                        {row.criterion}
                      </th>
                      <td className="py-3.5 px-4 text-muted-foreground">{row.cts250}</td>
                      <td className="py-3.5 px-4 text-muted-foreground">{row.evts480}</td>
                      <td className="py-3.5 px-4 text-muted-foreground">{row.evts1000}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Key Features */}
        <section className="mb-16 lg:mb-24 section-auto-vis">
          <h2 className="text-2xl lg:text-3xl font-bold tracking-tighter mb-8">
            {labels.keyFeaturesHeading}
          </h2>
          <div className="grid sm:grid-cols-2 gap-4 lg:gap-6">
            {product.features.map((f) => (
              <Card key={f.title} className="border-border/40 bg-card/45 p-5 lg:p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle
                    weight="fill"
                    className="h-5 w-5 text-primary mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-base font-semibold text-foreground">{f.title}</h3>
                    <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">
                      {f.description}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Technical Specifications */}
        <section className="mb-16 lg:mb-24 section-auto-vis">
          <h2 className="text-2xl lg:text-3xl font-bold tracking-tighter mb-8">
            {labels.specsHeading}
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-px bg-border/30 rounded-xl overflow-hidden border border-border/30">
            {product.specs.map((spec) => (
              <div key={spec.label} className="bg-card/60 px-4 lg:px-6 py-4">
                <div className="text-[10px] uppercase tracking-wider text-muted-foreground mb-1">
                  {spec.label}
                </div>
                <div className="text-sm font-medium text-foreground">{spec.value}</div>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm text-muted-foreground leading-relaxed max-w-[76ch]">
            {product.specNote}
          </p>
        </section>

        {/* Applications */}
        <section className="mb-16 lg:mb-24 section-auto-vis">
          <h2 className="text-2xl lg:text-3xl font-bold tracking-tighter mb-6">
            {labels.applicationsHeading}
          </h2>
          <div className="flex flex-wrap gap-2">
            {product.applications.map((app) => (
              <Badge key={app} variant="secondary" className="rounded-md text-sm px-3 py-1.5">
                {app}
              </Badge>
            ))}
          </div>
        </section>

        {/* Smooth Native <details> FAQ using interpolate-size: allow-keywords */}
        <section className="mb-16 lg:mb-24 section-auto-vis">
          <h2 className="text-2xl lg:text-3xl font-bold tracking-tighter mb-6">
            {labels.faqHeading}
          </h2>
          <div className="max-w-3xl divide-y divide-border/40 rounded-xl border border-border/40 bg-card/40">
            {product.faqs.map((faq) => (
              <details key={faq.q} className="group px-5 py-4">
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none text-sm sm:text-base font-medium text-foreground hover:text-primary transition-colors">
                  <span>{faq.q}</span>
                  <CaretDown
                    weight="bold"
                    aria-hidden="true"
                    className="h-4 w-4 text-muted-foreground shrink-0 transition-transform duration-200 group-open:rotate-180"
                  />
                </summary>
                <p className="pt-3 text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="rounded-2xl border border-border/40 bg-card/55 p-8 lg:p-12 text-center section-auto-vis">
          <h2 className="text-2xl lg:text-3xl font-bold tracking-tighter">{labels.ctaHeading}</h2>
          <p className="mt-3 text-muted-foreground max-w-[56ch] mx-auto leading-relaxed">
            {labels.ctaSub}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href={localePath(locale, "/quote")}
              className={cn(buttonVariants({ variant: "default", size: "lg" }), "rounded-md gap-2")}
            >
              {labels.ctaButton} <ArrowRight weight="bold" className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={`mailto:${SITE.contact.email}`}
              className={cn(buttonVariants({ variant: "outline", size: "lg" }), "rounded-md gap-2")}
            >
              <Envelope weight="bold" className="h-4 w-4" aria-hidden="true" />
              {labels.ctaEmail}
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
