"use client";

import { audiences } from "@/content/audiences";
import { profile } from "@/content/profile";
import { useAudience } from "@/features/audience/AudienceProvider";
import { useLocale } from "@/i18n/LocaleProvider";

export function HeroPitch() {
  const locale = useLocale();
  const copy = audiences[locale][useAudience()];
  return (
    <>
      <h1 id="hero-name" className="text-2xl font-semibold tracking-tight">
        {profile[locale].name}
      </h1>
      <p className="mt-2 text-lg leading-relaxed text-muted">{copy.pitch}</p>
    </>
  );
}
