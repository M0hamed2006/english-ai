/**
 * EduSpeak AI — Internationalization Configuration
 *
 * Supports 27 languages + dialects with RTL handling.
 * Developer: Mohamed Ragab Abdel Moneim
 */

export type LocaleCode =
  | "en" | "en-US" | "en-GB" | "en-AU" | "en-IN"
  | "ar" | "ar-EG" | "ar-SA" | "ar-PS" | "ar-MA" | "ar-DZ"
  | "fr" | "fr-CA"
  | "es" | "es-ES" | "es-MX"
  | "de"
  | "it"
  | "pt" | "pt-BR" | "pt-PT"
  | "ru"
  | "tr"
  | "ja"
  | "zh" | "zh-CN" | "zh-TW"
  | "ko"
  | "hi"
  | "ur"
  | "id"
  | "ms"
  | "th"
  | "vi"
  | "sw"
  | "nl"
  | "pl"
  | "ro"
  | "el"
  | "he"
  | "fa";

export interface LocaleMeta {
  code: LocaleCode;
  label: string;        // Native name e.g. "العربية"
  englishLabel: string; // English name e.g. "Arabic"
  dir: "ltr" | "rtl";
  flag: string;         // Emoji flag
  base: LocaleCode;     // The base locale whose dictionary is the fallback
}

/**
 * All supported locales. Dialects fall back to their base dictionary
 * and only override when a dialect-specific file exists.
 */
