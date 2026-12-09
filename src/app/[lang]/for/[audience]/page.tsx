import type { Metadata } from "next";
import { AUDIENCES, parseAudience } from "@/content/audiences";
import { Landing } from "@/features/landing/Landing";
import { hasLocale } from "@/i18n/config";
import { alternates } from "@/i18n/server";

// Reached through the `/?for=…` rewrite in src/proxy.ts, so each audience is prerendered.
export const dynamicParams = false;

export function generateStaticParams() {
  return AUDIENCES.map((audience) => ({ audience }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/for/[audience]">): Promise<Metadata> {
  const { lang } = await params;
  return { alternates: alternates("/", hasLocale(lang) ? lang : "en") };
}

export default async function AudienceHome({ params }: PageProps<"/[lang]/for/[audience]">) {
  const { audience } = await params;
  return <Landing audience={parseAudience(audience)} />;
}
