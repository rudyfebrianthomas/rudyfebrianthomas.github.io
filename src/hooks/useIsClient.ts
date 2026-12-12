"use client";

import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

/** Returns `false` during SSR/static prerender and `true` after client hydration. */
export function useIsClient() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
}
