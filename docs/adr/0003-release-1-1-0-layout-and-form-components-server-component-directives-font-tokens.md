# 3. Release 1.1.0: layout and form components, server component directives, font tokens

Date: 2026-04-15

## Status

Accepted

Amended by [4. Release 1.1.3: use client on every component with a ref, Slot, or hooks](0004-release-1-1-3-use-client-on-every-component-with-a-ref-slot-or-hooks.md)

## Context

This record replaces ADR-036 to ADR-047 of the former `docs/DECISIONS.md`, and its sources are theirs.

### Eyebrow typography component (ADR-036)

- Page sections often put a small uppercase label above a heading, for example "Case study" above "Scaling the design system".
- The pattern was built ad hoc with `Text` plus manual `uppercase tracking-wide text-xs font-semibold` classes.

### VisuallyHidden accessibility utility component (ADR-037)

- Several components need screen-reader-only content. FileInput uses it for the hidden file input, and icon-only buttons need accessible labels.
- Consumers building accessible patterns need it too.
- The `sr-only` Tailwind class handles the styling. A component around it gives a discoverable API and consistent `as` polymorphism.

### Section layout component with spacing and background variants (ADR-038)

- Page layouts need semantic `<section>` elements with consistent vertical spacing and background colors from the token system.
- Consumers were using raw HTML sections with manual padding and background classes.

### SplitLayout two-column grid component (ADR-039)

- Two-column layouts such as sidebar plus main, or form plus preview, are common. Consumers built them with raw CSS grid or flex classes.
- Stacking on mobile and splitting into columns on desktop needs breakpoint-aware classes.

### ScrollArea with a CSS-only scrollbar (ADR-040)

- Custom scrollbar styling improves visual consistency across the library.
- There are two approaches. One is a JavaScript virtual scrollbar (the Radix ScrollArea pattern) that replaces native scrolling. The other is CSS-only styling of the native scrollbar.

### Scroll tokens for scrollbar theming (ADR-041)

- ScrollArea needs scrollbar colors that follow light and dark mode.
- Hardcoded colors would prevent consumer theming.

### NumberInput with controlled and uncontrolled state and FormField integration (ADR-042)

- Number inputs with increment and decrement controls are a common form pattern.
- The native `<input type="number">` gives arrow keys and spinner buttons, but the spinner UI varies across browsers and cannot be styled.

### FileInput with drag-and-drop and file list (ADR-043)

- File upload needs drag-and-drop, a file list with removal, and visual feedback for the drag-over state.
- Native file inputs provide none of these.

### Nav compound component with CSS-driven submenus (ADR-044)

- Horizontal navigation with optional dropdown submenus is a standard site-level pattern.
- The menu system (ADR-030) handles application menus with ARIA menu semantics and arrow-key navigation.
- Site navigation differs. It uses link semantics, Tab-based focus order, and hover or focus-within for submenu visibility.

### "use client" directive strategy for RSC compatibility (ADR-045)

- React Server Components (Next.js App Router) need an explicit `"use client"` boundary for components that use hooks, state-managed event handlers, or browser APIs.
- Pure render functions can run on the server without the directive.

### Semantic font family tokens with component-level override (ADR-046)

- Typography components need to reference font families through the token system and still allow per-instance overrides.
- A single `--nuka-font-family` token would force all typography onto one family, while headings, body, UI, and code usually use different families.

### inputVariants reuse in NumberInput and FileInput (ADR-047)

- NumberInput wraps a native `<input type="number">`, and FileInput contains a hidden `<input type="file">`.
- Both need intent-based border styling consistent with Input.

## Decision

### Eyebrow typography component (ADR-036)

- Add `Eyebrow` as a dedicated typography component with a `color` variant (base, muted, accent).
- The typographic treatment is fixed at uppercase, wide tracking, extra-small size, and semibold weight.
- The polymorphic `as` prop accepts `p` (default) or `span`.
- Rejected: a `variant`/`intent` system, because the component has no semantic color meaning beyond the three color options.

### VisuallyHidden accessibility utility component (ADR-037)

- Add `VisuallyHidden` as a thin wrapper around `sr-only`.
- The polymorphic `as` prop accepts `span` (default), `p`, `div`, and heading elements (`h1`-`h6`).
- There is no variant system.
- The ref is forwarded through a generic cast to `HTMLElement`.

