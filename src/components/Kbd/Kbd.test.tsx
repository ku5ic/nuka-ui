import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Kbd } from "@nuka/components/Kbd/Kbd";

describe("Kbd", () => {
  describe("rendering", () => {
    it("renders a <kbd> element", () => {
      const { container } = render(<Kbd>Enter</Kbd>);
      const kbd = container.querySelector("kbd");
      expect(kbd).not.toBeNull();
      expect(kbd?.tagName).toBe("KBD");
    });

    it("renders children correctly", () => {
      render(<Kbd data-testid="kbd">Shift</Kbd>);
      expect(screen.getByTestId("kbd")).toHaveTextContent("Shift");
    });
  });

  describe("size", () => {
    it("applies sm size classes", () => {
      render(
        <Kbd size="sm" data-testid="kbd">
          K
        </Kbd>,
      );
      const el = screen.getByTestId("kbd");
      expect(el.className).toContain("min-h-5");
      expect(el.className).toContain("text-[length:var(--font-size-xs)]");
    });

    it("applies md size classes by default", () => {
      render(<Kbd data-testid="kbd">K</Kbd>);
      const el = screen.getByTestId("kbd");
      expect(el.className).toContain("min-h-6");
      expect(el.className).toContain("text-[length:var(--font-size-sm)]");
      expect(el.className).toContain("px-(--space-2)");
    });

    it("applies lg size classes", () => {
      render(
        <Kbd size="lg" data-testid="kbd">
          K
        </Kbd>,
      );
      const el = screen.getByTestId("kbd");
      expect(el.className).toContain("min-h-8");
      expect(el.className).toContain("text-[length:var(--font-size-md)]");
    });
  });

  describe("className override", () => {
    it("merges consumer className with variant classes", () => {
      render(
        <Kbd className="ml-2" data-testid="kbd">
          K
        </Kbd>,
      );
      const el = screen.getByTestId("kbd");
      expect(el.className).toContain("ml-2");
    });
  });

  describe("native attributes", () => {
    it("forwards data-* attributes", () => {
      render(
        <Kbd data-testid="kbd" data-shortcut="true">
          K
        </Kbd>,
      );
      expect(screen.getByTestId("kbd")).toHaveAttribute(
        "data-shortcut",
        "true",
      );
    });
  });
});
