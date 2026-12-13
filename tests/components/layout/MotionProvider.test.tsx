import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { MotionProvider } from "@/components/layout/MotionProvider";

describe("MotionProvider", () => {
  it("renders children inside MotionConfig", () => {
    render(
      <MotionProvider>
        <div>Animated Content</div>
      </MotionProvider>,
    );

    expect(screen.getByText("Animated Content")).toBeInTheDocument();
  });
});
