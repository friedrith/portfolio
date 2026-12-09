"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { localizeHref } from "./config";
import { useLocale } from "./LocaleProvider";

/** `next/link` that keeps the visitor in their language: `/projects` becomes `/fr/projects`. */
export function LocaleLink({
  href,
  ...props
}: Omit<ComponentProps<typeof Link>, "href"> & { href: string }) {
  return <Link href={localizeHref(href, useLocale())} {...props} />;
}
