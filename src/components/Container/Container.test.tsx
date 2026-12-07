import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Container } from "@nuka/components/Container/Container";

describe("Container", () => {
  describe("rendering", () => {
    it("renders a div element by default", () => {
      render(<Container data-testid="container">Content</Container>);
      expect(screen.getByTestId("container").tagName).toBe("DIV");
    });

    it("renders children correctly", () => {
      render(<Container>Hello</Container>);
      expect(screen.getByText("Hello")).toBeInTheDocument();
    });
  });

  describe("base class", () => {
    it("applies w-full base class", () => {
      render(<Container data-testid="container">Content</Container>);
      expect(screen.getByTestId("container").className).toContain("w-full");
    });
  });

  describe("size", () => {
    it("applies max-w-screen-xl by default", () => {
      render(<Container data-testid="container">Content</Container>);
      expect(screen.getByTestId("container").className).toContain(
        "max-w-screen-xl",
      );
    });

    it.each([
      ["sm", "max-w-screen-sm"],
      ["md", "max-w-screen-md"],
      ["lg", "max-w-screen-lg"],
      ["2xl", "max-w-screen-2xl"],
      ["full", "max-w-full"],
    ] as const)("applies %s size class", (size, expected) => {
      render(
        <Container data-testid="container" size={size}>
          Content
        </Container>,
      );
      expect(screen.getByTestId("container").className).toContain(expected);
    });
  });

  describe("padded", () => {
    it("applies horizontal padding classes when padded is true (default)", () => {
      render(<Container data-testid="container">Content</Container>);
      const cls = screen.getByTestId("container").className;
      expect(cls).toContain("px-(--space-4)");
      expect(cls).toContain("sm:px-(--space-6)");
      expect(cls).toContain("lg:px-(--space-8)");
    });

    it("does not apply horizontal padding when padded is false", () => {
      render(
        <Container data-testid="container" padded={false}>
          Content
        </Container>,
      );
      const cls = screen.getByTestId("container").className;
      expect(cls).not.toContain("px-(--space-4)");
      expect(cls).not.toContain("sm:px-(--space-6)");
      expect(cls).not.toContain("lg:px-(--space-8)");
    });
  });

  describe("centered", () => {
    it("applies mx-auto when centered is true (default)", () => {
      render(<Container data-testid="container">Content</Container>);
      expect(screen.getByTestId("container").className).toContain("mx-auto");
    });

    it("does not apply mx-auto when centered is false", () => {
      render(
        <Container data-testid="container" centered={false}>
          Content
        </Container>,
      );
      expect(screen.getByTestId("container").className).not.toContain(
        "mx-auto",
      );
    });
  });

  describe("defaults", () => {
    it("applies size xl, padded true, centered true by default", () => {
      render(<Container data-testid="container">Content</Container>);
      const cls = screen.getByTestId("container").className;
      expect(cls).toContain("max-w-screen-xl");
      expect(cls).toContain("mx-auto");
      expect(cls).toContain("px-(--space-4)");
    });
  });

  describe("className override", () => {
    it("merges consumer className with container classes", () => {
      render(
        <Container data-testid="container" className="mt-8">
          Content
        </Container>,
      );
      const cls = screen.getByTestId("container").className;
      expect(cls).toContain("mt-8");
      expect(cls).toContain("w-full");
    });
  });

  describe("asChild", () => {
    it.each([
      [
        "renders the child element",
        () => (
          <Container asChild>
            <main data-testid="el">Content</main>
          </Container>
        ),
        "MAIN",
        [],
      ],
      [
        "merges container classes onto the child element",
        () => (
          <Container asChild size="lg">
            <main data-testid="el">Content</main>
          </Container>
        ),
        "MAIN",
        ["w-full", "max-w-screen-lg", "mx-auto"],
      ],
    ] as const)("%s", (_label, ui, tag, classes) => {
      render(ui());
      const el = screen.getByTestId("el");
      expect(el.tagName).toBe(tag);
      for (const c of classes) {
        expect(el.className).toContain(c);
      }
    });
  });

  describe("as", () => {
    it.each([
      ["main", "MAIN"],
      ["article", "ARTICLE"],
    ] as const)("as='%s' renders a %s element", (as, tag) => {
      render(
        <Container as={as} data-testid="container">
          Content
        </Container>,
      );
      expect(screen.getByTestId("container").tagName).toBe(tag);
    });

    it("asChild overrides as (renders child element, not as value)", () => {
      render(
        <Container asChild as="main">
          <article data-testid="child">Content</article>
        </Container>,
      );
      expect(screen.getByTestId("child").tagName).toBe("ARTICLE");
    });

    it("rejects interactive elements at compile time", () => {
      render(
        // @ts-expect-error -- `button` is not a member of LayoutElement
        <Container as="button" data-testid="container">
          Content
        </Container>,
      );
      expect(screen.getByTestId("container")).toBeInTheDocument();
    });
  });
});
