import { experience } from "@/content/experience";
import { profile } from "@/content/profile";
import { AppWindow } from "@/ui/AppWindow";
import { getLocale } from "@/i18n/server";
import { ui } from "@/content/ui";
import { SectionHeading } from "@/ui/SectionHeading";

/** Career as a Raycast list: one window, one row per role. */
export async function Experience() {
  const locale = await getLocale();
  const t = ui[locale].experience;
  const roles = experience[locale];
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="relative z-20 mx-auto max-w-[1200px] px-4 py-32 sm:px-8"
    >
      <SectionHeading id="experience-title" label={t.label} title={t.title} subtitle={t.subtitle}>
        <a href={profile[locale].cv} className="rc-button" download>
          {t.downloadCv}
        </a>
      </SectionHeading>
      <AppWindow
        data-reveal
        title={t.window}
        meta={t.roles(roles.length)}
        className="mx-auto max-w-4xl"
      >
        <ol className="p-2">
          {roles.map((e) => (
            <li
              key={`${e.company}-${e.period}`}
              className="grid gap-1 rounded-xl px-4 py-4 transition-colors hover:bg-white/[0.04] sm:grid-cols-[160px_1fr_auto] sm:items-baseline sm:gap-6"
            >
              <span className="font-mono text-xs text-faint">{e.period}</span>
              <div>
                <h3 className="font-medium">
                  {e.role} <span className="text-muted">· {e.company}</span>
                  {e.current && (
                    <span className="ml-2 rounded-md bg-accent-soft px-1.5 py-0.5 align-middle font-mono text-[10px] text-accent">
                      {t.now}
                    </span>
                  )}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted">{e.summary}</p>
              </div>
              <span className="hidden text-xs text-faint sm:block">{e.place}</span>
            </li>
          ))}
        </ol>
      </AppWindow>
    </section>
  );
}
