"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ui, Locale } from "@/lib/data";
import { FlagVN, FlagUK } from "./Flags";

const icons = {
  home: "M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z",
  history: "M4 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4z M20 4h-7a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h8z",
  architecture: "M3 21h18 M5 21V10 M9 21V10 M15 21V10 M19 21V10 M2 10l10-6 10 6z",
  festival: "M12 3l2.6 5.3 5.9.9-4.2 4.1 1 5.8L12 16.9 6.7 19.1l1-5.8L3.5 9.2l5.9-.9z",
  visit: "M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z M12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
} as const;

function Icon({ d }: { d: string }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

// Keeps the user on the same page when switching language
function otherLocaleHref(pathname: string, target: Locale) {
  const rest = pathname.replace(/^\/(vi|en)(?=\/|$)/, "");
  return `/${target}${rest}`;
}

export function LangSwitch({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const isVi = locale === "vi";
  return (
    <div className="lang-switch" role="group" aria-label={isVi ? "Chọn ngôn ngữ" : "Choose language"}>
      <Link href={otherLocaleHref(pathname, "vi")} className={isVi ? "active" : ""} aria-label="Tiếng Việt" aria-current={isVi ? "true" : undefined}>
        <FlagVN />
      </Link>
      <Link href={otherLocaleHref(pathname, "en")} className={!isVi ? "active" : ""} aria-label="English" aria-current={!isVi ? "true" : undefined}>
        <FlagUK id="uk-switch" />
      </Link>
    </div>
  );
}

export function BottomNav({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const t = ui[locale];
  const items = [
    { href: "", label: t.home, icon: icons.home },
    { href: "/history", label: t.history, icon: icons.history },
    { href: "/architecture", label: t.architecture, icon: icons.architecture },
    { href: "/festival", label: t.festival, icon: icons.festival },
    { href: "/visit", label: t.visit, icon: icons.visit },
  ];
  const base = `/${locale}`;
  return (
    <nav className="bottom-nav" aria-label={locale === "vi" ? "Menu chính" : "Main menu"}>
      {items.map((item) => {
        const href = `${base}${item.href}`;
        const active = item.href === "" ? pathname === base || pathname === `${base}/` : pathname.startsWith(href);
        return (
          <Link key={item.href} href={href} className={active ? "active" : ""} aria-current={active ? "page" : undefined}>
            <Icon d={item.icon} />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
