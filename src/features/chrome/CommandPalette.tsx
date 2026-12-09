"use client";

import { useEffect, useId, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { AUDIENCES, audiences } from "@/content/audiences";
import { profile } from "@/content/profile";
import { projectHref } from "@/content/projects";
import { liveSocials } from "@/content/socials";
import type { Project } from "@/content/types";
import { audienceHref, setAudience } from "@/features/audience/audience-store";
import { LOCALES, LOCALE_SWITCH_LABELS, localizeHref } from "@/i18n/config";
import { useSwitchLocale } from "@/i18n/LanguageSwitch";
import { useLocale, useUi } from "@/i18n/LocaleProvider";
import { Dialog } from "@/ui/Dialog";
import { Keycap } from "@/ui/Keycap";
import { PALETTE_EVENT } from "./palette-events";

type Action = { id: string; group: string; label: string; hint?: string; run: () => void };

/** Raycast-style ⌘K palette: the keyboard-first way through the whole site. */
export function CommandPalette({
  projects,
}: {
  projects: Pick<Project, "slug" | "name" | "tagline">[];
}) {
  const router = useRouter();
  const locale = useLocale();
  const t = useUi().palette;
  const switchLocale = useSwitchLocale();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const listId = useId();

  const actions = useMemo<Action[]>(() => {
    const go = (href: string) => () => router.push(localizeHref(href, locale));
    const me = profile[locale];
    const g = t.groups;
    return [
      { id: "home", group: g.navigate, label: t.home, run: go("/") },
      { id: "projects", group: g.navigate, label: t.projects, run: go("/#projects") },
      { id: "all-projects", group: g.navigate, label: t.allProjects, run: go("/projects") },
      { id: "experience", group: g.navigate, label: t.experience, run: go("/#experience") },
      { id: "skills", group: g.navigate, label: t.skills, run: go("/skills") },
      { id: "blog", group: g.navigate, label: t.blog, run: go("/blog") },
      { id: "contact", group: g.navigate, label: t.contact, run: go("/#contact") },
      ...projects.map((p) => ({
        id: `p-${p.slug}`,
        group: g.projects,
        label: p.name,
        hint: p.tagline,
        run: go(projectHref(p.slug)),
      })),
      ...AUDIENCES.map((a) => ({
        id: `audience-${a}`,
        group: g.audience,
        label: audiences[locale][a].title,
        hint: audiences[locale][a].description,
        run: () => {
          setAudience(a);
          router.push(localizeHref(audienceHref(a), locale));
        },
      })),
      {
        id: "email",
        group: g.actions,
        label: t.copyEmail,
        hint: me.email,
        run: () => {
          void navigator.clipboard?.writeText(me.email).then(() => setToast(t.emailCopied));
        },
      },
      {
        id: "cv",
        group: g.actions,
        label: t.downloadCv,
        run: () => window.open(me.cv, "_blank"),
      },
      ...LOCALES.filter((l) => l !== locale).map((l) => ({
        id: `locale-${l}`,
        group: g.language,
        label: LOCALE_SWITCH_LABELS[l],
        run: () => switchLocale(l),
      })),
      ...liveSocials.map((s) => ({
        id: `s-${s.id}`,
        group: g.socials,
        label: t.open(s.label),
        run: () => window.open(s.href, "_blank", "noopener"),
      })),
    ];
  }, [router, locale, t, projects, switchLocale]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter((a) => `${a.label} ${a.hint ?? ""} ${a.group}`.toLowerCase().includes(q));
  }, [actions, query]);

  const groups = useMemo(() => {
    const map = new Map<string, { action: Action; index: number }[]>();
    filtered.forEach((action, index) => {
      map.set(action.group, [...(map.get(action.group) ?? []), { action, index }]);
    });
    return [...map];
  }, [filtered]);

  useEffect(() => {
    const show = () => {
      setQuery("");
      setActive(0);
      setOpen(true);
    };
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => {
          if (!o) {
            setQuery("");
            setActive(0);
          }
          return !o;
        });
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener(PALETTE_EVENT, show);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(PALETTE_EVENT, show);
    };
  }, []);

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 1800);
    return () => clearTimeout(id);
  }, [toast]);

  const run = (action: Action | undefined) => {
    if (!action) return;
    setOpen(false);
    action.run();
  };

  const optionId = (index: number) => `${listId}-${index}`;

  return (
    <>
      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        label={t.label}
        className="mx-auto mt-[14vh] max-w-xl"
      >
        <div className="overflow-hidden rounded-2xl border border-line-strong bg-surface/95 shadow-2xl shadow-black/60">
          <div className="flex items-center gap-3 border-b border-line px-4">
            <span className="text-muted" aria-hidden>
              ⌘
            </span>
            <input
              data-autofocus
              role="combobox"
              aria-expanded
              aria-controls={listId}
              aria-activedescendant={filtered.length ? optionId(active) : undefined}
              aria-label={t.search}
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActive(0);
              }}
              onKeyDown={(e) => {
                if (e.key === "ArrowDown") {
                  e.preventDefault();
                  setActive((a) => Math.min(a + 1, filtered.length - 1));
                } else if (e.key === "ArrowUp") {
                  e.preventDefault();
                  setActive((a) => Math.max(a - 1, 0));
                } else if (e.key === "Enter") {
                  e.preventDefault();
                  run(filtered[active]);
                }
              }}
              placeholder={t.placeholder}
              className="h-14 flex-1 bg-transparent text-[15px] text-fg outline-none placeholder:text-faint"
            />
            <Keycap>esc</Keycap>
          </div>
          <div id={listId} role="listbox" className="max-h-[50vh] overflow-y-auto p-2">
            {groups.map(([group, items]) => (
              <div key={group} role="group" aria-labelledby={`${listId}-${group}`}>
                <div
                  id={`${listId}-${group}`}
                  className="px-3 pt-3 pb-1 font-mono text-[11px] tracking-wider text-faint uppercase"
                >
                  {group}
                </div>
                {items.map(({ action, index }) => (
                  <div
                    key={action.id}
                    id={optionId(index)}
                    role="option"
                    aria-selected={index === active}
                    onMouseEnter={() => setActive(index)}
                    onClick={() => run(action)}
                    className={`flex h-10 cursor-pointer items-center gap-4 rounded-lg px-3 text-sm ${
                      index === active ? "bg-white/[0.06] text-fg" : "text-muted"
                    }`}
                  >
                    <span className="flex-1">{action.label}</span>
                    {action.hint && (
                      <span className="truncate text-xs text-faint">{action.hint}</span>
                    )}
                    {index === active && (
                      <Keycap size="sm" aria-hidden>
                        ↵
                      </Keycap>
                    )}
                  </div>
                ))}
              </div>
            ))}
            {filtered.length === 0 && (
              <p className="px-3 py-6 text-center text-sm text-faint">{t.empty}</p>
            )}
          </div>
        </div>
      </Dialog>
      <div role="status" aria-live="polite" className="sr-only">
        {toast}
      </div>
      {toast && (
        <div
          aria-hidden
          className="fixed bottom-20 left-1/2 z-[80] -translate-x-1/2 rounded-full border border-line-strong bg-surface-2 px-4 py-2 text-sm"
        >
          {toast}
        </div>
      )}
    </>
  );
}
