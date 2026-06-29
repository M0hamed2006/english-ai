/**
 * EduSpeak AI — Locale Dictionary Loader
 * Lazily imports all base-locale dictionaries.
 * Developer: Mohamed Ragab Abdel Moneim
 */
import type { LocaleCode } from "@/lib/i18n/config";
import { getLocaleMeta } from "@/lib/i18n/config";
import type { Dictionary } from "@/i18n/locales/en";
import { en } from "@/i18n/locales/en";

// Static imports so they're bundled and tree-shaken per locale at build.
import { ar } from "@/i18n/locales/ar";
import { fr } from "@/i18n/locales/fr";
import { es } from "@/i18n/locales/es";
import { de } from "@/i18n/locales/de";
import { it } from "@/i18n/locales/it";
import { pt } from "@/i18n/locales/pt";
import { ru } from "@/i18n/locales/ru";
import { tr } from "@/i18n/locales/tr";
import { ja } from "@/i18n/locales/ja";
import { zh } from "@/i18n/locales/zh";
import { ko } from "@/i18n/locales/ko";
import { hi } from "@/i18n/locales/hi";
import { ur } from "@/i18n/locales/ur";
import { id } from "@/i18n/locales/id";
import { ms } from "@/i18n/locales/ms";
import { th } from "@/i18n/locales/th";
import { vi } from "@/i18n/locales/vi";
import { sw } from "@/i18n/locales/sw";
import { nl } from "@/i18n/locales/nl";
import { pl } from "@/i18n/locales/pl";
import { ro } from "@/i18n/locales/ro";
import { el } from "@/i18n/locales/el";
import { he } from "@/i18n/locales/he";
import { fa } from "@/i18n/locales/fa";

export const dictionaries: Record<string, Dictionary> = {
  en,
  ar, fr, es, de, it, pt, ru, tr, ja, zh, ko,
  hi, ur, id, ms, th, vi, sw, nl, pl, ro, el, he, fa,
};

/**
 * Resolve a locale code to its dictionary.
 * Dialects (e.g. `ar-EG`, `en-GB`, `es-MX`) fall back to their base.
 */
export function getDictionary(locale: string): Dictionary {
  const meta = getLocaleMeta(locale);
  return dictionaries[meta.base] ?? en;
}
