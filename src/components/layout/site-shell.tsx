import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { QuickInquiryPopover } from "@/components/layout/quick-inquiry-popover";
import { SITE } from "@/data/site";
import { LOCALES, type Locale } from "@/lib/i18n";

interface SiteShellProps {
  locale: Locale;
  children: React.ReactNode;
}

export function SiteShell({ locale, children }: SiteShellProps) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.name,
    url: SITE.url,
    logo: `${SITE.url}/logo.svg`,
    email: SITE.contact.email,
    sameAs: [SITE.social.linkedin, SITE.social.youtube],
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        email: SITE.contact.email,
        telephone: "+1-786-408-2951",
        availableLanguage: [...LOCALES],
      },
    ],
  };

  return (
    <html lang={locale} className="dark h-full antialiased" suppressHydrationWarning>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <div className="scroll-progress-bar" aria-hidden="true" />
        <script type="application/ld+json">{JSON.stringify(organizationJsonLd)}</script>
        <Header locale={locale} />
        <main className="flex-1">{children}</main>
        <Footer locale={locale} />
        <QuickInquiryPopover locale={locale} />
      </body>
    </html>
  );
}
