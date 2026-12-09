"use client";

import { useCallback } from "react";
import { useRouter } from "next/navigation";
import { LOCALES, LOCALE_COOKIE, LOCALE_SWITCH_LABELS, localizeHref, type Locale } from "./config";
import { useLocale, usePagePath, useUi } from "./LocaleProvider";

/** Remembers the choice for a year, so it wins over the browser's languages on the next visit. */
export function rememberLocale(locale: Locale) {
  // oxlint-disable-next-line unicorn/no-document-cookie -- the Cookie Store API is too recent.
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax`;
}

/** Same page in another language, keeping the audience (`?for=`) and the anchor. */
export function useSwitchLocale() {
  const router = useRouter();
  const path = usePagePath();
  return useCallback(
    (locale: Locale) => {
      rememberLocale(locale);
      const { search, hash } = window.location;
      router.push(`${localizeHref(path, locale)}${search}${hash}`, { scroll: false });
    },
    [router, path],
  );
}

/** `EN · FR` in the header's top-right corner, the current language in the accent color. */
export function LanguageSwitch() {
  const current = useLocale();
  const path = usePagePath();
  const switchLocale = useSwitchLocale();
  const t = useUi();

  return (
    <ul aria-label={t.header.language} className="flex items-center gap-1.5 font-mono text-xs">
      {LOCALES.map((locale, i) => (
        <li key={locale} className="flex items-center gap-1.5">
          {i > 0 && (
            <span className="text-white/25" aria-hidden>
              ·
            </span>
          )}
          <a
            href={localizeHref(path, locale)}
            hrefLang={locale}
            lang={locale}
            aria-label={LOCALE_SWITCH_LABELS[locale]}
            aria-current={locale === current ? "true" : undefined}
            onClick={(e) => {
              e.preventDefault();
              if (locale !== current) switchLocale(locale);
            }}
            className={`inline-grid min-h-6 min-w-6 place-items-center uppercase transition-colors ${
              locale === current ? "text-accent" : "text-white/55 hover:text-fg"
            }`}
          >
            {locale}
          </a>
        </li>
      ))}
    </ul>
  );
}
