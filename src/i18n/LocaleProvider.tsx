"use client";

import { createContext, useContext, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { ui } from "@/content/ui";
import { DEFAULT_LOCALE, stripLocale, type Locale } from "./config";

const LocaleContext = createContext<Locale>(DEFAULT_LOCALE);

/** Set once in the root layout from the `[lang]` segment. */
export function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;
}

export function useLocale(): Locale {
  return useContext(LocaleContext);
}

/** Interface copy in the current locale. */
export function useUi() {
  return ui[useLocale()];
}

/**
 * Pathname without locale, the same on the server and the client: English pages are
 * prerendered at `/en/…` but shown at `/…`, and the audience pages at `/for/…` but shown at `/`.
 */
export function usePagePath(): string {
  const path = stripLocale(usePathname());
  return path.startsWith("/for/") ? "/" : path;
}
