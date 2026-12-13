import { describe, expect, it } from "vitest";
import { buildMailtoUrl, externalLinkProps, getHostname } from "@/lib/url";

describe("getHostname", () => {
  it("strips leading www. from valid URLs", () => {
    expect(getHostname("https://www.cimbocto.co.id/login")).toBe(
      "cimbocto.co.id",
    );
  });

  it("preserves non-www subdomains and omits paths", () => {
    expect(getHostname("https://education-aid.vercel.app/preview.webp")).toBe(
      "education-aid.vercel.app",
    );
  });

  it("returns original input when URL is malformed", () => {
    expect(getHostname("not a url")).toBe("not a url");
  });
});

describe("externalLinkProps", () => {
  it("returns new-tab attributes when external is true", () => {
    expect(externalLinkProps(true)).toEqual({
      target: "_blank",
      rel: "noreferrer",
    });
  });

  it("returns an empty object for internal or omitted links", () => {
    expect(externalLinkProps(false)).toEqual({});
    expect(externalLinkProps()).toEqual({});
  });
});

describe("buildMailtoUrl", () => {
  it("encodes recipient, subject, and body into a mailto URI", () => {
    expect(
      buildMailtoUrl("rudyfebrian6@gmail.com", {
        subject: "Frontend Role",
        body: "Hello!\n\n— Jane Doe (jane@example.com)",
      }),
    ).toBe(
      "mailto:rudyfebrian6@gmail.com?subject=Frontend%20Role&body=Hello!%0A%0A%E2%80%94%20Jane%20Doe%20(jane%40example.com)",
    );
  });
});
