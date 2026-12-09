/**
 * Locales and URL rules. English, the default, lives at the root (`/projects`); French under
 * `/fr` (`/fr/projects`). `src/proxy.ts` picks the locale for root URLs.
 */
export const LOCALES = ["en", "fr"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";

/** Set by the language switch; wins over the browser's languages. */
export const LOCALE_COOKIE = "NEXT_LOCALE";

/** A value per locale: every locale must be filled in. */
export type Localized<T> = Record<Locale, T>;

export const hasLocale = (value: string): value is Locale =>
  (LOCALES as readonly string[]).includes(value);

/** Name of each language, written in that language. */
export const LOCALE_NAMES: Localized<string> = { en: "English", fr: "Français" };

/** Label of the link to each language, written in that language. */
export const LOCALE_SWITCH_LABELS: Localized<string> = {
  en: "Read in English",
  fr: "Lire en français",
};

/** Open Graph `og:locale` per locale. */
export const OG_LOCALES: Localized<string> = { en: "en_CA", fr: "fr_CA" };

/** Locale of a pathname: its prefix if it has one, else the default. */
export function localeOf(pathname: string): Locale {
  const first = pathname.split("/")[1] ?? "";
  return hasLocale(first) ? first : DEFAULT_LOCALE;
}

/** Pathname without its locale prefix: `/fr/projects` → `/projects`, `/fr` → `/`. */
export function stripLocale(pathname: string): string {
  const first = pathname.split("/")[1] ?? "";
  if (!hasLocale(first)) return pathname || "/";
  return pathname.slice(first.length + 1) || "/";
}

/**
 * Href in the given locale for a site-relative href (`/projects`, `/#contact`, `/?for=build`).
 * External links and in-page anchors are returned as they are.
 */
export function localizeHref(href: string, locale: Locale): string {
  if (!href.startsWith("/") || href.startsWith("//")) return href;
  const [, path = "/", rest = ""] = /^([^?#]*)(.*)$/.exec(href) ?? [];
  const bare = stripLocale(path);
  if (locale === DEFAULT_LOCALE) return `${bare}${rest}`;
  return `/${locale}${bare === "/" ? "" : bare}${rest}`;
}
