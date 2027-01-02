import Link from "next/link";
import { ArrowRight, Wrench, ShieldCheck, Cpu, Gauge } from "@phosphor-icons/react/dist/ssr";
import { localePath, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionary";

const icons = {
  compressors: Wrench,
  safety: ShieldCheck,
  plc: Cpu,
  vacuum: Gauge,
} as const;

interface TechnologyHighlightsProps {
  locale: Locale;
}

export function TechnologyHighlights({ locale }: TechnologyHighlightsProps) {
  const dict = getDictionary(locale);
  const h = dict.home;

  return (
    <section className="py-16 lg:py-24 border-t border-border/20 section-auto-vis">
      <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10 lg:mb-14">
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold tracking-tighter text-foreground">
              {h.techHeading}
            </h2>
            <p className="mt-3 text-muted-foreground max-w-[60ch] leading-relaxed">
              {h.techSub}
            </p>
          </div>
          <Link
            href={localePath(locale, "/technology")}
            className="flex items-center gap-2 text-sm font-medium text-primary hover:text-primary/80 transition-colors shrink-0"
          >
            {h.exploreTech} <ArrowRight weight="bold" className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {h.techCards.map((tech) => {
            const Icon = icons[tech.id as keyof typeof icons] || Wrench;
            return (
              <Link
                key={tech.id}
                href={localePath(locale, "/technology")}
                className="group rounded-xl border border-border/40 bg-card/40 hover:bg-card/70 hover:border-primary/30 transition-all duration-300 p-5 lg:p-6"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/20 mb-4 group-hover:bg-primary/15 transition-colors">
                  <Icon weight="fill" className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-base font-semibold tracking-tight text-foreground group-hover:text-primary transition-colors">
                  {tech.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {tech.description}
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