### Section layout component with spacing and background variants (ADR-038)

- Add `Section` with three CVA variant axes. `spacing` is none, sm, md, lg, or xl. `background` is base, subtle, muted, or emphasis. `divider` is a boolean for a top border.
- The polymorphic `as` prop covers all block-level semantic elements (section, div, article, aside, main, header, footer).
- `asChild` is supported through Slot.

### SplitLayout two-column grid component (ADR-039)

- Add `SplitLayout` as a CSS grid component.
- `sidebar` is left or right. `sideWidth` is sm, md, lg, or xl, mapped to fractional grid templates.
- `stackBelow` sets the breakpoint at which the columns collapse to a single column.
- `gap` is responsive through `Responsive<GapScale>`.
- A pre-computed 32-entry layout class map (4 widths x 2 sides x 4 breakpoints) keeps every grid-template-columns class statically present for Tailwind scanning.
- The component expects exactly two children and warns in dev mode otherwise.

### ScrollArea with a CSS-only scrollbar (ADR-040)

- Use the CSS-only approach.
- A `.nuka-scroll-area` class in `animations.css` styles WebKit scrollbars (`::-webkit-scrollbar`, `::-webkit-scrollbar-track`, `::-webkit-scrollbar-thumb`) at 6px width and height.
- Firefox is handled with the standard `scrollbar-width: thin` and `scrollbar-color` properties, which reference the same tokens.
- The component adds `orientation` (vertical, horizontal, or both) for overflow control.
- `maxHeight` and `maxWidth` are inline styles. This is a justified exception because the dimensions are arbitrary and consumer-provided.
- `tabIndex` defaults to 0 for keyboard accessibility.
- Rejected: a JavaScript virtual scrollbar (Radix ScrollArea pattern), because it replaces native scrolling and loses momentum scrolling on mobile and accessibility features.

### Scroll tokens for scrollbar theming (ADR-041)

- Add two semantic tokens, `--nuka-scroll-thumb` and `--nuka-scroll-track`.
- The light theme uses neutral-400 and neutral-100. The dark theme uses neutral-dark-border and neutral-dark-subtle.
- They follow the existing two-layer architecture. Semantic tokens reference primitives, and components reference semantic tokens.
- Rejected: hardcoded scrollbar colors, because they would prevent consumer theming.

### NumberInput with controlled and uncontrolled state and FormField integration (ADR-042)

- Add `NumberInput` wrapping a native `<input type="number">` with the browser spinner hidden (`appearance: textfield`).
- It adds custom increment and decrement buttons with Icon-wrapped SVGs.
- `useControllableState` provides the controlled and uncontrolled dual API, following the Slider pattern.
- `useFormFieldProps` provides FormField integration, following the Input pattern.
- It renders as `<div role="group">` with `aria-label` forwarded to the group.
- The buttons are disabled at the min and max boundaries.
- `incrementLabel` and `decrementLabel` props let consumers supply accessible button labels.

### FileInput with drag-and-drop and file list (ADR-043)

- Add `FileInput` with a drag-and-drop zone styled by the `fileInputZoneVariants` CVA (intent x isDragOver compound variants).
- A hidden native `<input type="file">` is wrapped in `VisuallyHidden`.
- The file list is a `<ul role="list">` with `DismissButton` for file removal.
- `useFormFieldProps` provides FormField integration.
- File size formatting (B, KB, MB) is an internal utility.
- The `maxFiles` prop caps the file count and warns in dev mode.
- Single-file mode (no `multiple` prop) replaces the file list on each selection.

### Nav compound component with CSS-driven submenus (ADR-044)

- Add `Nav` as a compound component.
- `Nav` is the root `<nav>`, and `NavList` is a `<ul>`.
- `NavItem` is an `<li>` with the `group` class.
- `NavLink` is an `<a>` with an `active` prop that sets `aria-current="page"`.
- `NavTrigger` is a `<button>` with a chevron icon and `aria-haspopup`.
- `NavSubmenu` is a `<ul>` positioned absolutely, shown through `group-hover` and `group-focus-within`.
- Submenus are CSS-driven through the Tailwind `group-hover:` and `group-focus-within:` utilities, with no JavaScript state.
- `NavLink` and `NavTrigger` support `asChild` through Slot.
- Rejected: using `useMenuNavigation` from the menu system, because site navigation links follow standard Tab focus order. Arrow-key menu navigation would violate user expectations and conflict with the ARIA link role.

