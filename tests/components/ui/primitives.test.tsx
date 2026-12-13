import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { BentoCard } from "@/components/ui/BentoCard";
import { PeriodBadge } from "@/components/ui/PeriodBadge";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag, TagList } from "@/components/ui/Tag";

describe("UI primitives", () => {
  it("renders BentoCard with custom tag and classes", () => {
    const { container } = render(
      <BentoCard as="article" className="p-6">
        Card body
      </BentoCard>,
    );
    const article = container.querySelector("article");
    expect(article).toHaveTextContent("Card body");
    expect(article).toHaveClass("bento-card", "p-6");
  });

  it("renders PeriodBadge and SectionHeading", () => {
    render(
      <>
        <SectionHeading>Work Experience</SectionHeading>
        <PeriodBadge period="Mar 2019 – Feb 2026" />
      </>,
    );

    expect(
      screen.getByRole("heading", { level: 2, name: "Work Experience" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Mar 2019 – Feb 2026")).toBeInTheDocument();
  });

  it("renders Tag and TagList items", () => {
    render(
      <>
        <Tag>Solo</Tag>
        <TagList tags={["React", "TypeScript"]} />
      </>,
    );

    expect(screen.getByText("Solo")).toBeInTheDocument();
    expect(screen.getByText("React")).toBeInTheDocument();
    expect(screen.getByText("TypeScript")).toBeInTheDocument();
  });

  it("renders Section in both immediate and viewport modes", () => {
    const { container } = render(
      <>
        <Section id="hero" immediate>
          Hero
        </Section>
        <Section id="details">Details</Section>
      </>,
    );

    expect(container.querySelector("#hero")).toHaveTextContent("Hero");
    expect(container.querySelector("#details")).toHaveTextContent("Details");
  });
});
