import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SITE_URL, profile } from "@/content/profile";
import { projects } from "@/content/projects";
import { ui } from "@/content/ui";
import { BottomBar } from "@/features/chrome/BottomBar";
import { CommandPalette } from "@/features/chrome/CommandPalette";
import { Header } from "@/features/chrome/Header";
import { SmoothScroll } from "@/features/chrome/SmoothScroll";
import { SceneLoader } from "@/features/three/stage/SceneLoader";
import { LOCALES, OG_LOCALES, hasLocale } from "@/i18n/config";
import { LocaleProvider } from "@/i18n/LocaleProvider";
import { getLocale } from "@/i18n/server";
import { personJsonLd } from "@/lib/json-ld";
import "../globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  const locale = hasLocale(lang) ? lang : "en";
  const me = profile[locale];
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: `${me.name} — ${me.role}`, template: `%s — ${me.name}` },
    description: me.description,
    openGraph: {
      type: "website",
      siteName: me.name,
      locale: OG_LOCALES[locale],
      alternateLocale: LOCALES.filter((l) => l !== locale).map((l) => OG_LOCALES[l]),
    },
    twitter: { card: "summary_large_image", creator: "@R_Thibault_Oliw" },
  };
}

export const viewport: Viewport = { themeColor: "#08090a", colorScheme: "dark" };

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const locale = await getLocale();
  const t = ui[locale];
  // Only what the ⌘K palette lists, so the full case studies stay out of the client bundle.
  const paletteProjects = projects[locale].map(({ slug, name, tagline }) => ({
    slug,
    name,
    tagline,
  }));

  return (
    <html lang={locale} className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd(locale)) }}
        />
      </head>
      <body>
        <LocaleProvider locale={locale}>
          <a href="#main" className="skip-link">
            {t.meta.skipToContent}
          </a>
          <SmoothScroll />
          <SceneLoader />
          <Header />
          <main id="main" className="relative pb-14">
            {children}
          </main>
          <BottomBar />
          <CommandPalette projects={paletteProjects} />
          <div className="grain" aria-hidden />
        </LocaleProvider>
      </body>
    </html>
  );
}
