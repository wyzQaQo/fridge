import { SITE } from "@/data/site";
import { type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionary";

interface WhyChooseUsProps {
  locale: Locale;
}

export function WhyChooseUs({ locale }: WhyChooseUsProps) {
  const dict = getDictionary(locale);
  const h = dict.home;

  return (
    <section className="py-16 lg:py-24 border-t border-border/20 section-auto-vis">
      <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left: Real factory photo + honest readiness badges */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden border border-border/40 aspect-[4/3] bg-card/40">
              <img
                src="/images/factory-production.webp"
                alt={h.whyImageAlt}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-background/50 via-transparent to-transparent" />
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {SITE.complianceTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-card border border-primary/25 px-3 py-1.5 text-xs font-semibold text-primary tracking-wide"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Right: Engineering commitment */}
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold tracking-tighter text-foreground">
              {h.whyHeading}
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">{h.whySub}</p>

            <div className="mt-8 grid grid-cols-2 gap-5">
              {h.whyMetrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl border border-border/40 bg-card/40 p-4"
                >
                  <div className="text-xl lg:text-2xl font-bold text-foreground tracking-tight">
                    {metric.value}
                  </div>
                  <div className="mt-1 text-xs sm:text-sm text-muted-foreground">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
