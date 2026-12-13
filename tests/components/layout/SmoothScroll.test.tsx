import { render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const scrollToMock = vi.fn();
const destroyMock = vi.fn();

vi.mock("lenis", () => ({
  default: vi.fn(function MockLenis() {
    return {
      scrollTo: scrollToMock,
      destroy: destroyMock,
    };
  }),
}));

import { SmoothScroll } from "@/components/layout/SmoothScroll";

describe("SmoothScroll", () => {
  beforeEach(() => {
    scrollToMock.mockClear();
    destroyMock.mockClear();
    history.replaceState(null, "", "/");
  });

  afterEach(() => {
    document.body.innerHTML = "";
  });

  it("scrolls to matching section anchor with header offset and cleans up on unmount", () => {
    const header = document.createElement("header");
    vi.spyOn(header, "getBoundingClientRect").mockReturnValue({
      height: 56,
    } as DOMRect);

    const target = document.createElement("section");
    target.id = "projects";

    const link = document.createElement("a");
    link.href = "#projects";
    link.textContent = "Projects";

    const emptyHashLink = document.createElement("a");
    emptyHashLink.href = "#";
    emptyHashLink.textContent = "Top";

    const missingTargetLink = document.createElement("a");
    missingTargetLink.href = "#missing";
    missingTargetLink.textContent = "Missing";

    document.body.append(
      header,
      target,
      link,
      emptyHashLink,
      missingTargetLink,
    );

    const { unmount } = render(<SmoothScroll />);

    // Modified click should be ignored
    link.dispatchEvent(
      new MouseEvent("click", { bubbles: true, cancelable: true, ctrlKey: true }),
    );
    expect(scrollToMock).not.toHaveBeenCalled();

    // Empty hash and missing targets should be ignored
    emptyHashLink.click();
    missingTargetLink.click();
    expect(scrollToMock).not.toHaveBeenCalled();

    // Standard left click scrolls with header height + 24px breathing offset
    link.click();
    expect(scrollToMock).toHaveBeenCalledWith(target, {
      offset: -80,
      immediate: false,
    });
    expect(window.location.hash).toBe("#projects");

    unmount();
    expect(destroyMock).toHaveBeenCalledTimes(1);
  });
});
