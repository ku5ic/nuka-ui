import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { AspectRatio } from "@nuka/components/AspectRatio/AspectRatio";

describe("AspectRatio", () => {
  describe("rendering", () => {
    it("renders a div element by default", () => {
      render(<AspectRatio data-testid="ar" />);
      expect(screen.getByTestId("ar").tagName).toBe("DIV");
    });

    it("renders children inside the container", () => {
      render(<AspectRatio>content</AspectRatio>);
      expect(screen.getByText("content")).toBeInTheDocument();
    });
  });

  describe("ratio", () => {
    it("defaults to '1/1' with aspect-square class", () => {
      render(<AspectRatio data-testid="ar" />);
      expect(screen.getByTestId("ar").className).toContain("aspect-square");
    });

    it.each([
      ["16/9", "aspect-video"],
      ["4/3", "aspect-[4/3]"],
      ["3/2", "aspect-[3/2]"],
      ["2/1", "aspect-[2/1]"],
      ["9/16", "aspect-[9/16]"],
      ["4/5", "aspect-[4/5]"],
    ] as const)("applies %s ratio class", (ratio, expected) => {
      render(<AspectRatio ratio={ratio} data-testid="ar" />);
      expect(screen.getByTestId("ar").className).toContain(expected);
    });
  });

  describe("responsive ratio", () => {
    it("accepts an object form for ratio", () => {
      render(
        <AspectRatio ratio={{ base: "1/1", md: "16/9" }} data-testid="ar" />,
      );
      const cls = screen.getByTestId("ar").className;
      expect(cls).toContain("aspect-square");
      expect(cls).toContain("md:aspect-video");
    });
  });

  describe("className override", () => {
    it("merges consumer className with structural classes", () => {
      render(<AspectRatio data-testid="ar" className="rounded-md" />);
      const cls = screen.getByTestId("ar").className;
      expect(cls).toContain("rounded-md");
      expect(cls).toContain("overflow-hidden");
    });
  });

  describe("asChild", () => {
    it("renders child element tag when asChild is true", () => {
      render(
        <AspectRatio asChild>
          <section data-testid="section">content</section>
        </AspectRatio>,
      );
      expect(screen.getByTestId("section").tagName).toBe("SECTION");
    });

    it("merges structural classes onto child element", () => {
      render(
        <AspectRatio asChild ratio="16/9">
          <section data-testid="section">content</section>
        </AspectRatio>,
      );
      const cls = screen.getByTestId("section").className;
      expect(cls).toContain("overflow-hidden");
      expect(cls).toContain("aspect-video");
    });
  });
});
