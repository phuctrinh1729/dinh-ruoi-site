import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { locales, Locale } from "@/lib/data";
import { LangSwitch, BottomNav } from "@/components/SiteChrome";

// Any other first segment (e.g. /favicon.ico) returns 404 instead of crashing
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  if (!locales.includes(locale)) notFound();
  return (
    <>
      <header className="site-header">
        <LangSwitch locale={locale} />
      </header>
      <main>{children}</main>
      <BottomNav locale={locale} />
    </>
  );
}
