import { Hero } from "@/components/sections/hero";
import { ProductCategories } from "@/components/sections/product-categories";
import { Industries } from "@/components/sections/industries-section";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
import { TechnologyHighlights } from "@/components/sections/technology-highlights";
import { CaseStudies } from "@/components/sections/case-studies";
import { RFQCTA } from "@/components/sections/rfq-cta";
import type { Locale } from "@/lib/i18n";

export function HomePageView({ locale }: { locale: Locale }) {
  return (
    <>
      <Hero locale={locale} />
      <ProductCategories locale={locale} />
      <Industries locale={locale} />
      <WhyChooseUs locale={locale} />
      <TechnologyHighlights locale={locale} />
      <CaseStudies locale={locale} />
      <RFQCTA locale={locale} />
    </>
  );
}
