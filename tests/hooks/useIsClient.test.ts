import { renderHook } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { useIsClient } from "@/hooks/useIsClient";

describe("useIsClient", () => {
  it("returns true after mounting in the browser environment", () => {
    const { result } = renderHook(() => useIsClient());
    expect(result.current).toBe(true);
  });
});
