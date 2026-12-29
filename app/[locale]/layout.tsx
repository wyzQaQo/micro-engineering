import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { routing, locales, type Locale } from "@/i18n/routing";
import { notFound } from "next/navigation";
import { siteConfig } from "@/lib/site-config";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: "100Attach | Mini Excavator Tiltrotators & Mulchers",
  description:
    "Hydraulic tiltrotators (1.8-8t), skid steer forestry mulchers, breakers, augers & couplers engineered for compact machinery. Direct quotes from 100Attach.",
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as Locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();

  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: `${siteConfig.shortName} - ${siteConfig.name}`,
    url: siteConfig.url,
    logo: siteConfig.logoUrl,
    email: siteConfig.email,
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        email: siteConfig.email,
        telephone: siteConfig.whatsappDisplay,
        availableLanguage: ["English", "German", "French", "Spanish"],
      },
    ],
  };

  return (
    <html
      lang={locale}
      className={`${GeistSans.variable} ${GeistMono.variable} h-full antialiased dark`}
      dir="ltr"
    >
      <body className="min-h-full flex flex-col bg-[#0a0f1a] text-[#f1f5f9] font-sans">
        <script type="application/ld+json">{JSON.stringify(orgSchema)}</script>
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
