import { SITE_URL, profile as profiles } from "@/content/profile";
import { liveSocials } from "@/content/socials";
import { localizeHref, type Locale } from "@/i18n/config";

export function personJsonLd(locale: Locale) {
  const profile = profiles[locale];
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url: `${SITE_URL}${localizeHref("/", locale)}`,
    jobTitle: profile.role,
    description: profile.description,
    inLanguage: locale,
    email: `mailto:${profile.email}`,
    address: { "@type": "PostalAddress", addressLocality: "Montreal", addressCountry: "CA" },
    knowsAbout: ["Frontend", "React", "TypeScript", "Design systems", "UX", "Micro-frontends"],
    sameAs: liveSocials.map((s) => s.href),
  };
}
