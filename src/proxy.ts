import { NextResponse, type NextRequest } from "next/server";
import { AUDIENCES } from "@/content/audiences";
import type { Audience } from "@/content/types";
import {
  DEFAULT_LOCALE,
  LOCALE_COOKIE,
  hasLocale,
  localizeHref,
  stripLocale,
  type Locale,
} from "@/i18n/config";

/** Best supported locale in an `Accept-Language` header, in the browser's order of preference. */
function fromAcceptLanguage(header: string | null): Locale {
  if (!header) return DEFAULT_LOCALE;
  const ranked = header
    .split(",")
    .map((part, index) => {
      const [tag = "", ...params] = part.trim().split(";");
      const q = params.map((p) => p.trim()).find((p) => p.startsWith("q="));
      return { lang: tag.toLowerCase().split("-")[0], q: q ? Number(q.slice(2)) : 1, index };
    })
    .filter((entry) => entry.q > 0)
    .sort((a, b) => b.q - a.q || a.index - b.index);
  return ranked.map((entry) => entry.lang).find(hasLocale) ?? DEFAULT_LOCALE;
}

/** The language picked with the switch, else the browser's. */
function preferredLocale(request: NextRequest): Locale {
  const chosen = request.cookies.get(LOCALE_COOKIE)?.value;
  if (chosen && hasLocale(chosen)) return chosen;
  return fromAcceptLanguage(request.headers.get("accept-language"));
}

const isAudience = (value: string | null): value is Audience =>
  AUDIENCES.includes(value as Audience);

/**
 * Every page lives under `app/[lang]`. English is served without a prefix (`/projects` is
 * rewritten to `/en/projects`), French under `/fr`. A visitor without a prefix whose browser
 * (or earlier choice) prefers French is redirected to the French page.
 */
export function proxy(request: NextRequest) {
  const { pathname, search, searchParams } = request.nextUrl;
  const prefix = pathname.split("/")[1] ?? "";

  // English has no public prefix: `/en/…` goes to its canonical URL.
  if (prefix === DEFAULT_LOCALE) {
    const url = request.nextUrl.clone();
    url.pathname = stripLocale(pathname);
    return NextResponse.redirect(url);
  }

  const prefixed = hasLocale(prefix);
  const locale = prefixed ? prefix : preferredLocale(request);
  if (!prefixed && locale !== DEFAULT_LOCALE) {
    return NextResponse.redirect(
      new URL(localizeHref(`${pathname}${search}`, locale), request.url),
    );
  }

  // `/?for=build` stays the shareable URL; it serves the prerendered `/for/build`.
  const path = stripLocale(pathname);
  const audience = searchParams.get("for");
  const target = path === "/" && isAudience(audience) ? `/for/${audience}` : path;
  if (prefixed && target === path) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${target === "/" ? "" : target}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Pages only: no Next.js internals, no files (`.ico`, `.xml`, `.webp`…), no OG images.
  matcher: ["/((?!_next/|api/|.*\\.|.*opengraph-image).*)"],
};
