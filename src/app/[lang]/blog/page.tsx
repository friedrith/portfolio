import type { Metadata } from "next";
import { articles } from "@/content/articles";
import { talks } from "@/content/talks";
import { ui } from "@/content/ui";
import { MediaCard } from "@/features/sections/writing/MediaCard";
import { hasLocale } from "@/i18n/config";
import { alternates, getUi } from "@/i18n/server";
import { SectionHeading } from "@/ui/SectionHeading";

export async function generateMetadata({ params }: PageProps<"/[lang]/blog">): Promise<Metadata> {
  const { lang } = await params;
  const locale = hasLocale(lang) ? lang : "en";
  const t = ui[locale].blogPage;
  return { title: t.title, description: t.description, alternates: alternates("/blog", locale) };
}

const GRID = "mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4";

// TODO: replace with MDX posts imported from Medium (RSS) and Dev.to (API), see content/articles.ts.
export default async function BlogPage() {
  const t = (await getUi()).blogPage;
  return (
    <div className="relative z-20 mx-auto max-w-[1200px] px-4 pt-40 pb-24 sm:px-8">
      <SectionHeading as="h1" label={t.title} title={t.heading} subtitle={t.subtitle} />

      <section id="talks" aria-labelledby="talks-title" className="scroll-mt-28">
        <h2 id="talks-title" className="font-mono text-xs tracking-wider text-accent uppercase">
          {t.talks}
        </h2>
        <ul className={GRID}>
          {talks.map((t) => (
            <li key={t.title}>
              <MediaCard
                kind="talk"
                title={t.title}
                meta={[t.event, t.year].filter(Boolean).join(" · ")}
                href={t.href}
                thumbnail={t.thumbnail}
              />
            </li>
          ))}
        </ul>
      </section>

      <section id="articles" aria-labelledby="articles-title" className="mt-24 scroll-mt-28">
        <h2 id="articles-title" className="font-mono text-xs tracking-wider text-accent uppercase">
          {t.articles}
        </h2>
        <ul className={GRID}>
          {articles.map((a) => (
            <li key={a.title}>
              <MediaCard
                kind="article"
                title={a.title}
                meta={`${a.series} · ${a.year}`}
                href={a.href}
                thumbnail={a.thumbnail}
              />
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
