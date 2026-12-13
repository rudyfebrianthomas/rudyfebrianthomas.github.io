import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";

vi.mock("next/font/google", () => ({
  Geist: () => ({ variable: "--font-geist-sans" }),
  JetBrains_Mono: () => ({ variable: "--font-jetbrains-mono" }),
}));

import RootLayout, { metadata } from "@/app/layout";

describe("RootLayout", () => {
  it("exports portfolio metadata with OpenGraph and Twitter cards", () => {
    expect(metadata.title).toBe(
      "Rudy Febrian Thomas — Frontend Web Developer",
    );
    expect(metadata.metadataBase?.toString()).toBe(
      "https://rudyfebrianthomas.github.io/",
    );
    expect(metadata.openGraph?.images).toBeDefined();
    expect(metadata.twitter).toBeDefined();
  });

  it("renders html shell with dark default, font variables, hydration script, and children", () => {
    const html = renderToStaticMarkup(
      <RootLayout params={Promise.resolve({})}>
        <div id="test-child">Portfolio Child</div>
      </RootLayout>,
    );

    expect(html).toContain('lang="en"');
    expect(html).toContain("--font-geist-sans");
    expect(html).toContain("--font-jetbrains-mono");
    expect(html).toContain('localStorage.getItem("theme")');
    expect(html).toContain("Portfolio Child");
  });
});
