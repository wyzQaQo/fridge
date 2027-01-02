import Link from "next/link";
import { ArrowRight, Snowflake, Thermometer, Drop, Lightning } from "@phosphor-icons/react/dist/ssr";
import { localePath, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionary";
import { RichText } from "@/components/ui/rich-text";

const iconMap = {
  "thermal-shock-chamber": Lightning,
  "freeze-dryer": Snowflake,
  "ultra-low-freezer": Thermometer,
  "humidity-chamber": Drop,
} as const;

export function ApplicationsPageView({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);

  return (
    <div className="pt-24 lg:pt-32 pb-20 lg:pb-28">
      <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
        <div className="mb-12 lg:mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold tracking-tighter text-foreground">
            {dict.applicationsPage.title}
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-[66ch] leading-relaxed">
            <RichText locale={locale} text={dict.applicationsPage.subtitle} />
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {dict.applicationsPage.items.map((app) => {
            const Icon = iconMap[app.productSlug as keyof typeof iconMap] || Snowflake;
            const matchedProduct = dict.products.find((p) => p.slug === app.productSlug);
            return (
              <div key={app.title} className="card-container">
                <div className="group flex flex-col h-full rounded-xl border border-border/40 bg-card/45 hover:bg-card/75 hover:border-primary/35 transition-all duration-300 overflow-hidden">
                  <div className="relative aspect-[4/3] overflow-hidden bg-secondary/40">
                    <img
                      src={app.image}
                      alt={app.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-card/25 to-transparent" />
                    <div className="absolute top-3 left-3 flex h-8 w-8 items-center justify-center rounded-md bg-background/80 backdrop-blur-sm border border-border/30">
                      <Icon weight="fill" className="h-4 w-4 text-primary" aria-hidden="true" />
                    </div>
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <h2 className="text-base font-semibold tracking-tight text-foreground group-hover:text-primary transition-colors">
                      <Link href={localePath(locale, `/products/${app.productSlug}`)}>{app.title}</Link>
                    </h2>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed flex-1">
                      <RichText locale={locale} text={app.description} />
                    </p>
                    <div className="mt-4 pt-3 border-t border-border/30 flex items-center justify-between text-xs font-medium text-primary">
                      <span>{matchedProduct?.shortName ?? dict.applicationsPage.viewProduct}</span>
                      <ArrowRight weight="bold" className="h-3.5 w-3.5" aria-hidden="true" />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
