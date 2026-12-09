import type { Metadata } from "next";
import { SKILL_GROUPS, skills } from "@/content/skills";
import { ui } from "@/content/ui";
import { SkillsMap } from "@/features/skills-map/SkillsMap";
import { hasLocale } from "@/i18n/config";
import { LocaleLink as Link } from "@/i18n/LocaleLink";
import { alternates, getLocale } from "@/i18n/server";
import { SectionHeading } from "@/ui/SectionHeading";

export async function generateMetadata({ params }: PageProps<"/[lang]/skills">): Promise<Metadata> {
  const { lang } = await params;
  const locale = hasLocale(lang) ? lang : "en";
  const t = ui[locale].skillsPage;
  return { title: t.title, description: t.description, alternates: alternates("/skills", locale) };
}

export default async function SkillsPage() {
  const locale = await getLocale();
  const t = ui[locale];
  const list = skills[locale];
  return (
    <div className="relative z-20 mx-auto max-w-[1400px] px-4 pt-40 pb-24 sm:px-8">
      <SectionHeading
        as="h1"
        label={t.skillsPage.title}
        title={t.skillsPage.heading}
        subtitle={t.skillsPage.subtitle}
      />
      <SkillsMap skills={list} />

      {/* Plain list: the scannable fallback, with every proof as a link. */}
      <h2 className="mt-24 text-2xl font-semibold tracking-tight">{t.skillsPage.all}</h2>
      <div className="mt-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {SKILL_GROUPS.map((g) => (
          <section key={g} aria-labelledby={`group-${g}`}>
            <h3 id={`group-${g}`} className="font-mono text-xs tracking-wider text-muted uppercase">
              {t.skillsMap.groups[g]}
            </h3>
            <ul className="mt-4 space-y-5 border-t border-line pt-4">
              {list
                .filter((s) => s.group === g)
                .map((s) => (
                  <li key={s.id}>
                    <p className="flex items-center justify-between text-sm">
                      {s.name}
                      <span className="font-mono text-xs text-accent" aria-hidden>
                        {"●".repeat(s.level)}
                      </span>
                      <span className="sr-only">{t.meta.level(s.level)}</span>
                    </p>
                    <p className="mt-1 text-xs text-faint">{s.stack.join(" · ")}</p>
                    <ul className="mt-1.5 space-y-1 text-xs text-muted">
                      {s.proofs.map((p) => (
                        <li key={p.label}>
                          {p.href?.startsWith("http") ? (
                            <a
                              href={p.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="underline-offset-2 hover:text-fg hover:underline"
                            >
                              {p.label}
                            </a>
                          ) : p.href ? (
                            <Link
                              href={p.href}
                              className="underline-offset-2 hover:text-fg hover:underline"
                            >
                              {p.label}
                            </Link>
                          ) : (
                            p.label
                          )}
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
