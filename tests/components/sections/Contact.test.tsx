import { act, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Contact } from "@/components/sections/Contact";
import { ContactForm } from "@/components/sections/ContactForm";
import { CopyEmailButton } from "@/components/sections/CopyEmailButton";
import { profile } from "@/lib/data";

describe("CopyEmailButton", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("copies email address, announces copied state, and resets after 1.8s", async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const user = userEvent.setup({
      advanceTimers: vi.advanceTimersByTime,
    });
    const writeText = vi
      .spyOn(navigator.clipboard, "writeText")
      .mockResolvedValue(undefined);

    render(<CopyEmailButton email={profile.email} />);

    await user.click(
      screen.getByRole("button", { name: "Copy email address" }),
    );

    expect(writeText).toHaveBeenCalledWith(profile.email);
    await waitFor(() => {
      expect(
        screen.getByRole("button", { name: "Email address copied" }),
      ).toBeInTheDocument();
    });

    act(() => {
      vi.advanceTimersByTime(1800);
    });
    expect(
      screen.getByRole("button", { name: "Copy email address" }),
    ).toBeInTheDocument();
  });

  it("keeps copy button unchanged if clipboard write fails", async () => {
    const user = userEvent.setup();
    vi.spyOn(navigator.clipboard, "writeText").mockRejectedValue(
      new Error("permission denied"),
    );

    render(<CopyEmailButton email={profile.email} />);

    await user.click(
      screen.getByRole("button", { name: "Copy email address" }),
    );

    expect(
      screen.getByRole("button", { name: "Copy email address" }),
    ).toBeInTheDocument();
  });
});

describe("ContactForm", () => {
  const originalLocation = window.location;

  afterEach(() => {
    Object.defineProperty(window, "location", {
      configurable: true,
      value: originalLocation,
    });
  });

  it("opens pre-filled mailto draft and shows confirmation banner", async () => {
    const user = userEvent.setup();
    const locationMock = { ...originalLocation, href: "" };
    Object.defineProperty(window, "location", {
      configurable: true,
      value: locationMock,
    });

    render(<ContactForm />);

    await user.type(screen.getByLabelText("Name"), "Jane Doe");
    await user.type(screen.getByLabelText("Email"), "jane@example.com");
    await user.type(screen.getByLabelText("Subject"), "Frontend Role");
    await user.type(screen.getByLabelText("Message"), "Let us chat!");

    await user.click(screen.getByRole("button", { name: "Send Message" }));

    expect(locationMock.href).toContain(`mailto:${profile.email}?`);
    expect(locationMock.href).toContain("subject=Frontend%20Role");
    expect(locationMock.href).toContain("Jane%20Doe%20(jane%40example.com)");
    expect(screen.getByRole("status")).toBeInTheDocument();
  });
});

describe("Contact section", () => {
  it("renders direct contact rows (email, WhatsApp, location) and localized copy", () => {
    localStorage.setItem("locale", "id");
    render(<Contact />);

    expect(
      screen.getByRole("heading", { level: 2, name: "Kontak" }),
    ).toBeInTheDocument();
    expect(screen.getByText(profile.email)).toBeInTheDocument();
    expect(screen.getByText(profile.phone)).toBeInTheDocument();
    expect(screen.getByText(profile.location)).toBeInTheDocument();
    expect(screen.getByText("Zona Waktu WIB (UTC+7)")).toBeInTheDocument();
  });
});