### "use client" directive strategy for RSC compatibility (ADR-045)

- Include `"use client"` only on components that contain React hooks (`useState`, `useEffect`, `useRef` with mutation, `useContext`, custom hooks).
- Components that use only `cn()`, CVA, `Slot`, and `forwardRef` do not include the directive.
- The directive goes at the top of the component source file, not in `index.ts`, and the build preserves it in the compiled output.
- Amendment (2026-04-17, nuka-ui 1.1.3). The 1.1.2 release showed the server-safe subset was architecturally fragile. A consumer attaching a ref to a "server-safe" component from a Server Component triggered the RSC serialization error. `BreadcrumbLink` rendered with `asChild` and `next/link` hit this in practice.
- nuka-ui 1.1.3 adopts a new policy. Every component that accepts a `ref` prop, uses `Slot`, uses `asChild`, or calls a hook carries `"use client";`. In practice this means every public component. ADR-048 holds the new policy in full.
- The SEO concern that motivated the server-safe subset was a misunderstanding. Client Components are still server-rendered during the initial response, and the directive controls hydration code shipping, not rendering location.

### Semantic font family tokens with component-level override (ADR-046)

- Add four semantic font family tokens. `--nuka-font-heading` defaults to serif, `--nuka-font-body` to sans, `--nuka-font-ui` to sans, and `--nuka-font-code` to mono.
- Each typography component references the token for its role. `Text` and `Eyebrow` use `--nuka-font-body`. `Code` and `Kbd` use `--nuka-font-code`.
- `Heading` accepts a `family` prop that overrides the token with a specific primitive.
- Without `family`, the CSS variable drives the font. With it, the component applies the primitive directly and bypasses the variable.
- A consumer can set all headings to sans globally with `--nuka-font-heading: var(--font-family-sans)` and still override one heading with `<Heading family="serif">`.
- Rejected: a single `--nuka-font-family` token, because it would force all typography onto the same family.

### inputVariants reuse in NumberInput and FileInput (ADR-047)

- NumberInput imports and applies `inputVariants` from `Input.variants.ts` directly on its native input, instead of defining its own CVA instance. This gives visual parity with Input for intent and size variants.
- FileInput defines its own `fileInputZoneVariants`, because its drop zone has a different visual treatment (dashed border, larger padding, drag-over state) that does not overlap with input field styling.
- The hidden file input inside FileInput receives no visual styling.

## Consequences

### Eyebrow typography component (ADR-036)

- Repeated utility class combinations for the eyebrow pattern are gone.
- `color` is the only variant axis. There is no `size` prop because the typographic treatment is fixed by design.
- At 1.1.0 there is no `"use client"` directive. It is a pure render component and server-safe. The 1.1.3 amendment in ADR-045 later changed the policy.

### VisuallyHidden accessibility utility component (ADR-037)

- It is used internally and externally. FileInput uses it for the hidden file input, and consumers use it for accessible labels.
- The heading element options allow hidden headings for the document outline without visual presence.
- At 1.1.0 there is no `"use client"` directive and it is server-safe. The 1.1.3 amendment in ADR-045 later changed the policy.

### Section layout component with spacing and background variants (ADR-038)

- The spacing variant uses responsive padding values, for example `py-(--space-6) md:py-(--space-8)` for `md`.
- The background variant maps directly to semantic surface tokens (`--nuka-bg-base`, `--nuka-bg-subtle`, and so on).
- There is no `variant`/`intent` pattern, because Section is structural chrome with no semantic color meaning.
- The `emphasis` background with `text-(--nuka-text-inverse)` allows dark section blocks inside light pages.

### SplitLayout two-column grid component (ADR-039)

- The lookup table approach follows ADR-022 for responsive class generation.
- `asChild` is supported for rendering as semantic elements.
- At 1.1.0 there is no `"use client"` directive. It is a server-safe layout primitive. The 1.1.3 amendment in ADR-045 later changed the policy.
- The two-child constraint is validated only in development, to avoid runtime overhead.

### ScrollArea with a CSS-only scrollbar (ADR-040)

