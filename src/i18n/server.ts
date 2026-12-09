import { notFound } from "next/navigation";
import { lang } from "next/root-params";
import type { Metadata } from "next";
import { ui } from "@/content/ui";
import { DEFAULT_LOCALE, LOCALES, hasLocale, localizeHref, type Locale } from "./config";

/** Locale of the page being rendered, from the `[lang]` root segment. Server Components only. */
export async function getLocale(): Promise<Locale> {
  const value = await lang();
  if (!hasLocale(value)) notFound();
  return value;
}

/** Interface copy for the page being rendered. */
export async function getUi() {
  return ui[await getLocale()];
}

/** Canonical URL and hreflang alternates of a page, given its path without locale. */
export function alternates(path: string, locale: Locale): Metadata["alternates"] {
  return {
    canonical: localizeHref(path, locale),
    languages: {
      ...Object.fromEntries(LOCALES.map((l) => [l, localizeHref(path, l)])),
      "x-default": localizeHref(path, DEFAULT_LOCALE),
    },
  };
}
