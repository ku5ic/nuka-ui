import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import {
  MenuCheckboxItemBase,
  MenuRadioGroupBase,
  MenuRadioItemBase,
  MenuItemWithNav,
} from "@nuka/components/Menu";

// The DropdownMenu, ContextMenu and Menubar tests cover these bases through
// their wrappers; this file covers what none of them reach.
describe("Menu bases", () => {
  it.each(["Enter", " "])(
    "toggles a checkbox item and closes the menu on %j",
    (key) => {
      const onCheckedChange = vi.fn();
      const onClose = vi.fn();
      render(
        <MenuCheckboxItemBase
          checked={false}
          onCheckedChange={onCheckedChange}
          onClose={onClose}
        >
          Show grid
        </MenuCheckboxItemBase>,
      );

      fireEvent.keyDown(
        screen.getByRole("menuitemcheckbox", { name: "Show grid" }),
        { key },
      );

      expect(onCheckedChange).toHaveBeenCalledWith(true);
      expect(onClose).toHaveBeenCalledOnce();
    },
  );

  it.each(["Enter", " "])("selects a radio item on %j", (key) => {
    const onValueChange = vi.fn();
    render(
      <MenuRadioGroupBase value="a" onValueChange={onValueChange}>
        <MenuRadioItemBase value="a">Light</MenuRadioItemBase>
        <MenuRadioItemBase value="b">Dark</MenuRadioItemBase>
      </MenuRadioGroupBase>,
    );

    fireEvent.keyDown(screen.getByRole("menuitemradio", { name: "Dark" }), {
      key,
    });

    expect(onValueChange).toHaveBeenCalledWith("b");
  });

  it("throws when a radio item renders outside a radio group", () => {
    vi.spyOn(console, "error").mockImplementation(() => undefined);
    expect(() =>
      render(<MenuRadioItemBase value="a">Light</MenuRadioItemBase>),
    ).toThrow("useMenuRadioGroup must be used within a MenuRadioGroup");
  });

  it("throws when an item with keyboard navigation renders outside menu content", () => {
    vi.spyOn(console, "error").mockImplementation(() => undefined);
    expect(() => render(<MenuItemWithNav>Copy</MenuItemWithNav>)).toThrow(
      "Menu item must be used within a MenuContent component",
    );
  });
});
