import Link from "next/link";
import { Envelope, WhatsappLogo, LinkedinLogo, YoutubeLogo } from "@phosphor-icons/react/dist/ssr";
import { SITE } from "@/data/site";
import { LOCALES, LOCALE_META, localePath, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionary";

interface FooterProps {
  locale: Locale;
}

export function Footer({ locale }: FooterProps) {
  const dict = getDictionary(locale);

  const columns = [
    {
      title: dict.footer.columns.products,
      links: [
        { label: dict.footer.links.thermalShock, href: "/products/thermal-shock-chamber" },
        { label: dict.footer.links.freezeDryer, href: "/products/freeze-dryer" },
        { label: dict.footer.links.ultraLowFreezer, href: "/products/ultra-low-freezer" },
        { label: dict.footer.links.humidityChamber, href: "/products/humidity-chamber" },
      ],
    },
    {
      title: dict.footer.columns.solutions,
      links: [
        { label: dict.footer.links.applications, href: "/applications" },
        { label: dict.footer.links.industries, href: "/industries" },
        { label: dict.footer.links.technology, href: "/technology" },
        { label: dict.footer.links.oem, href: "/oem" },
      ],
    },
    {
      title: dict.footer.columns.resources,
      links: [
        { label: dict.footer.links.resources, href: "/resources" },
        { label: dict.footer.links.catalog, href: "/catalog" },
        { label: dict.footer.links.quote, href: "/quote" },
        { label: dict.footer.links.contact, href: "/contact" },
      ],
    },
  ];

  return (
    <footer className="border-t border-border/50 bg-card section-auto-vis">
      <div className="mx-auto max-w-[1400px] px-4 lg:px-8 py-14 lg:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-10">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href={localePath(locale, "/")} className="flex items-center gap-2.5 mb-4">
              <img
                src="/logo.svg"
                alt={`${SITE.name} logo`}
                width={36}
                height={36}
                className="h-9 w-9 rounded-md"
              />
              <span className="text-lg font-semibold tracking-tight text-foreground">
                {SITE.name}
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-[30ch] mb-4">
              {dict.footer.description}
            </p>
            <div className="flex items-center gap-3">
              <a
                href={SITE.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="100Freeze LinkedIn"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <LinkedinLogo className="h-5 w-5" />
              </a>
              <a
                href={SITE.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="100Freeze YouTube"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <YoutubeLogo className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Navigation Columns */}
          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-4">
                {col.title}
              </h3>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={localePath(locale, link.href)}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Direct Contact Column */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-4">
              {dict.footer.columns.contact}
            </h3>
            <ul className="space-y-3">
              <li>
                <a
                  href={`mailto:${SITE.contact.email}`}
                  className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  <Envelope weight="fill" className="h-4 w-4 text-primary shrink-0" />
                  <span>{SITE.contact.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-[#25D366] transition-colors"
                >
                  <WhatsappLogo weight="fill" className="h-4 w-4 text-[#25D366] shrink-0" />
                  <span>{SITE.contact.whatsappDisplay}</span>
                </a>
              </li>
            </ul>
            <div className="mt-5 flex flex-wrap gap-1.5">
              {LOCALES.map((loc) => (
                <Link
                  key={loc}
                  href={localePath(loc, "/")}
                  hrefLang={LOCALE_META[loc].hrefLang}
                  className="text-[11px] px-2 py-0.5 rounded border border-border/50 text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
                >
                  {LOCALE_META[loc].nativeName}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border/50 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} {SITE.name}. {dict.footer.rights}
          </p>
          <div className="flex flex-wrap items-center gap-5 text-xs text-muted-foreground">
            <a href={`mailto:${SITE.contact.email}`} className="hover:text-foreground transition-colors">
              {SITE.contact.email}
            </a>
            <a
              href={SITE.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground transition-colors"
            >
              WhatsApp: {SITE.contact.whatsappDisplay}
            </a>
            <Link href={localePath(locale, "/contact")} className="hover:text-foreground transition-colors">
              {dict.footer.links.contact}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
