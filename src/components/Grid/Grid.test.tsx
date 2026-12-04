import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Grid } from "@nuka/components/Grid/Grid";

describe("Grid", () => {
  describe("rendering", () => {
    it("renders a div element by default", () => {
      render(<Grid data-testid="grid">Content</Grid>);
      expect(screen.getByTestId("grid").tagName).toBe("DIV");
    });

    it("renders children correctly", () => {
      render(<Grid>Hello</Grid>);
      expect(screen.getByText("Hello")).toBeInTheDocument();
    });

    it("sets displayName correctly", () => {
      expect(Grid.displayName).toBe("Grid");
    });
  });

  describe("base class", () => {
    it("applies grid base class", () => {
      render(<Grid data-testid="grid">Content</Grid>);
      expect(screen.getByTestId("grid").className).toContain("grid");
    });
  });

  describe("cols", () => {
    it("applies default cols class (grid-cols-1)", () => {
      render(<Grid data-testid="grid">Content</Grid>);
      expect(screen.getByTestId("grid").className).toContain("grid-cols-1");
    });

    it("applies grid-cols-3 when cols is 3", () => {
      render(
        <Grid data-testid="grid" cols={3}>
          Content
        </Grid>,
      );
      expect(screen.getByTestId("grid").className).toContain("grid-cols-3");
    });

    it("applies responsive cols classes", () => {
      render(
        <Grid data-testid="grid" cols={{ base: 1, sm: 2, lg: 3 }}>
          Content
        </Grid>,
      );
      const cls = screen.getByTestId("grid").className;
      expect(cls).toContain("grid-cols-1");
      expect(cls).toContain("sm:grid-cols-2");
      expect(cls).toContain("lg:grid-cols-3");
    });
  });

  describe("gap", () => {
    it("applies default gap class (gap-0)", () => {
      render(<Grid data-testid="grid">Content</Grid>);
      expect(screen.getByTestId("grid").className).toContain("gap-0");
    });

    it("applies correct gap class", () => {
      render(
        <Grid data-testid="grid" gap="lg">
          Content
        </Grid>,
      );
      expect(screen.getByTestId("grid").className).toContain("gap-(--space-6)");
    });
  });

  describe("colGap and rowGap", () => {
    it("applies colGap class", () => {
      render(
        <Grid data-testid="grid" colGap="md">
          Content
        </Grid>,
      );
      expect(screen.getByTestId("grid").className).toContain("gap-x-4");
    });

    it("applies rowGap class", () => {
      render(
        <Grid data-testid="grid" rowGap="sm">
          Content
        </Grid>,
      );
      expect(screen.getByTestId("grid").className).toContain("gap-y-2");
    });

    it("includes both gap and colGap classes when both are set", () => {
      render(
        <Grid data-testid="grid" gap="sm" colGap="lg">
          Content
        </Grid>,
      );
      const cls = screen.getByTestId("grid").className;
      expect(cls).toContain("gap-(--space-2)");
      expect(cls).toContain("gap-x-6");
    });
  });

  describe("className override", () => {
    it("merges consumer className with layout classes", () => {
      render(
        <Grid data-testid="grid" className="mt-4">
          Content
        </Grid>,
      );
      const cls = screen.getByTestId("grid").className;
      expect(cls).toContain("mt-4");
      expect(cls).toContain("grid");
    });
  });

  describe("ref forwarding", () => {
    it("forwards ref to the div element", () => {
      let ref: HTMLElement | null = null;
      render(
        <Grid
          ref={(el) => {
            ref = el;
          }}
        >
          Content
        </Grid>,
      );
      expect(ref).toBeInstanceOf(HTMLDivElement);
    });
  });

  describe("asChild", () => {
    it("renders as child element when asChild is true", () => {
      render(
        <Grid asChild>
          <section data-testid="section">Content</section>
        </Grid>,
      );
      expect(screen.getByTestId("section").tagName).toBe("SECTION");
    });

    it("merges layout classes onto child element", () => {
      render(
        <Grid asChild cols={3} gap="md">
          <section data-testid="section">Content</section>
        </Grid>,
      );
      const cls = screen.getByTestId("section").className;
      expect(cls).toContain("grid");
      expect(cls).toContain("grid-cols-3");
      expect(cls).toContain("gap-(--space-4)");
    });
  });

  describe("as", () => {
    it("renders a ul when as='ul'", () => {
      render(
        <Grid as="ul" data-testid="grid">
          <li>one</li>
          <li>two</li>
        </Grid>,
      );
      expect(screen.getByTestId("grid").tagName).toBe("UL");
    });

    it("renders a section when as='section'", () => {
      render(
        <Grid as="section" data-testid="grid">
          Content
        </Grid>,
      );
      expect(screen.getByTestId("grid").tagName).toBe("SECTION");
    });

    it("forwards ref when as is a non-div element", () => {
      let ref: HTMLElement | null = null;
      render(
        <Grid
          as="ul"
          ref={(el) => {
            ref = el;
          }}
        >
          <li>one</li>
        </Grid>,
      );
      expect(ref).toBeInstanceOf(HTMLElement);
      const typed = ref as HTMLElement | null;
      expect(typed?.tagName).toBe("UL");
    });

    it("asChild overrides as (renders child element, not as value)", () => {
      render(
        <Grid asChild as="section">
          <article data-testid="child">Content</article>
        </Grid>,
      );
      expect(screen.getByTestId("child").tagName).toBe("ARTICLE");
    });

    it("rejects interactive elements at compile time", () => {
      render(
        // @ts-expect-error -- `button` is not a member of LayoutElement
        <Grid as="button" data-testid="grid">
          Content
        </Grid>,
      );
      expect(screen.getByTestId("grid")).toBeInTheDocument();
    });
  });
});
