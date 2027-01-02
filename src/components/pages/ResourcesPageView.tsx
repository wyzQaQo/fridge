import Link from "next/link";
import { FileText, BookOpen, ArrowRight, Envelope } from "@phosphor-icons/react/dist/ssr";
import { SITE } from "@/data/site";
import { localePath, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionary";
import { RichText } from "@/components/ui/rich-text";

export function ResourcesPageView({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const r = dict.resourcesPage;

  return (
    <div className="pt-24 lg:pt-32 pb-20 lg:pb-28">
      <div className="mx-auto max-w-[1400px] px-4 lg:px-8">
        <div className="mb-12 lg:mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold tracking-tighter text-foreground">
            {r.title}
          </h1>
          <p className="mt-4 text-lg text-muted-foreground max-w-[66ch] leading-relaxed">
            <RichText locale={locale} text={r.subtitle} />
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
          {r.sections.map((section) => (
            <section
              key={section.category}
              className="rounded-xl border border-border/40 bg-card/45 p-6 lg:p-8"
            >
              <h2 className="text-xl font-semibold tracking-tight text-foreground flex items-center gap-2.5 mb-6">
                <BookOpen weight="fill" className="h-5 w-5 text-primary" aria-hidden="true" />
                {section.category}
              </h2>
              <div className="space-y-5">
                {section.items.map((item) => (
                  <div
                    key={item.title}
                    className="group block rounded-lg border border-border/30 bg-background/50 hover:border-primary/40 p-4 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-2.5">
                        <FileText
                          weight="bold"
                          className="h-4 w-4 text-primary mt-1 shrink-0"
                          aria-hidden="true"
                        />
                        <div>
                          <h3 className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                            <Link href={localePath(locale, item.href)}>{item.title}</Link>
                          </h3>
                          <p className="mt-1.5 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                            <RichText locale={locale} text={item.summary} />
                          </p>
                        </div>
                      </div>
                      <ArrowRight
                        weight="bold"
                        className="h-4 w-4 text-muted-foreground group-hover:text-primary shrink-0 mt-1"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>

        <section className="mt-12 rounded-2xl border border-border/40 bg-card/55 p-8 lg:p-10 text-center section-auto-vis">
          <Envelope weight="fill" className="h-8 w-8 text-primary mx-auto mb-3" aria-hidden="true" />
          <h2 className="text-xl font-semibold text-foreground">{r.customDocTitle}</h2>
          <p className="mt-2 text-sm text-muted-foreground max-w-[56ch] mx-auto leading-relaxed">
            {r.customDocSub}
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-4">
            <Link
              href={localePath(locale, "/quote")}
              className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              {r.requestDatasheet} <ArrowRight weight="bold" className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={`mailto:${SITE.contact.email}`}
              className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-2 text-sm font-medium text-foreground hover:bg-secondary transition-colors"
            >
              {SITE.contact.email}
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
