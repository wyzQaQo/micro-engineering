import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { buildPageMetadata } from "@/lib/seo";
import PageShell from "@/components/page-shell";
import HeroSection from "@/components/sections/hero-section";
import TrustBar from "@/components/sections/trust-bar";
import FeaturedBlueOceanSection from "@/components/sections/featured-blue-ocean-section";
import CategoriesSection from "@/components/sections/categories-section";
import WhyUsSection from "@/components/sections/why-us-section";
import IndustriesSection from "@/components/sections/industries-section";
import FactorySection from "@/components/sections/factory-section";
import CertificatesSection from "@/components/sections/certificates-section";
import FaqSection from "@/components/sections/faq-section";
import CTASection from "@/components/sections/cta-section";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const typedLocale = locale as Locale;
  const t = await getTranslations({ locale: typedLocale, namespace: "metadata" });

  return buildPageMetadata({
    locale: typedLocale,
    subpath: "",
    title: t("title"),
    description: t("description"),
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <PageShell>
      <HeroSection />
      <TrustBar />
      <FeaturedBlueOceanSection />
      <CategoriesSection />
      <WhyUsSection />
      <IndustriesSection />
      <FactorySection />
      <CertificatesSection />
      <FaqSection />
      <CTASection />
    </PageShell>
  );
}
