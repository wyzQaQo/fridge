import Link from "next/link";
import { ArrowRight, MapPin } from "@phosphor-icons/react/dist/ssr";
import { Card } from "@/components/ui/card";
import { localePath, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionary";

interface CaseStudiesProps {
  locale: Locale;
}

export function CaseStudies({ locale }: CaseStudiesProps) {
  const dict = getDictionary(locale);
  const h = dict.home;

  return (
    <section className="py-16 lg:py-24 border-t border-border/20 section-auto-vis">
      <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10 lg:mb-14">
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold tracking-tighter text-foreground">
              {h.deploymentsHeading}
            </h2>
            <p className="mt-3 text-muted-foreground max-w-[60ch] leading-relaxed">
              {h.deploymentsSub}
            </p>
          </div>
          <Link
            href={localePath(locale, "/applications")}
            className="flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors shrink-0"
          >
            {h.viewAllApplications}{" "}
            <ArrowRight weight="bold" className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-5 lg:gap-6">
          {h.deployments.map((item) => (
            <Card
              key={item.project}
              className="overflow-hidden border-border/40 bg-card/45 hover:bg-card/75 hover:border-primary/30 transition-all duration-300"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-secondary/40">
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 flex items-center gap-1.5 rounded-md bg-background/85 backdrop-blur-sm border border-border/40 px-2.5 py-1">
                  <MapPin weight="fill" className="h-3 w-3 text-primary" aria-hidden="true" />
                  <span className="text-xs text-foreground">{item.region}</span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-base font-semibold tracking-tight text-foreground">
                  {item.project}
                </h3>
                <p className="mt-1 text-xs text-primary font-medium">{item.scale}</p>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
