---
"@nuka-ui/core": major
---

Breaking: `SelectContextValue`, exported with `SelectContext` and `useSelect`, gains four required fields (`refs`, `floatingStyles`, `getReferenceProps`, `getFloatingProps`) now that Select positions its listbox with Floating UI. Code that reads the context through `useSelect()` is unaffected; code that renders `<SelectContext value={...}>` itself must supply them.

Behavior changes to check when upgrading:

- Select renders its listbox in a portal on `document.body`, so it is no longer clipped by an `overflow: hidden` parent. Tests that query the listbox inside a container need `screen` instead.
- Every portaled overlay (Select, Combobox, Popover, Tooltip, DropdownMenu, ContextMenu, Menubar, NavigationMenu, DatePicker calendar) uses the new `--nuka-z-popover` layer (120), above `--nuka-z-modal`.
- An overlay opened inside an open Dialog or Sheet renders inside the modal's panel, so it stays within the `aria-modal` subtree, and positions with `position: fixed` there. Dialog now centers with margins instead of a transform.
- Table's wrapper is a focusable region named by its caption only while it scrolls horizontally, and AppShellMain is a tab stop only while it scrolls vertically.
- Toaster keeps two live regions mounted while empty: an alert region for danger toasts, which now stack above the others, and a status region named "Notifications" for the rest. A Toast is no longer a live region itself. The empty Toaster no longer blocks clicks in its corner, and a toast pauses auto-dismiss while hovered or focused.
- Tooltip content can be hovered, so it stays open when the pointer moves onto it.
- Default accessible names: Progress is "Progress" (or "Loading" when indeterminate), and Combobox and CommandMenu inputs are "Search". ContextMenu's trigger no longer sets `aria-haspopup`. A completed or failed Stepper step is named with its number ("Step 2, completed"), a Switch with children inside a FormField is named by the field label and its children, and NumberInput names its input instead of its group.
- `styles.css` contains only the utility classes nuka-ui components use.
- Contrast raised to WCAG AA for input and strong borders, subtle text, dark muted text, the Slider track, and accent and status borders.
- New tokens: `--space-0-5`, `--space-1-5`, `--nuka-duration-instant`, `--nuka-duration-quick` and `--nuka-z-popover`.
