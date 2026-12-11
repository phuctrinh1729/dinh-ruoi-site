import type { Metadata } from "next";
import { Locale, locales, site } from "./data";

const BASE = process.env.SITE_URL ?? "http://localhost:3000";

export function pageMeta(locale: Locale, path: string, title: string): Metadata {
  const alt = (l: Locale) => `${BASE}/${l}${path}`;
  return {
    title: `${title} – ${site.name[locale]}`,
    description: site.status[locale],
    alternates: {
      canonical: alt(locale),
      languages: Object.fromEntries(locales.map((l) => [l, alt(l)])),
    },
    openGraph: { title, locale: locale === "vi" ? "vi_VN" : "en_US" },
  };
}
