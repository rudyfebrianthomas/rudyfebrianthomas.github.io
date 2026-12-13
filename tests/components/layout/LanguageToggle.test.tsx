import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { LanguageToggle } from "@/components/layout/LanguageToggle";

describe("LanguageToggle", () => {
  it("switches between English and Indonesian and persists locale", async () => {
    const user = userEvent.setup();
    render(<LanguageToggle />);

    const toId = screen.getByRole("button", {
      name: "Switch language to Indonesian",
    });
    expect(toId).toHaveTextContent("EN");

    await user.click(toId);

    const toEn = screen.getByRole("button", {
      name: "Ganti bahasa ke Inggris",
    });
    expect(toEn).toHaveTextContent("ID");
    expect(localStorage.getItem("locale")).toBe("id");
    expect(document.documentElement.lang).toBe("id");

    await user.click(toEn);

    expect(
      screen.getByRole("button", { name: "Switch language to Indonesian" }),
    ).toHaveTextContent("EN");
    expect(localStorage.getItem("locale")).toBe("en");
  });
});
