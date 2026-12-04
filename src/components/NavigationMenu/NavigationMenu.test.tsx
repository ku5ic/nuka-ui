import { describe, it, expect, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
  NavigationMenuLink,
} from "@nuka/components/NavigationMenu";

vi.mock("@floating-ui/react", async () => {
  const actual = await vi.importActual("@floating-ui/react");
  return {
    ...actual,
    autoUpdate: vi.fn(() => () => undefined),
  };
});

function renderNav() {
  return render(
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem value="products">
          <NavigationMenuTrigger>Products</NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenuLink href="/product-a">Product A</NavigationMenuLink>
            <NavigationMenuLink href="/product-b">Product B</NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem value="resources">
          <NavigationMenuTrigger>Resources</NavigationMenuTrigger>
          <NavigationMenuContent>
            <NavigationMenuLink href="/docs">Docs</NavigationMenuLink>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem value="about">
          <NavigationMenuLink href="/about">About</NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>,
  );
}

describe("NavigationMenu", () => {
  describe("rendering", () => {
    it("renders a nav element with default aria-label", () => {
      renderNav();
      expect(
        screen.getByRole("navigation", { name: "Main navigation" }),
      ).toBeInTheDocument();
    });

    it("accepts a custom aria-label", () => {
      render(
        <NavigationMenu aria-label="Site navigation">
          <NavigationMenuList />
        </NavigationMenu>,
      );
      expect(
        screen.getByRole("navigation", { name: "Site navigation" }),
      ).toBeInTheDocument();
    });

    it("renders a list inside the nav landmark", () => {
      renderNav();
      // list has no accessible name; { name } omitted intentionally
      expect(screen.getByRole("list")).toBeInTheDocument();
    });
  });

  describe("trigger", () => {
    it("has aria-haspopup=dialog", () => {
      renderNav();
      expect(screen.getByRole("button", { name: /Products/ })).toHaveAttribute(
        "aria-haspopup",
        "dialog",
      );
    });

    it("has aria-expanded=false when closed", () => {
      renderNav();
      expect(screen.getByRole("button", { name: /Products/ })).toHaveAttribute(
        "aria-expanded",
        "false",
      );
    });

    it("opens content on click and sets aria-expanded=true", async () => {
      const user = userEvent.setup();
      renderNav();
      await user.click(screen.getByRole("button", { name: /Products/ }));
      expect(screen.getByRole("button", { name: /Products/ })).toHaveAttribute(
        "aria-expanded",
        "true",
      );
    });

    it("closes content on second click", async () => {
      const user = userEvent.setup();
      renderNav();
      const trigger = screen.getByRole("button", { name: /Products/ });
      await user.click(trigger);
      expect(trigger).toHaveAttribute("aria-expanded", "true");
      await user.click(trigger);
      expect(trigger).toHaveAttribute("aria-expanded", "false");
    });
  });

  describe("content", () => {
    it("is always in the DOM but hidden from the accessibility tree when closed", () => {
      renderNav();
      expect(
        screen.queryByRole("dialog", { name: "Products" }),
      ).not.toBeInTheDocument();
      const panel = document.querySelector(
        '[role="dialog"][aria-label="Products"]',
      );
      expect(panel).toBeInTheDocument();
      expect(panel).toHaveAttribute("aria-hidden", "true");
    });

    it("renders with role=dialog when open", async () => {
      const user = userEvent.setup();
      renderNav();
      await user.click(screen.getByRole("button", { name: /Products/ }));
      expect(
        screen.getByRole("dialog", { name: "Products" }),
      ).toBeInTheDocument();
    });

    it("has tabIndex=-1 for focus management", async () => {
      const user = userEvent.setup();
      renderNav();
      await user.click(screen.getByRole("button", { name: /Products/ }));
      expect(screen.getByRole("dialog", { name: "Products" })).toHaveAttribute(
        "tabindex",
        "-1",
      );
    });

    it("renders children inside the panel when open", async () => {
      const user = userEvent.setup();
      renderNav();
      await user.click(screen.getByRole("button", { name: /Products/ }));
      expect(
        screen.getByRole("link", { name: "Product A" }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole("link", { name: "Product B" }),
      ).toBeInTheDocument();
    });
  });

  describe("keyboard navigation", () => {
    it("ArrowRight moves focus to next trigger", async () => {
      const user = userEvent.setup();
      renderNav();
      const productsTrigger = screen.getByRole("button", {
        name: /Products/,
      });
      const resourcesTrigger = screen.getByRole("button", {
        name: /Resources/,
      });

      productsTrigger.focus();
      await user.keyboard("{ArrowRight}");
      expect(resourcesTrigger).toHaveFocus();
    });

    it("ArrowLeft moves focus to previous trigger", async () => {
      const user = userEvent.setup();
      renderNav();
      const productsTrigger = screen.getByRole("button", {
        name: /Products/,
      });
      const resourcesTrigger = screen.getByRole("button", {
        name: /Resources/,
      });

      resourcesTrigger.focus();
      await user.keyboard("{ArrowLeft}");
      expect(productsTrigger).toHaveFocus();
    });

    it("ArrowRight navigates through all navigation items including plain links", async () => {
      const user = userEvent.setup();
      renderNav();
      const productsTrigger = screen.getByRole("button", {
        name: /Products/,
      });
      const resourcesTrigger = screen.getByRole("button", {
        name: /Resources/,
      });
      const aboutLink = screen.getByRole("link", { name: "About" });

      productsTrigger.focus();
      await user.keyboard("{ArrowRight}");
      expect(resourcesTrigger).toHaveFocus();
      await user.keyboard("{ArrowRight}");
      expect(aboutLink).toHaveFocus();
    });

    it("ArrowRight wraps from last item to first", async () => {
      const user = userEvent.setup();
      renderNav();
      const productsTrigger = screen.getByRole("button", {
        name: /Products/,
      });
      const aboutLink = screen.getByRole("link", { name: "About" });

      aboutLink.focus();
      await user.keyboard("{ArrowRight}");
      expect(productsTrigger).toHaveFocus();
    });

    it("ArrowLeft wraps from first item to last", async () => {
      const user = userEvent.setup();
      renderNav();
      const productsTrigger = screen.getByRole("button", {
        name: /Products/,
      });
      const aboutLink = screen.getByRole("link", { name: "About" });

      productsTrigger.focus();
      await user.keyboard("{ArrowLeft}");
      expect(aboutLink).toHaveFocus();
    });

    it("ArrowDown opens the sub-panel", async () => {
      const user = userEvent.setup();
      renderNav();
      const trigger = screen.getByRole("button", { name: /Products/ });

      trigger.focus();
      await user.keyboard("{ArrowDown}");
      expect(trigger).toHaveAttribute("aria-expanded", "true");
      expect(
        screen.getByRole("dialog", { name: "Products" }),
      ).toBeInTheDocument();
    });

    it("Escape closes open panel and returns focus to trigger", async () => {
      const user = userEvent.setup();
      renderNav();
      const trigger = screen.getByRole("button", { name: /Products/ });

      await user.click(trigger);
      expect(
        screen.getByRole("dialog", { name: "Products" }),
      ).toBeInTheDocument();

      await user.keyboard("{Escape}");
      expect(
        screen.queryByRole("dialog", { name: "Products" }),
      ).not.toBeInTheDocument();
      const panel = document.querySelector(
        '[role="dialog"][aria-label="Products"]',
      );
      expect(panel).toHaveAttribute("aria-hidden", "true");
      expect(trigger).toHaveFocus();
    });

    it("Enter opens the sub-panel", async () => {
      const user = userEvent.setup();
      renderNav();
      const trigger = screen.getByRole("button", { name: /Products/ });

      trigger.focus();
      await user.keyboard("{Enter}");
      expect(trigger).toHaveAttribute("aria-expanded", "true");
    });

    it("Space opens the sub-panel", async () => {
      const user = userEvent.setup();
      renderNav();
      const trigger = screen.getByRole("button", { name: /Products/ });

      trigger.focus();
      await user.keyboard(" ");
      expect(trigger).toHaveAttribute("aria-expanded", "true");
    });
  });

  describe("link", () => {
    it("renders an anchor with href", () => {
      renderNav();
      expect(screen.getByRole("link", { name: "About" })).toHaveAttribute(
        "href",
        "/about",
      );
    });

    it("applies aria-current=page when active", () => {
      render(
        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem value="about">
              <NavigationMenuLink href="/about" active>
                About
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>,
      );
      expect(screen.getByRole("link", { name: "About" })).toHaveAttribute(
        "aria-current",
        "page",
      );
    });

    it("does not set aria-current when not active", () => {
      renderNav();
      expect(screen.getByRole("link", { name: "About" })).not.toHaveAttribute(
        "aria-current",
      );
    });

    it("supports asChild", () => {
      render(
        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem value="home">
              <NavigationMenuLink asChild>
                <a href="/home">Home</a>
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>,
      );
      const link = screen.getByRole("link", { name: "Home" });
      expect(link.tagName).toBe("A");
      expect(link).toHaveAttribute("href", "/home");
    });
  });

  describe("roving tabindex", () => {
    it("first navigation item has tabIndex=0, others have tabIndex=-1", () => {
      renderNav();
      const productsTrigger = screen.getByRole("button", { name: /Products/ });
      const resourcesTrigger = screen.getByRole("button", {
        name: /Resources/,
      });
      const aboutLink = screen.getByRole("link", { name: "About" });
      expect(productsTrigger).toHaveAttribute("tabindex", "0");
      expect(resourcesTrigger).toHaveAttribute("tabindex", "-1");
      expect(aboutLink).toHaveAttribute("tabindex", "-1");
    });

    it("moves tabIndex=0 to focused item on ArrowRight", async () => {
      const user = userEvent.setup();
      renderNav();
      const productsTrigger = screen.getByRole("button", { name: /Products/ });
      const resourcesTrigger = screen.getByRole("button", {
        name: /Resources/,
      });
      const aboutLink = screen.getByRole("link", { name: "About" });

      productsTrigger.focus();
      await user.keyboard("{ArrowRight}");

      expect(productsTrigger).toHaveAttribute("tabindex", "-1");
      expect(resourcesTrigger).toHaveAttribute("tabindex", "0");
      expect(aboutLink).toHaveAttribute("tabindex", "-1");
    });

    it("restores tabIndex=0 to trigger after panel close via Escape", async () => {
      const user = userEvent.setup();
      renderNav();
      const productsTrigger = screen.getByRole("button", {
        name: /Products/,
      });

      await user.click(productsTrigger);
      expect(
        screen.getByRole("dialog", { name: "Products" }),
      ).toBeInTheDocument();

      await user.keyboard("{Escape}");
      const panel = document.querySelector(
        '[role="dialog"][aria-label="Products"]',
      );
      expect(panel).toHaveAttribute("aria-hidden", "true");
      expect(productsTrigger).toHaveFocus();
      expect(productsTrigger).toHaveAttribute("tabindex", "0");
    });
  });

  describe("role scoping", () => {
    it("panel links have implicit link role, no explicit role override", async () => {
      const user = userEvent.setup();
      renderNav();
      await user.click(screen.getByRole("button", { name: /Products/ }));
      const productA = screen.getByRole("link", { name: "Product A" });
      expect(productA).not.toHaveAttribute("role");
    });

    it("navigation bar links render as anchor elements with implicit link role", () => {
      renderNav();
      const aboutLink = screen.getByRole("link", { name: "About" });
      expect(aboutLink.tagName).toBe("A");
      expect(aboutLink).not.toHaveAttribute("role");
    });

    it("aria-haspopup=dialog is only on trigger buttons, not on plain links", () => {
      renderNav();
      const aboutLink = screen.getByRole("link", { name: "About" });
      expect(aboutLink).not.toHaveAttribute("aria-haspopup");

      const productsTrigger = screen.getByRole("button", {
        name: /Products/,
      });
      expect(productsTrigger).toHaveAttribute("aria-haspopup", "dialog");
    });
  });

  describe("ref forwarding", () => {
    it("forwards ref on NavigationMenu", () => {
      let ref: HTMLElement | null = null;
      render(
        <NavigationMenu
          ref={(el) => {
            ref = el;
          }}
        >
          <NavigationMenuList />
        </NavigationMenu>,
      );
      expect(ref).toBeInstanceOf(HTMLElement);
    });

    it("forwards ref on NavigationMenuTrigger", () => {
      let ref: HTMLButtonElement | null = null;
      render(
        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem value="test">
              <NavigationMenuTrigger
                ref={(el) => {
                  ref = el;
                }}
              >
                Test
              </NavigationMenuTrigger>
              <NavigationMenuContent>Content</NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>,
      );
      expect(ref).toBeInstanceOf(HTMLButtonElement);
    });

    it("forwards ref on NavigationMenuLink", () => {
      let ref: HTMLAnchorElement | null = null;
      render(
        <NavigationMenu>
          <NavigationMenuList>
            <NavigationMenuItem value="link">
              <NavigationMenuLink
                ref={(el) => {
                  ref = el;
                }}
                href="/test"
              >
                Link
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>,
      );
      expect(ref).toBeInstanceOf(HTMLAnchorElement);
    });
  });

  describe("displayName", () => {
    it("sets displayName on all sub-components", () => {
      expect(NavigationMenu.displayName).toBe("NavigationMenu");
      expect(NavigationMenuList.displayName).toBe("NavigationMenuList");
      expect(NavigationMenuItem.displayName).toBe("NavigationMenuItem");
      expect(NavigationMenuTrigger.displayName).toBe("NavigationMenuTrigger");
      expect(NavigationMenuContent.displayName).toBe("NavigationMenuContent");
      expect(NavigationMenuLink.displayName).toBe("NavigationMenuLink");
    });
  });

  describe("className override", () => {
    it("merges className on NavigationMenu", () => {
      render(
        <NavigationMenu className="custom-nav">
          <NavigationMenuList />
        </NavigationMenu>,
      );
      expect(
        screen.getByRole("navigation", { name: "Main navigation" }),
      ).toHaveClass("custom-nav");
    });
  });

  describe("data-slot attributes (ADR 5)", () => {
    it("emits data-slot on every NavigationMenu sub-component", async () => {
      const user = userEvent.setup();
      const { container } = renderNav();

      expect(container.querySelector('[data-slot="root"]')).not.toBeNull();
      expect(container.querySelector('[data-slot="list"]')).not.toBeNull();
      expect(
        container.querySelectorAll('[data-slot="item"]').length,
      ).toBeGreaterThan(0);
      expect(
        container.querySelectorAll('[data-slot="trigger"]').length,
      ).toBeGreaterThan(0);
      expect(
        container.querySelectorAll('[data-slot="link"]').length,
      ).toBeGreaterThan(0);

      await user.click(screen.getAllByRole("button")[0]!);
      expect(container.querySelector('[data-slot="content"]')).not.toBeNull();
    });
  });
});

describe("NavigationMenu list semantics (axe list)", () => {
  it("exposes each item as a list item", () => {
    render(
      <NavigationMenu>
        <NavigationMenuList>
          <NavigationMenuItem value="about">
            <NavigationMenuLink href="/about">About</NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem value="contact">
            <NavigationMenuLink href="/contact">Contact</NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>,
    );
    expect(
      within(screen.getByRole("list")).getAllByRole("listitem"),
    ).toHaveLength(2);
  });
});
