import Link from "next/link";
import { ArrowRight, Factory, Flask, Pill, Lightning } from "@phosphor-icons/react/dist/ssr";
import { Card } from "@/components/ui/card";
import { localePath, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionary";
import { richTextPlain } from "@/components/ui/rich-text";

const industryIcons: Record<
  string,
  React.ComponentType<{ className?: string; weight?: "fill" }>
> = {
  "ev-battery-power": Lightning,
  "bioprocessing-pharma": Pill,
  "food-processing": Factory,
  "laboratory-research": Flask,
};

interface IndustriesProps {
  locale: Locale;
}

export function Industries({ locale }: IndustriesProps) {
  const dict = getDictionary(locale);

  return (
    <section className="py-16 lg:py-24 border-t border-border/20 section-auto-vis">
      <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
        <div className="mb-10 lg:mb-14">
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tighter text-foreground">
            {dict.home.industriesHeading}
          </h2>
          <p className="mt-3 text-muted-foreground max-w-[60ch] leading-relaxed">
            {dict.home.industriesSub}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {dict.industries.items.map((industry) => {
            const Icon = industryIcons[industry.slug] || Factory;
            return (
              <div key={industry.slug} className="card-container">
                <Link
                  href={localePath(locale, `/industries#${industry.slug}`)}
                  className="group block h-full"
                >
                  <Card className="relative overflow-hidden border-border/40 bg-card/50 hover:bg-card/80 hover:border-primary/35 transition-all duration-300 h-full">
                    <div className="relative h-44 overflow-hidden bg-secondary/40">
                      <img
                        src={industry.image}
                        alt={industry.imageAlt}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent" />
                      <div className="absolute top-3 left-3 flex h-8 w-8 items-center justify-center rounded-md bg-background/80 backdrop-blur-sm border border-border/30">
                        <Icon weight="fill" className="h-4 w-4 text-primary" aria-hidden="true" />
                      </div>
                    </div>
                    <div className="p-4 lg:p-5">
                      <h3 className="text-base font-semibold tracking-tight text-foreground group-hover:text-primary transition-colors">
                        {industry.name}
                      </h3>
                      <p className="mt-2 text-sm text-muted-foreground leading-relaxed line-clamp-3">
                        {richTextPlain(industry.description)}
                      </p>
                      <div className="mt-3 flex items-center gap-1 text-xs font-medium text-primary">
                        {dict.home.exploreIndustry}{" "}
                        <ArrowRight weight="bold" className="h-3 w-3" aria-hidden="true" />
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
