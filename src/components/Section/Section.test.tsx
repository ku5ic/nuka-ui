import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Section } from "@nuka/components/Section/Section";

describe("Section", () => {
  describe("rendering", () => {
    it("renders a section element by default", () => {
      render(<Section data-testid="s">Content</Section>);
      expect(screen.getByTestId("s").tagName).toBe("SECTION");
    });
  });

  describe("as prop", () => {
    it("renders as div", () => {
      render(
        <Section as="div" data-testid="s">
          Content
        </Section>,
      );
      expect(screen.getByTestId("s").tagName).toBe("DIV");
    });

    it("renders as article", () => {
      render(
        <Section as="article" data-testid="s">
          Content
        </Section>,
      );
      expect(screen.getByTestId("s").tagName).toBe("ARTICLE");
    });

    it("renders as aside", () => {
      render(
        <Section as="aside" data-testid="s">
          Content
        </Section>,
      );
      expect(screen.getByTestId("s").tagName).toBe("ASIDE");
    });
  });

  describe("spacing", () => {
    it("applies md spacing by default", () => {
      render(<Section data-testid="s">Content</Section>);
      const cls = screen.getByTestId("s").className;
      expect(cls).toContain("py-(--space-10)");
      expect(cls).toContain("md:py-(--space-16)");
    });

    it.each([
      ["none", ["py-0"]],
      ["sm", ["py-(--space-8)", "md:py-(--space-10)"]],
      ["lg", ["py-(--space-16)", "md:py-(--space-24)"]],
      ["xl", ["py-(--space-24)", "md:py-(--space-32)"]],
    ] as const)("applies %s spacing", (spacing, expected) => {
      render(
        <Section spacing={spacing} data-testid="s">
          Content
        </Section>,
      );
      const cls = screen.getByTestId("s").className;
      for (const c of expected) {
        expect(cls).toContain(c);
      }
    });
  });

  describe("background", () => {
    it("does not apply background by default", () => {
      render(<Section data-testid="s">Content</Section>);
      expect(screen.getByTestId("s").className).not.toContain("bg-");
    });

    it("applies base background", () => {
      render(
        <Section background="base" data-testid="s">
          Content
        </Section>,
      );
      expect(screen.getByTestId("s").className).toContain(
        "bg-(--nuka-bg-base)",
      );
    });

    it("applies subtle background", () => {
      render(
        <Section background="subtle" data-testid="s">
          Content
        </Section>,
      );
      expect(screen.getByTestId("s").className).toContain(
        "bg-(--nuka-bg-subtle)",
      );
    });

    it("applies muted background", () => {
      render(
        <Section background="muted" data-testid="s">
          Content
        </Section>,
      );
      expect(screen.getByTestId("s").className).toContain(
        "bg-(--nuka-bg-muted)",
      );
    });

    it("applies emphasis background with inverse text", () => {
      render(
        <Section background="emphasis" data-testid="s">
          Content
        </Section>,
      );
      const cls = screen.getByTestId("s").className;
      expect(cls).toContain("bg-(--nuka-bg-emphasis)");
      expect(cls).toContain("text-(--nuka-text-inverse)");
    });
  });

  describe("divider", () => {
    it("does not add border by default", () => {
      render(<Section data-testid="s">Content</Section>);
      expect(screen.getByTestId("s").className).not.toContain("border-t");
    });

    it("adds border-t when divider is true", () => {
      render(
        <Section divider data-testid="s">
          Content
        </Section>,
      );
      expect(screen.getByTestId("s").className).toContain("border-t");
    });
  });

  describe("asChild", () => {
    it("renders child element when asChild is true", () => {
      render(
        <Section asChild>
          <article data-testid="s">Content</article>
        </Section>,
      );
      expect(screen.getByTestId("s").tagName).toBe("ARTICLE");
    });
  });

  describe("className override", () => {
    it("merges consumer className with variant classes", () => {
      render(
        <Section className="custom" data-testid="s">
          Content
        </Section>,
      );
      const cls = screen.getByTestId("s").className;
      expect(cls).toContain("custom");
      expect(cls).toContain("py-(--space-10)");
    });
  });

  describe("data-surface", () => {
    it("emits data-surface='inverse' when background='emphasis'", () => {
      render(
        <Section background="emphasis" data-testid="s">
          Content
        </Section>,
      );
      expect(screen.getByTestId("s")).toHaveAttribute(
        "data-surface",
        "inverse",
      );
    });

    it("does not emit data-surface for other background values", () => {
      for (const bg of ["base", "subtle", "muted"] as const) {
        const { unmount } = render(
          <Section background={bg} data-testid="s">
            Content
          </Section>,
        );
        expect(screen.getByTestId("s")).not.toHaveAttribute("data-surface");
        unmount();
      }
    });

    it("does not emit data-surface when background is undefined", () => {
      render(<Section data-testid="s">Content</Section>);
      expect(screen.getByTestId("s")).not.toHaveAttribute("data-surface");
    });

    it("attribute survives asChild composition", () => {
      render(
        <Section asChild background="emphasis">
          <article data-testid="s">Content</article>
        </Section>,
      );
      expect(screen.getByTestId("s")).toHaveAttribute(
        "data-surface",
        "inverse",
      );
    });

    it("consumer data-surface overrides the computed value", () => {
      render(
        <Section background="emphasis" data-surface="default" data-testid="s">
          Content
        </Section>,
      );
      expect(screen.getByTestId("s")).toHaveAttribute(
        "data-surface",
        "default",
      );
    });
  });
});
