import Link from "next/link";
import { Download } from "@phosphor-icons/react/dist/ssr";
import { catalogPages } from "@/data/catalog-pages";
import { localePath, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionary";
import { RichText, richTextPlain } from "@/components/ui/rich-text";

export function CatalogPageView({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const c = dict.catalogPage;

  return (
    <div className="pt-24 lg:pt-32 pb-20 lg:pb-28">
      <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
        <div className="mb-12 lg:mb-16">
          <div className="flex items-center gap-4 mb-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/20">
              <Download weight="fill" className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <h1 className="text-4xl lg:text-5xl font-bold tracking-tighter text-foreground">
                {c.title}
              </h1>
              <p className="text-sm text-primary font-medium mt-1"><RichText locale={locale} text={c.subtitle} /></p>
            </div>
          </div>
          <p className="text-lg text-muted-foreground max-w-[68ch] leading-relaxed mt-4">
            <RichText locale={locale} text={c.description} />
          </p>

          <div className="flex flex-wrap gap-3 mt-6">
            <Link
              href={localePath(locale, "/products/thermal-shock-chamber")}
              className="text-xs font-medium px-3 py-1.5 rounded-md border border-primary/30 text-primary bg-primary/10 hover:bg-primary/20 transition-colors"
            >
              {c.linkThermalShock} &rarr;
            </Link>
            <Link
              href={localePath(locale, "/oem")}
              className="text-xs font-medium px-3 py-1.5 rounded-md border border-border text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-colors"
            >
              {c.linkOem} &rarr;
            </Link>
            <Link
              href={localePath(locale, "/quote")}
              className="text-xs font-medium px-3 py-1.5 rounded-md border border-border text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-colors"
            >
              {c.linkQuote} &rarr;
            </Link>
          </div>
        </div>

        {/* Honest Supplier Reference Gallery */}
        <section className="section-auto-vis">
          <div className="mb-8">
            <h2 className="text-2xl font-bold tracking-tighter text-foreground">
              {c.galleryTitle}
            </h2>
            <p className="mt-2 text-sm text-muted-foreground max-w-[78ch] leading-relaxed">
              {c.galleryNote}
            </p>
          </div>

          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 lg:gap-6 space-y-4 lg:space-y-6">
            {catalogPages.map((page) => {
              const img = page.images[0];
              if (!img) return null;
              return (
                <div
                  key={page.pageNumber}
                  className="break-inside-avoid rounded-xl overflow-hidden border border-border/30 bg-card/30 hover:border-primary/30 transition-colors"
                >
                  <div className="relative">
                    <img
                      src={`/catalog/arsenbo/${img.filename}`}
                      alt={`${c.pageAltPrefix} ${page.pageNumber}`}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-auto"
                    />
                    <div className="absolute top-2 right-2 rounded-md bg-background/85 backdrop-blur-sm border border-border/30 px-2 py-0.5">
                      <span className="text-[10px] text-muted-foreground tabular-nums">
                        {page.pageNumber} / {catalogPages.length}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
