import type { Localized } from "@/i18n/config";
import { uiEn, type Ui } from "./ui.en";
import { uiFr } from "./ui.fr";

export type { Ui };

export const ui: Localized<Ui> = { en: uiEn, fr: uiFr };
