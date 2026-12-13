"use client";

import { useSyncExternalStore } from "react";
import { THEME_KEY } from "@/constants/theme";

function subscribeTheme(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}

function getThemeSnapshot() {
  return document.documentElement.classList.contains("dark");
}

function getServerThemeSnapshot() {
  return true;
}

function toggleStoredTheme() {
  const nextDark = document.documentElement.classList.toggle("dark");
  try {
    localStorage.setItem(THEME_KEY, nextDark ? "dark" : "light");
  } catch {
    // Ignore storage errors in restricted environments.
  }
}

/** Syncs dark/light class state on `<html>` with `localStorage` persistence. */
export function useTheme() {
  const isDark = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );
  return [isDark, toggleStoredTheme] as const;
}
