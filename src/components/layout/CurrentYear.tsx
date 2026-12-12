"use client";

import { useIsClient } from "@/hooks/useIsClient";

export function CurrentYear({ buildYear }: { buildYear: number }) {
  const isClient = useIsClient();
  return <>{isClient ? new Date().getFullYear() : buildYear}</>;
}
