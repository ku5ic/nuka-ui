import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Heading } from "@nuka/components/Heading/Heading";

describe("Heading", () => {
  describe("rendering", () => {
    it("renders an h2 element by default", () => {
      render(<Heading>Title</Heading>);
      expect(
        screen.getByRole("heading", { level: 2, name: "Title" }),
      ).toBeInTheDocument();
    });

    it("renders children correctly", () => {
      render(<Heading>Page Title</Heading>);
      expect(screen.getByText("Page Title")).toBeInTheDocument();
    });
  });

  describe("as prop", () => {
    it("renders as h1", () => {
      render(<Heading as="h1">Hero</Heading>);
      expect(
        screen.getByRole("heading", { level: 1, name: "Hero" }),
      ).toBeInTheDocument();
    });

    it("renders as h2", () => {
      render(<Heading as="h2">Section</Heading>);
      expect(
        screen.getByRole("heading", { level: 2, name: "Section" }),
      ).toBeInTheDocument();
    });

    it("renders as h3", () => {
      render(<Heading as="h3">Subsection</Heading>);
      expect(
        screen.getByRole("heading", { level: 3, name: "Subsection" }),
      ).toBeInTheDocument();
    });

    it("renders as h4", () => {
      render(<Heading as="h4">Group</Heading>);
      expect(
        screen.getByRole("heading", { level: 4, name: "Group" }),
      ).toBeInTheDocument();
    });

    it("renders as h5", () => {
      render(<Heading as="h5">Detail</Heading>);
      expect(
        screen.getByRole("heading", { level: 5, name: "Detail" }),
      ).toBeInTheDocument();
    });

    it("renders as h6", () => {
      render(<Heading as="h6">Fine</Heading>);
      expect(
        screen.getByRole("heading", { level: 6, name: "Fine" }),
      ).toBeInTheDocument();
    });
  });

  describe("sizes", () => {
    it("applies 3xl size classes by default", () => {
      render(<Heading>Default</Heading>);
      expect(
        screen.getByRole("heading", { name: "Default" }).className,
      ).toContain("text-[length:var(--font-size-3xl)]");
    });

    it.each(["xl", "2xl"] as const)("applies %s size classes", (size) => {
      render(<Heading size={size}>Label</Heading>);
      expect(
        screen.getByRole("heading", { name: "Label" }).className,
      ).toContain(`text-[length:var(--font-size-${size})]`);
    });

    it("pairs xl/2xl/3xl with snug line-height", () => {
      render(<Heading size="2xl">Snug</Heading>);
      expect(screen.getByRole("heading", { name: "Snug" }).className).toContain(
        "leading-(--line-height-snug)",
      );
    });

    it("pairs 4xl with tight line-height", () => {
      render(<Heading size="4xl">Tight</Heading>);
      expect(
        screen.getByRole("heading", { name: "Tight" }).className,
      ).toContain("leading-(--line-height-tight)");
    });

    it("size and as are decoupled", () => {
      render(
        <Heading as="h3" size="4xl">
          Big H3
        </Heading>,
      );
      const el = screen.getByRole("heading", { level: 3, name: "Big H3" });
      expect(el.className).toContain("text-[length:var(--font-size-4xl)]");
    });
  });

  describe("responsive size", () => {
    it("accepts an object form for size", () => {
      render(<Heading size={{ base: "xl", md: "3xl" }}>Responsive</Heading>);
      const cls = screen.getByRole("heading", { name: "Responsive" }).className;
      expect(cls).toContain("text-[length:var(--font-size-xl)]");
      expect(cls).toContain("md:text-[length:var(--font-size-3xl)]");
    });
  });

  describe("weights", () => {
    it("applies bold weight by default", () => {
      render(<Heading>Bold</Heading>);
      expect(screen.getByRole("heading", { name: "Bold" }).className).toContain(
        "font-[number:var(--font-weight-bold)]",
      );
    });

    it.each([
      "thin",
      "extralight",
      "light",
      "regular",
      "medium",
      "semibold",
      "extrabold",
      "black",
    ] as const)("applies %s weight", (weight) => {
      render(<Heading weight={weight}>Label</Heading>);
      expect(
        screen.getByRole("heading", { name: "Label" }).className,
      ).toContain(`font-[number:var(--font-weight-${weight})]`);
    });

    // Regression: ensure a non-bold weight doesn't leave the bold class in
    // the emitted className. If the base class array hardcodes a weight again,
    // both classes land in the DOM and CSS source order (unpredictable) picks
    // the winner.
    it("does not emit bold class when weight overrides it", () => {
      render(<Heading weight="thin">Thin only</Heading>);
      expect(
        screen.getByRole("heading", { name: "Thin only" }).className,
      ).not.toContain("font-[number:var(--font-weight-bold)]");
    });
  });

  describe("colors", () => {
    it("applies base color by default", () => {
      render(<Heading>Base</Heading>);
      expect(screen.getByRole("heading", { name: "Base" }).className).toContain(
        "text-(--nuka-text-base)",
      );
    });

    it("applies muted color", () => {
      render(<Heading color="muted">Muted</Heading>);
      expect(
        screen.getByRole("heading", { name: "Muted" }).className,
      ).toContain("text-(--nuka-text-muted)");
    });

    it("applies danger color", () => {
      render(<Heading color="danger">Danger</Heading>);
      expect(
        screen.getByRole("heading", { name: "Danger" }).className,
      ).toContain("text-(--nuka-danger-text)");
    });

    it("applies inverse color", () => {
      render(<Heading color="inverse">Inverse</Heading>);
      expect(
        screen.getByRole("heading", { name: "Inverse" }).className,
      ).toContain("text-(--nuka-text-inverse)");
    });
  });

  describe("truncate", () => {
    it("does not apply truncate by default", () => {
      render(<Heading>Not truncated</Heading>);
      expect(
        screen.getByRole("heading", { name: "Not truncated" }).className,
      ).not.toContain("truncate");
    });

    it("applies truncate when true", () => {
      render(<Heading truncate>Truncated heading</Heading>);
      expect(
        screen.getByRole("heading", { name: "Truncated heading" }).className,
      ).toContain("truncate");
    });
  });

  describe("className override", () => {
    it("merges consumer className with variant classes", () => {
      render(<Heading className="mt-8">Styled</Heading>);
      const el = screen.getByRole("heading", { name: "Styled" });
      expect(el.className).toContain("mt-8");
      expect(el.className).toContain("text-(--nuka-text-base)");
    });
  });

  describe("native attributes", () => {
    it("forwards id attribute", () => {
      render(<Heading id="section-title">Section</Heading>);
      expect(screen.getByRole("heading", { name: "Section" })).toHaveAttribute(
        "id",
        "section-title",
      );
    });

    it("forwards aria-label attribute", () => {
      render(<Heading aria-label="main heading">Title</Heading>);
      expect(
        screen.getByRole("heading", { name: "main heading" }),
      ).toBeInTheDocument();
    });

    it("forwards data attributes", () => {
      render(<Heading data-testid="my-heading">Heading</Heading>);
      expect(screen.getByTestId("my-heading")).toBeInTheDocument();
    });
  });
});
