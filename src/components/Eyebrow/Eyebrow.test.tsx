import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Eyebrow } from "@nuka/components/Eyebrow/Eyebrow";

describe("Eyebrow", () => {
  describe("rendering", () => {
    it("renders a p element by default", () => {
      render(<Eyebrow>Category</Eyebrow>);
      expect(screen.getByText("Category").tagName).toBe("P");
    });

    it("applies uppercase class", () => {
      render(<Eyebrow>Label</Eyebrow>);
      expect(screen.getByText("Label").className).toContain("uppercase");
    });

    it("applies tracking-widest class", () => {
      render(<Eyebrow>Label</Eyebrow>);
      expect(screen.getByText("Label").className).toContain("tracking-widest");
    });
  });

  describe("as prop", () => {
    it("renders as span when as='span'", () => {
      render(<Eyebrow as="span">Inline</Eyebrow>);
      expect(screen.getByText("Inline").tagName).toBe("SPAN");
    });
  });

  describe("color", () => {
    it("applies muted color by default", () => {
      render(<Eyebrow>Default</Eyebrow>);
      expect(screen.getByText("Default").className).toContain(
        "text-(--nuka-text-muted)",
      );
    });

    it.each([
      ["base", "text-(--nuka-text-base)"],
      ["accent", "text-(--nuka-accent-text)"],
      ["subtle", "text-(--nuka-text-subtle)"],
      ["inverse", "text-(--nuka-text-inverse)"],
      ["disabled", "text-(--nuka-text-disabled)"],
      ["danger", "text-(--nuka-danger-text)"],
      ["success", "text-(--nuka-success-text)"],
      ["warning", "text-(--nuka-warning-text)"],
    ] as const)("applies %s color", (color, expected) => {
      render(<Eyebrow color={color}>Label</Eyebrow>);
      expect(screen.getByText("Label").className).toContain(expected);
    });
  });

  describe("weight", () => {
    it("applies semibold weight by default", () => {
      render(<Eyebrow>Default</Eyebrow>);
      expect(screen.getByText("Default").className).toContain(
        "font-[number:var(--font-weight-semibold)]",
      );
    });

    const weightCases = [
      ["thin", "font-[number:var(--font-weight-thin)]"],
      ["extralight", "font-[number:var(--font-weight-extralight)]"],
      ["light", "font-[number:var(--font-weight-light)]"],
      ["regular", "font-[number:var(--font-weight-regular)]"],
      ["medium", "font-[number:var(--font-weight-medium)]"],
      ["semibold", "font-[number:var(--font-weight-semibold)]"],
      ["bold", "font-[number:var(--font-weight-bold)]"],
      ["extrabold", "font-[number:var(--font-weight-extrabold)]"],
      ["black", "font-[number:var(--font-weight-black)]"],
    ] as const;

    for (const [weight, expected] of weightCases) {
      it(`applies ${weight} weight`, () => {
        render(<Eyebrow weight={weight}>Label</Eyebrow>);
        expect(screen.getByText("Label").className).toContain(expected);
      });
    }
  });

  describe("className override", () => {
    it("merges consumer className with variant classes", () => {
      render(<Eyebrow className="mt-4">Styled</Eyebrow>);
      const el = screen.getByText("Styled");
      expect(el.className).toContain("mt-4");
      expect(el.className).toContain("uppercase");
    });
  });
});
