"use client";

import { useState } from "react";
import Link from "next/link";
import { useTranslations, useLocale } from "next-intl";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { HamburgerMenuIcon, ChevronDownIcon } from "@radix-ui/react-icons";
import LanguageSwitcher from "@/components/language-switcher";
import { attachmentsCatalog } from "@/lib/catalog";
import { industriesData } from "@/lib/industries";
import type { Locale } from "@/i18n/routing";

export default function Navbar() {
  const t = useTranslations("nav");
  const ti = useTranslations("industries");
  const locale = useLocale() as Locale;
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [industriesOpen, setIndustriesOpen] = useState(false);

  const localizedHref = (href: string) => {
    const clean = href.replace(/^\/+|\/+$/g, "");
    return clean ? `/${locale}/${clean}/` : `/${locale}/`;
  };

  const blueOceanItems = attachmentsCatalog.filter((p) => p.featuredBlueOcean);
  const coreItems = attachmentsCatalog.filter((p) => !p.featuredBlueOcean);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[rgba(148,163,184,0.12)] bg-[#0a0f1a]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 md:px-8">
        {/* Brand Logo */}
        <Link href={`/${locale}/`} className="flex items-center gap-2.5">
          <img
            src="/logo.svg"
            alt="100Attach Micro Engineering logo"
            width={32}
            height={32}
            className="h-8 w-8 rounded-lg"
          />
          <div className="flex flex-col leading-none">
            <span className="text-base font-bold tracking-tight text-white">
              100Attach
            </span>
            <span className="hidden text-[10px] font-medium uppercase tracking-widest text-[#94a3b8] sm:inline">
              Micro Engineering
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {/* Attachments Mega Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setProductsOpen(true)}
            onMouseLeave={() => setProductsOpen(false)}
          >
            <button
              type="button"
              onClick={() => setProductsOpen((prev) => !prev)}
              aria-expanded={productsOpen}
              className="flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium text-[#cbd5e1] transition-colors hover:text-white"
            >
              {t("products")}
              <ChevronDownIcon
                className={cn(
                  "h-3.5 w-3.5 transition-transform",
                  productsOpen && "rotate-180"
                )}
                aria-hidden="true"
              />
            </button>
            {productsOpen && (
              <div className="absolute left-0 top-full pt-1.5">
                <div className="grid w-[34rem] grid-cols-2 gap-3 rounded-xl border border-[rgba(148,163,184,0.16)] bg-[#111827] p-3 shadow-2xl">
                  <div className="space-y-1">
                    <p className="px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#f59e0b]">
                      {t("blueOceanGroup")}
                    </p>
                    {blueOceanItems.map((item) => (
                      <Link
                        key={item.slug}
                        href={localizedHref(`/attachments/${item.slug}`)}
                        onClick={() => setProductsOpen(false)}
                        className="block rounded-lg px-2.5 py-2 transition-colors hover:bg-[#1a2332]"
                      >
                        <p className="text-sm font-semibold text-white">
                          {item.shortTitle[locale]}
                        </p>
                        <p className="text-xs text-[#94a3b8]">
                          {item.carrierRange} · {item.hydraulicFlow}
                        </p>
                      </Link>
                    ))}
                    <Link
                      href={localizedHref("/attachments")}
                      onClick={() => setProductsOpen(false)}
                      className="mt-2 block rounded-lg border border-[rgba(245,158,11,0.28)] bg-[#f59e0b]/10 px-2.5 py-2 text-xs font-semibold text-[#f59e0b] transition-colors hover:bg-[#f59e0b]/20"
                    >
                      {t("allProducts")} &rarr;
                    </Link>
                  </div>

                  <div className="space-y-1 border-l border-[rgba(148,163,184,0.12)] pl-3">
                    <p className="px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#94a3b8]">
                      {t("coreGroup")}
                    </p>
                    {coreItems.map((item) => (
                      <Link
                        key={item.slug}
                        href={localizedHref(`/attachments/${item.slug}`)}
                        onClick={() => setProductsOpen(false)}
                        className="block rounded-lg px-2.5 py-1.5 text-sm text-[#cbd5e1] transition-colors hover:bg-[#1a2332] hover:text-white"
                      >
                        {item.shortTitle[locale]}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Industries Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setIndustriesOpen(true)}
            onMouseLeave={() => setIndustriesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setIndustriesOpen((prev) => !prev)}
              aria-expanded={industriesOpen}
              className="flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium text-[#cbd5e1] transition-colors hover:text-white"
            >
              {t("industries")}
              <ChevronDownIcon
                className={cn(
                  "h-3.5 w-3.5 transition-transform",
                  industriesOpen && "rotate-180"
                )}
                aria-hidden="true"
              />
            </button>
            {industriesOpen && (
              <div className="absolute left-0 top-full pt-1.5">
                <div className="w-60 rounded-xl border border-[rgba(148,163,184,0.16)] bg-[#111827] p-2 shadow-2xl">
                  {industriesData.map((ind) => (
                    <Link
                      key={ind.slug}
                      href={localizedHref(`/industries/${ind.slug}`)}
                      onClick={() => setIndustriesOpen(false)}
                      className="block rounded-lg px-3 py-2 text-sm text-[#cbd5e1] transition-colors hover:bg-[#1a2332] hover:text-white"
                    >
                      {ti(ind.messageKey)}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            href={localizedHref("/solutions")}
            className="rounded-md px-3 py-2 text-sm font-medium text-[#cbd5e1] transition-colors hover:text-white"
          >
            {t("solutions")}
          </Link>
          <Link
            href={localizedHref("/about")}
            className="rounded-md px-3 py-2 text-sm font-medium text-[#cbd5e1] transition-colors hover:text-white"
          >
            {t("about")}
          </Link>
          <Link
            href={localizedHref("/contact")}
            className="rounded-md px-3 py-2 text-sm font-medium text-[#cbd5e1] transition-colors hover:text-white"
          >
            {t("contact")}
          </Link>
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <LanguageSwitcher compact />
          <Button
            asChild
            className="bg-[#f59e0b] text-[#0a0f1a] font-semibold hover:bg-[#f59e0b]/90"
          >
            <Link href={localizedHref("/rfq")}>{t("getQuote")}</Link>
          </Button>
        </div>

        {/* Mobile Menu */}
        <div className="flex items-center gap-2 lg:hidden">
          <LanguageSwitcher compact />
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger
              aria-label="Open menu"
              className="rounded-md p-2 text-[#cbd5e1] hover:bg-[#1a2332] hover:text-white"
            >
              <HamburgerMenuIcon className="h-5 w-5" aria-hidden="true" />
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[310px] overflow-y-auto border-[rgba(148,163,184,0.14)] bg-[#111827] p-0"
            >
              <div className="flex h-full flex-col p-6">
                <div className="mb-5 flex items-center gap-2.5">
                  <img
                    src="/logo.svg"
                    alt="100Attach Micro Engineering logo"
                    width={28}
                    height={28}
                    className="h-7 w-7 rounded-md"
                  />
                  <span className="text-lg font-bold text-white">100Attach</span>
                </div>

                <nav className="flex flex-col gap-1">
                  <p className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#f59e0b]">
                    {t("blueOceanGroup")}
                  </p>
                  {blueOceanItems.map((item) => (
                    <Link
                      key={item.slug}
                      href={localizedHref(`/attachments/${item.slug}`)}
                      onClick={() => setMobileOpen(false)}
                      className="rounded-lg px-3 py-2 text-sm font-medium text-white hover:bg-[#1a2332]"
                    >
                      {item.shortTitle[locale]}
                    </Link>
                  ))}

                  <Link
                    href={localizedHref("/attachments")}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg px-3 py-2 text-sm font-semibold text-[#f59e0b] hover:bg-[#1a2332]"
                  >
                    {t("allProducts")} &rarr;
                  </Link>

                  <div className="my-2 h-px bg-[rgba(148,163,184,0.12)]" />
                  <p className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#94a3b8]">
                    {t("industries")}
                  </p>
                  {industriesData.map((ind) => (
                    <Link
                      key={ind.slug}
                      href={localizedHref(`/industries/${ind.slug}`)}
                      onClick={() => setMobileOpen(false)}
                      className="rounded-lg px-3 py-1.5 text-sm text-[#cbd5e1] hover:bg-[#1a2332] hover:text-white"
                    >
                      {ti(ind.messageKey)}
                    </Link>
                  ))}

                  <div className="my-2 h-px bg-[rgba(148,163,184,0.12)]" />
                  <Link
                    href={localizedHref("/solutions")}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg px-3 py-2 text-sm text-[#cbd5e1] hover:bg-[#1a2332] hover:text-white"
                  >
                    {t("solutions")}
                  </Link>
                  <Link
                    href={localizedHref("/about")}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg px-3 py-2 text-sm text-[#cbd5e1] hover:bg-[#1a2332] hover:text-white"
                  >
                    {t("about")}
                  </Link>
                  <Link
                    href={localizedHref("/contact")}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg px-3 py-2 text-sm text-[#cbd5e1] hover:bg-[#1a2332] hover:text-white"
                  >
                    {t("contact")}
                  </Link>
                </nav>

                <div className="mt-auto pt-6">
                  <Button
                    asChild
                    className="w-full bg-[#f59e0b] font-semibold text-[#0a0f1a] hover:bg-[#f59e0b]/90"
                  >
                    <Link
                      href={localizedHref("/rfq")}
                      onClick={() => setMobileOpen(false)}
                    >
                      {t("getQuote")}
                    </Link>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
