import Link from "next/link";
import { ArrowRight, Wrench, Fan, ShieldCheck, Cpu, Gauge } from "@phosphor-icons/react/dist/ssr";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { localePath, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionary";
import { RichText, richTextPlain } from "@/components/ui/rich-text";

const icons = {
  "cascade-compressors": Wrench,
  "low-gwp-refrigerants": Fan,
  "battery-safety": ShieldCheck,
  "plc-automation": Cpu,
  "vacuum-engineering": Gauge,
} as const;

export function TechnologyPageView({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);

  return (
    <div className="pt-24 lg:pt-32 pb-20 lg:pb-28">
      <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-14 items-center mb-14 lg:mb-20">
          <div>
            <h1 className="text-4xl lg:text-5xl font-bold tracking-tighter text-foreground">
              {dict.technologyPage.title}
            </h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-[60ch] leading-relaxed">
              <RichText locale={locale} text={dict.technologyPage.subtitle} />
            </p>
            <div className="mt-7">
              <Link
                href={localePath(locale, "/quote")}
                className={cn(buttonVariants({ variant: "default", size: "lg" }), "rounded-md gap-2")}
              >
                {dict.technologyPage.cta}{" "}
                <ArrowRight weight="bold" className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="relative rounded-2xl overflow-hidden border border-border/40 aspect-[4/3] bg-card/50">
            <img
              src="/images/cascade-compressor.webp"
              alt={dict.technologyPage.heroImageAlt}
              fetchPriority="high"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="space-y-5 lg:space-y-6 section-auto-vis">
          {dict.technologyPage.items.map((tech) => {
            const Icon = icons[tech.id as keyof typeof icons] || Wrench;
            return (
              <article
                key={tech.id}
                id={tech.id}
                className="rounded-xl border border-border/40 bg-card/45 hover:border-primary/30 transition-colors p-5 lg:p-8"
              >
                <div className="grid lg:grid-cols-[auto_1fr] gap-5 items-start">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/20 shrink-0">
                    <Icon weight="fill" className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold tracking-tight text-foreground">
                      {tech.title}
                    </h2>
                    <p className="mt-2 text-muted-foreground leading-relaxed"><RichText locale={locale} text={tech.description} /></p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {tech.specs.map((spec) => (
                        <span
                          key={spec}
                          className="text-xs px-2.5 py-1 rounded-sm bg-secondary text-muted-foreground"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
