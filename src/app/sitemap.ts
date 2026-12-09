import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/profile";
import { projectHref, projects } from "@/content/projects";
import { LOCALES, localizeHref } from "@/i18n/config";

/** One entry per page and language, each listing its translations. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/projects",
    "/skills",
    "/blog",
    ...projects.en.map((p) => projectHref(p.slug)),
  ];
  const url = (path: string, locale: (typeof LOCALES)[number]) =>
    `${SITE_URL}${localizeHref(path, locale)}`;
  return paths.flatMap((path) =>
    LOCALES.map((locale) => ({
      url: url(path, locale),
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 1 : 0.7,
      alternates: { languages: Object.fromEntries(LOCALES.map((l) => [l, url(path, l)])) },
    })),
  );
}
