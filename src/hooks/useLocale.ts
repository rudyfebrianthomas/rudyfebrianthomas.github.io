"use client";

import { useSyncExternalStore } from "react";
import { LOCALE_EVENT, LOCALE_KEY } from "@/constants/i18n";
import { useIsClient } from "@/hooks/useIsClient";
import type { Locale } from "@/types/i18n";

function subscribeLocale(callback: () => void) {
  window.addEventListener(LOCALE_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(LOCALE_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function getLocaleSnapshot(): Locale {
  try {
    return localStorage.getItem(LOCALE_KEY) === "id" ? "id" : "en";
  } catch {
    return "en";
  }
}

function getServerLocaleSnapshot(): Locale {
  return "en";
}

function setStoredLocale(next: Locale) {
  try {
    localStorage.setItem(LOCALE_KEY, next);
  } catch {
    // Ignore storage errors in restricted environments.
  }
  document.documentElement.lang = next;
  window.dispatchEvent(new Event(LOCALE_EVENT));
}

/**
 * Syncs with localStorage after hydration while rendering `"en"` on the initial
 * pass so static-export HTML never causes a hydration mismatch.
 */
export function useLocale(): readonly [Locale, (next: Locale) => void] {
  const isClient = useIsClient();
  const stored = useSyncExternalStore(
    subscribeLocale,
    getLocaleSnapshot,
    getServerLocaleSnapshot,
  );
  const locale: Locale = isClient ? stored : "en";
  return [locale, setStoredLocale] as const;
}
