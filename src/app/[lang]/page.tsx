import type { Metadata } from "next";
import { Landing } from "@/features/landing/Landing";
import { hasLocale } from "@/i18n/config";
import { alternates } from "@/i18n/server";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  return { alternates: alternates("/", hasLocale(lang) ? lang : "en") };
}

export default function Home() {
  return <Landing audience="hire" />;
}
