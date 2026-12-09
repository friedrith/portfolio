import { skills } from "@/content/skills";
import { ui } from "@/content/ui";
import { SkillsMap } from "@/features/skills-map/SkillsMap";
import { LocaleLink as Link } from "@/i18n/LocaleLink";
import { getLocale } from "@/i18n/server";
import { SectionHeading } from "@/ui/SectionHeading";

export async function Skills() {
  const locale = await getLocale();
  const t = ui[locale].skills;
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="relative z-20 mx-auto max-w-[1200px] px-4 py-32 sm:px-8"
    >
      <SectionHeading id="skills-title" label={t.label} title={t.title} subtitle={t.subtitle}>
        <Link href="/skills" className="rc-button-ghost">
          {t.exploreMap} <span aria-hidden>→</span>
        </Link>
      </SectionHeading>
      <div data-reveal>
        <SkillsMap skills={skills[locale]} compact />
      </div>
    </section>
  );
}
