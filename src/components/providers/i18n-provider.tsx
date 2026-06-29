"use client";

import * as React from "react";
import {
  DEFAULT_LOCALE,
  getLocaleMeta,
  isRTL,
  type LocaleCode,
} from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import type { Dictionary } from "@/i18n/locales/en";

const STORAGE_KEY = "eduspeak.locale";

type I18nContextValue = {
  locale: LocaleCode;
  setLocale: (code: LocaleCode) => void;
  dir: "ltr" | "rtl";
  t: Dictionary;
};

const I18nContext = React.createContext<I18nContextValue | null>(null);

function detectInitialLocale(): LocaleCode {
  if (typeof window === "undefined") return DEFAULT_LOCALE;
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored) return stored as LocaleCode;
  } catch {
    /* ignore */
  }
  const browser = (typeof navigator !== "undefined" ? navigator.language : "en") as LocaleCode;
  return browser;
}

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = React.useState<LocaleCode>(DEFAULT_LOCALE);

  // Hydrate from storage / browser on mount.
  React.useEffect(() => {
    const initial = detectInitialLocale();
    setLocaleState(initial);
  }, []);

  // Sync <html lang> + <html dir> whenever locale changes.
  React.useEffect(() => {
    const meta = getLocaleMeta(locale);
    const dir = isRTL(locale) ? "rtl" : "ltr";
    const html = document.documentElement;
    html.lang = locale;
    html.dir = dir;
    try {
      window.localStorage.setItem(STORAGE_KEY, locale);
    } catch {
      /* ignore */
    }
    // Set the lang attribute for accessibility; dir handles RTL flipping.
    void meta;
  }, [locale]);

  const value = React.useMemo<I18nContextValue>(() => {
    const dir = isRTL(locale) ? "rtl" : "ltr";
    const t = getDictionary(locale);
    return { locale, setLocale: setLocaleState, dir, t };
  }, [locale]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const ctx = React.useContext(I18nContext);
  if (!ctx) {
    throw new Error("useI18n must be used within an I18nProvider");
  }
  return ctx;
}
