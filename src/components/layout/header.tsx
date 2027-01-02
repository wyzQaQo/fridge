"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { List, X, Globe } from "@phosphor-icons/react";
import { buttonVariants } from "@/components/ui/button";
import { SITE } from "@/data/site";
import { LOCALES, LOCALE_META, localePath, parsePathname, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionary";
import { cn } from "@/lib/utils";

interface HeaderProps {
  locale: Locale;
}

export function Header({ locale }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname() || "/";
  const { basePath } = parsePathname(pathname);
  const dict = getDictionary(locale);

  const navItems = [
    { label: dict.nav.products, href: "/products" },
    { label: dict.nav.thermalShock, href: "/products/thermal-shock-chamber", highlight: true },
    { label: dict.nav.applications, href: "/applications" },
    { label: dict.nav.industries, href: "/industries" },
    { label: dict.nav.technology, href: "/technology" },
    { label: dict.nav.oem, href: "/oem" },
    { label: dict.nav.resources, href: "/resources" },
    { label: dict.nav.catalog, href: "/catalog" },
    { label: dict.nav.contact, href: "/contact" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/products") {
      return basePath === "/products" || (basePath.startsWith("/products/") && basePath !== "/products/thermal-shock-chamber");
    }
    return basePath === href || basePath.startsWith(`${href}/`);
  };

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 h-16 lg:h-[72px] transition-all duration-300",
        scrolled
          ? "bg-background/85 backdrop-blur-xl border-b border-border/50"
          : "bg-background/50 backdrop-blur-md border-b border-border/20"
      )}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-full max-w-[1400px] items-center justify-between gap-3 px-4 lg:px-8"
      >
        {/* Brand Logo */}
        <Link href={localePath(locale, "/")} className="flex items-center gap-2.5 group shrink-0">
          <img
            src="/logo.svg"
            alt={`${SITE.name} logo`}
            width={36}
            height={36}
            className="h-9 w-9 rounded-md"
          />
          <span className="text-lg font-semibold tracking-tight text-foreground group-hover:text-primary transition-colors">
            {SITE.name}
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden xl:flex items-center gap-0.5">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={localePath(locale, item.href)}
              className={cn(
                "px-2.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap",
                isActive(item.href)
                  ? "text-primary bg-primary/15"
                  : item.highlight
                  ? "text-primary/90 hover:text-primary hover:bg-primary/10 border border-primary/25"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
              )}
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Desktop Language Switcher + CTA */}
        <div className="hidden xl:flex items-center gap-2.5 shrink-0">
          <div
            role="group"
            aria-label={dict.nav.languageLabel}
            className="flex items-center rounded-md border border-border/60 bg-secondary/40 p-0.5"
          >
            <Globe aria-hidden="true" className="h-3.5 w-3.5 text-muted-foreground mx-1.5" />
            {LOCALES.map((loc) => (
              <Link
                key={loc}
                href={localePath(loc, basePath)}
                hrefLang={LOCALE_META[loc].hrefLang}
                aria-current={loc === locale ? "page" : undefined}
                className={cn(
                  "px-2 py-1 text-[11px] font-medium rounded transition-colors",
                  loc === locale
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {LOCALE_META[loc].shortLabel}
              </Link>
            ))}
          </div>
          <Link
            href={localePath(locale, "/quote")}
            className={cn(buttonVariants({ variant: "default", size: "sm" }), "rounded-md whitespace-nowrap")}
          >
            {dict.nav.getQuote}
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex xl:hidden items-center gap-2">
          <div
            role="group"
            aria-label={dict.nav.languageLabel}
            className="flex items-center rounded-md border border-border/60 bg-secondary/40 p-0.5"
          >
            {LOCALES.map((loc) => (
              <Link
                key={loc}
                href={localePath(loc, basePath)}
                hrefLang={LOCALE_META[loc].hrefLang}
                className={cn(
                  "px-1.5 py-0.5 text-[11px] font-medium rounded transition-colors",
                  loc === locale
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {LOCALE_META[loc].shortLabel}
              </Link>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 text-muted-foreground hover:text-foreground"
            aria-label={dict.nav.toggleMenu}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <List className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-border bg-background/95 backdrop-blur-xl">
          <div className="flex flex-col gap-1 px-4 py-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={localePath(locale, item.href)}
                className={cn(
                  "px-3 py-2.5 text-sm rounded-md transition-colors",
                  isActive(item.href)
                    ? "text-primary bg-primary/10"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                )}
              >
                {item.label}
              </Link>
            ))}
            <div className="mt-3 pt-3 border-t border-border">
              <Link
                href={localePath(locale, "/quote")}
                className={cn(buttonVariants({ variant: "default" }), "w-full rounded-md")}
              >
                {dict.nav.getQuote}
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