- There is no JavaScript scrollbar replacement. Native scrolling is preserved, including momentum scrolling on mobile and accessibility features.
- WebKit and Firefox get different levels of customization. WebKit gets full track and thumb styling. Firefox gets thin width and a two-color scheme. This tradeoff is acceptable.
- `tabIndex={0}` lets keyboard users scroll the container with arrow keys.
- At 1.1.0 there is no `"use client"` directive and it is server-safe. The 1.1.3 amendment in ADR-045 later changed the policy.

### Scroll tokens for scrollbar theming (ADR-041)

- Consumers can retheme scrollbar colors by overriding two tokens.
- Both tokens are added to `tokens.css` (multi-theme) and `root.css` (light-only).
- The dark theme values reuse existing dark surface primitives, which keeps them coherent with borders and subtle surfaces.

### NumberInput with controlled and uncontrolled state and FormField integration (ADR-042)

- The `"use client"` directive is required because of interactive state.
- It reuses `inputVariants` from Input for visual consistency, so no separate CVA is needed.
- `tabIndex={0}` on the control buttons keeps them keyboard accessible.
- The `role="group"` wrapper with `aria-label` groups the three controls for assistive technology.
- Custom button labels enable localization.

### FileInput with drag-and-drop and file list (ADR-043)

- The `"use client"` directive is required because of drag state and file state.
- It consumes three internal utilities. `VisuallyHidden` covers the hidden input, `DismissButton` covers file removal, and `Text` covers labels and file info.
- The compound variant matrix (4 intents x 2 drag states = 8 entries) gives visual feedback for every intent and drag combination.
- `dragLabel` and `browseLabel` props enable localization.
- `React.useId()` generates input IDs when FormField does not provide one.

### Nav compound component with CSS-driven submenus (ADR-044)

- At 1.1.0 no Nav component carries `"use client"`, so all are server-safe. The 1.1.3 amendment in ADR-045 later changed the policy.
- CSS-driven submenus work without JavaScript but do not support the ARIA menu keyboard model (arrow-key navigation between items). This is intentional, because site navigation uses Tab-based focus.
- `NavTrigger` declares `aria-haspopup` but not `aria-expanded`. Toggling `aria-expanded` needs JavaScript state, which would force a `"use client"` boundary and remove the server-safe guarantee.
- The tradeoff is accepted. Screen readers announce the trigger as having a popup, and `group-focus-within` keeps the submenu reachable by Tab.
- The `NavSubmenu` `align` prop (start or end) controls horizontal positioning for menus at the viewport edge.
- The `NavLink` `active` prop sets `aria-current="page"` and accent text color, following the Breadcrumb pattern (ADR-031).

### "use client" directive strategy for RSC compatibility (ADR-045)

- The 1.1.0 server-safe components were Alert, AppShell, AspectRatio, Badge, Banner, Breadcrumb, Button, Card, Code, Container, Divider, EmptyState, Eyebrow, Grid, Heading, Icon, Kbd, Nav, Pagination, ScrollArea, Section, Skeleton, Spinner, SplitLayout, Stack, Tag, Text, Textarea, Timeline, and VisuallyHidden. They work in RSC without wrapping.
- Client-required components include the directive and can be imported from server components in Next.js without extra configuration, because the bundler creates the client boundary.
- The decision is per file, not per component directory. A compound component may have server-safe and client-required sub-components in the same directory.
- Since 1.1.3 the server-safe subset above no longer applies, because every public component carries `"use client";`.

### Semantic font family tokens with component-level override (ADR-046)

- Global typography changes need one token override per role and no edits to component files.
- The `family` prop on `Heading` is the only component-level font override. Other components use their token with no override prop, which keeps the API minimal.
- `--nuka-font-ui` stays separate from `--nuka-font-body` even though both default to sans. Products can then use different fonts for UI chrome and long-form text.

### inputVariants reuse in NumberInput and FileInput (ADR-047)

- NumberInput has no `NumberInput.variants.ts` file. This is a justified exception to the "every component with CVA gets a variants file" rule, because the CVA instance belongs to Input.
- FileInput has `FileInput.variants.ts` with its own compound variant matrix (intent x isDragOver).
- Future form controls that wrap a styled `<input>` should follow NumberInput and reuse `inputVariants` instead of duplicating the definitions.
- The shared CVA source guarantees visual consistency between Input, NumberInput, and Textarea.