export const LOCALES: LocaleMeta[] = [
  // English
  { code: "en",      label: "English",          englishLabel: "English",            dir: "ltr", flag: "🇬🇧", base: "en" },
  { code: "en-US",   label: "English (US)",     englishLabel: "American English",   dir: "ltr", flag: "🇺🇸", base: "en" },
  { code: "en-GB",   label: "English (UK)",     englishLabel: "British English",    dir: "ltr", flag: "🇬🇧", base: "en" },
  { code: "en-AU",   label: "English (AU)",     englishLabel: "Australian English", dir: "ltr", flag: "🇦🇺", base: "en" },
  { code: "en-IN",   label: "English (IN)",     englishLabel: "Indian English",     dir: "ltr", flag: "🇮🇳", base: "en" },

  // Arabic + dialects
  { code: "ar",      label: "العربية",          englishLabel: "Arabic",             dir: "rtl", flag: "🇸🇦", base: "ar" },
  { code: "ar-EG",   label: "مصرى",             englishLabel: "Egyptian Arabic",    dir: "rtl", flag: "🇪🇬", base: "ar" },
  { code: "ar-SA",   label: "سعودي",            englishLabel: "Saudi Arabic",       dir: "rtl", flag: "🇸🇦", base: "ar" },
  { code: "ar-PS",   label: "شامي",             englishLabel: "Levantine Arabic",   dir: "rtl", flag: "🇵🇸", base: "ar" },
  { code: "ar-MA",   label: "مغربي",            englishLabel: "Moroccan Arabic",    dir: "rtl", flag: "🇲🇦", base: "ar" },
  { code: "ar-DZ",   label: "جزائري",           englishLabel: "Algerian Arabic",    dir: "rtl", flag: "🇩🇿", base: "ar" },

  // Romance
  { code: "fr",      label: "Français",         englishLabel: "French",             dir: "ltr", flag: "🇫🇷", base: "fr" },
  { code: "fr-CA",   label: "Français (CA)",    englishLabel: "Canadian French",    dir: "ltr", flag: "🇨🇦", base: "fr" },
  { code: "es",      label: "Español",          englishLabel: "Spanish",            dir: "ltr", flag: "🇪🇸", base: "es" },
  { code: "es-ES",   label: "Español (ES)",     englishLabel: "European Spanish",   dir: "ltr", flag: "🇪🇸", base: "es" },
  { code: "es-MX",   label: "Español (LATAM)",  englishLabel: "Latin American Spanish", dir: "ltr", flag: "🇲🇽", base: "es" },
  { code: "it",      label: "Italiano",         englishLabel: "Italian",            dir: "ltr", flag: "🇮🇹", base: "it" },
  { code: "pt",      label: "Português",        englishLabel: "Portuguese",         dir: "ltr", flag: "🇵🇹", base: "pt" },
  { code: "pt-BR",   label: "Português (BR)",   englishLabel: "Brazilian Portuguese", dir: "ltr", flag: "🇧🇷", base: "pt" },
  { code: "pt-PT",   label: "Português (PT)",   englishLabel: "European Portuguese", dir: "ltr", flag: "🇵🇹", base: "pt" },
  { code: "ro",      label: "Română",           englishLabel: "Romanian",           dir: "ltr", flag: "🇷🇴", base: "ro" },

  // Germanic
  { code: "de",      label: "Deutsch",          englishLabel: "German",             dir: "ltr", flag: "🇩🇪", base: "de" },
  { code: "nl",      label: "Nederlands",       englishLabel: "Dutch",              dir: "ltr", flag: "🇳🇱", base: "nl" },

  // Slavic
  { code: "ru",      label: "Русский",          englishLabel: "Russian",            dir: "ltr", flag: "🇷🇺", base: "ru" },
  { code: "pl",      label: "Polski",           englishLabel: "Polish",             dir: "ltr", flag: "🇵🇱", base: "pl" },

  // Turkic
  { code: "tr",      label: "Türkçe",           englishLabel: "Turkish",            dir: "ltr", flag: "🇹🇷", base: "tr" },

  // East Asian
  { code: "ja",      label: "日本語",           englishLabel: "Japanese",           dir: "ltr", flag: "🇯🇵", base: "ja" },
  { code: "zh",      label: "中文",             englishLabel: "Chinese",            dir: "ltr", flag: "🇨🇳", base: "zh" },
  { code: "zh-CN",   label: "简体中文",         englishLabel: "Simplified Chinese",  dir: "ltr", flag: "🇨🇳", base: "zh" },
  { code: "zh-TW",   label: "繁體中文",         englishLabel: "Traditional Chinese", dir: "ltr", flag: "🇹🇼", base: "zh" },
  { code: "ko",      label: "한국어",           englishLabel: "Korean",             dir: "ltr", flag: "🇰🇷", base: "ko" },

  // South Asian
  { code: "hi",      label: "हिन्दी",           englishLabel: "Hindi",              dir: "ltr", flag: "🇮🇳", base: "hi" },
  { code: "ur",      label: "اردو",             englishLabel: "Urdu",               dir: "rtl", flag: "🇵🇰", base: "ur" },

  // Southeast Asian
  { code: "id",      label: "Indonesia",        englishLabel: "Indonesian",         dir: "ltr", flag: "🇮🇩", base: "id" },
  { code: "ms",      label: "Melayu",           englishLabel: "Malay",              dir: "ltr", flag: "🇲🇾", base: "ms" },
  { code: "th",      label: "ไทย",             englishLabel: "Thai",               dir: "ltr", flag: "🇹🇭", base: "th" },
  { code: "vi",      label: "Tiếng Việt",       englishLabel: "Vietnamese",         dir: "ltr", flag: "🇻🇳", base: "vi" },

  // African
  { code: "sw",      label: "Kiswahili",        englishLabel: "Swahili",            dir: "ltr", flag: "🇰🇪", base: "sw" },

  // Greek
  { code: "el",      label: "Ελληνικά",         englishLabel: "Greek",              dir: "ltr", flag: "🇬🇷", base: "el" },

  // RTL: Hebrew + Persian
  { code: "he",      label: "עברית",            englishLabel: "Hebrew",             dir: "rtl", flag: "🇮🇱", base: "he" },
  { code: "fa",      label: "فارسی",            englishLabel: "Persian",            dir: "rtl", flag: "🇮🇷", base: "fa" },
];

export const RTL_LOCALES: LocaleCode[] = LOCALES.filter((l) => l.dir === "rtl").map((l) => l.code);

export const DEFAULT_LOCALE: LocaleCode = "en";

export function getLocaleMeta(code: string): LocaleMeta {
  return LOCALES.find((l) => l.code === code) ?? LOCALES[0];
}

export function isRTL(code: string): boolean {
  return getLocaleMeta(code).dir === "rtl";
}

/** Base language codes that actually have a full dictionary file. */
export const BASE_LOCALES: LocaleCode[] = [
  "en", "ar", "fr", "es", "de", "it", "pt", "ru", "tr", "ja",
  "zh", "ko", "hi", "ur", "id", "ms", "th", "vi", "sw", "nl",
  "pl", "ro", "el", "he", "fa",
];
