# 2. Release 1.0.0: variant and intent API, two-layer tokens, first-party primitives

Date: 2026-04-13

## Status

Accepted

## Context

This record replaces ADR-001 to ADR-035 of the former `docs/DECISIONS.md`, and its sources are theirs.

### Variant and intent API (ADR-001)

- Components that carry semantic meaning (danger, success, warning) need visual weight and semantic color expressed independently.
- The naive approach is flat variants such as `variant="danger"` and `variant="ghost-danger"`.

### Token architecture, primitives and semantic layer (ADR-002)

- CSS custom properties serve two needs, a consistent scale for the system's internals and easy overrides for consumer theming.
- Flat token structures make theming hard. Deeply nested structures make maintenance hard.

### `data-theme` attribute for theming (ADR-003)

- Theme switching needs a CSS selector anchor.
- The common approaches are class-based (`.dark`) or attribute-based (`data-theme="dark"`).

### No component-level tokens by default (ADR-004)

- Some design systems define per-component tokens (`--button-bg`, `--button-text`, and so on) for maximum consumer flexibility.

### Flat variants deferred in favor of variant and intent (ADR-005)

- The first Button implementation used flat variants, including `danger` as a variant.
- During development it became clear this would not scale.

### Badge variant naming, element choice, and focus ring (ADR-006)

- Badge is a non-interactive display label.
- It uses the same variant + intent architecture as Button but needs different variant names and has no interactive states.

### Text polymorphism with an `as` allow-list (ADR-007)

- Text is a typography primitive that renders different HTML elements by context, such as `<p>`, `<span>`, `<label>`, `<li>`, and `<time>`.
- It needs a polymorphism mechanism.

### Divider (ADR-008)

- Divider is a visual separator that renders as a horizontal rule or a vertical line, and can show a centered text label.
- Its design needs differ from interactive or semantically colored components such as Button and Badge.

### First-party Slot and composeRefs instead of Radix UI (ADR-009)

- The project used `@radix-ui/react-slot` and its transitive dependency `@radix-ui/react-compose-refs` for the `asChild` pattern on Button and Badge.
- It was the only Radix package in `dependencies`.

### Avatar image loading (ADR-010)

- Avatar needs image loading state to avoid a flash of broken image.
- When an `<img>` fails to load, the browser briefly shows a broken image icon before `onError` fires, which is visible and disrupts layout.
- Radix UI's Avatar primitive handles this natively, but nuka-ui has a no-third-party-UI-primitives policy (ADR-009).

### Icon accessibility contract (ADR-011)

- Icon is a sizing and accessibility wrapper for SVG icons from any library.
- It handles two accessibility modes, decorative and labelled.
- Child SVGs must be hidden from the accessibility tree whatever the consumer passes.

### Kbd (ADR-012)

- Kbd is a display-only primitive that renders keyboard key labels.
- Its design needs differ from interactive or semantically colored components.

### Select (ADR-013)

- Select is the most complex Tier 2 component.
- It needs a custom dropdown with keyboard navigation, styled to match `Input`, using the ARIA combobox pattern (`role="combobox"` + `role="listbox"`).
- A native `<select>` cannot be styled to match reliably across browsers.

### Alert, Progress, and Skeleton (ADR-014)

- Alert, Progress, and Skeleton are the first Tier 3 (feedback and display) components.
- Each has design needs that differ from the interactive patterns of Tiers 1 and 2.

### `@floating-ui/react` (ADR-015)

- Tooltip and Popover need floating position logic, including scroll observation, overflow boundary detection, flip/shift/arrow middleware, cross-browser measurement, and repositioning on scroll and resize.
- This is the class of problem that led ADR-009 to remove Radix UI, but the scope and nature of the dependency differ.

### Tooltip and Popover (ADR-016)

- Tooltip and Popover are the first floating UI components in nuka-ui.
- They share positioning infrastructure (`@floating-ui/react`) but have distinct interaction models, ARIA patterns, and focus management needs.

### Toast (ADR-017)

- Toast is a programmatic notification system, invoked imperatively (`toast('message')`) and not declaratively.
- It needs a state pattern that works outside the React render tree.

### Banner (ADR-018)

- Banner is a full-width informational strip for persistent, non-urgent messages such as announcements, maintenance notices, and cookie consent.
- It looks like Alert but has a different semantic role.

### EmptyState (ADR-019)

- EmptyState is a blank-slate component for empty lists, search results, and tables.
- It is a structural layout component with no semantic color meaning.

### Timeline (ADR-020)

- Timeline displays a vertical sequence of events.
- It is display-only with ordered data, unlike interactive step indicators and progress trackers.

### Responsive prop pattern (ADR-021)

- Layout components (Stack, Grid, Container) need per-breakpoint control over direction, gap, column count, alignment, and other geometric properties.
- A fixed set of props (`direction`, `directionSm`, `directionMd`, ...) causes prop explosion.
- Inline styles bypass Tailwind's design system integration.

### Lookup tables for responsive classes (ADR-022)

- Tailwind v4 scans source files for complete class strings at build time.
- Dynamically built class strings such as `` `${prefix}:flex-row` `` cannot be detected by the scanner and are purged from the output CSS.

### useControllableState (ADR-023)

- The controlled/uncontrolled state pattern was inlined identically in Switch, Slider, RadioGroup, Tooltip, Popover, and Select (twice).
- Each copy was three lines, an `isControlled` boolean, an internal `useState`, and a derived current value.
- The pattern is boilerplate with no component-specific variation.

### useFormFieldProps (ADR-024)

- Every form control (Input, Textarea, Slider, Switch, RadioGroup, SelectTrigger) had an identical block that resolved id, disabled, aria-invalid, aria-describedby, and aria-required by merging consumer props with `FormFieldContext` values.
- The logic was copied verbatim, except that Switch intentionally omits aria-invalid.

### DismissButton and Portal (ADR-025)

- Four components (Alert, Banner, Tag, Toast) each had a hand-rolled dismiss button with slightly different styles.
- Alert lacked the focus ring Banner had, and Toast used a unicode character instead of an SVG.
- Tooltip and Popover contained identical portal rendering with an SSR guard.

### Card (ADR-026)

- Card is a surface container.
- It needs visual differentiation (elevated, outlined, filled) but carries no semantic color meaning, since standard UI patterns have no "danger card" or "success card".

### Collapsible and Accordion (ADR-027)

- Collapsible needs a height animation without JavaScript measurement.
- Accordion needs single/multiple open state coordination and keyboard navigation between triggers.

### Tabs (ADR-028)

- Tabs must preserve panel content, follow the ARIA tabs keyboard specification, and support two common activation modes.

### Dialog and Sheet (ADR-029)

- Dialog needs WCAG 2.4.3 focus management (focus moves into the dialog on open, returns to the trigger on close, and Tab cycles within the dialog) and scroll lock.
- Sheet is semantically identical to Dialog with a different visual presentation.

### Menu system (ADR-030)

- DropdownMenu, ContextMenu, and Menubar all need arrow-key navigation with type-ahead.
- They use menu semantics (`role="menu"`, `role="menuitem"`), distinct from the listbox semantics (`role="listbox"`, `role="option"`) of Select.

### NavigationMenu, Breadcrumb, and Pagination (ADR-031)

- Three navigation components were needed for site-level navigation.
- Each is structural chrome with no semantic color intent.

### Stepper and Sidebar (ADR-032)

- Stepper is a multi-step flow indicator with no native ARIA role.
- Sidebar is the most complex navigation component.
- It needs three rendering modes (desktop expanded, desktop collapsed icon-only, mobile Sheet drawer) while sharing content across them.

### Token improvements and contrast fixes (ADR-033)

- The token system had six structural gaps.
  - No feedback primitive scale.
  - Shadow bypass in dark mode.
  - No accent-fg.
  - No elevation shadows.
  - No backdrop overlay.
  - No disabled tokens.
- It also had six pre-existing WCAG 2.2 AA contrast failures in feedback categories.
- The structural gaps were addressed first, by converting feedback primitives from role-named steps to a numeric scale and adding the missing semantic tokens. The contrast failures were resolved as a follow-up.

### Dark surface sub-scale and intent foreground tokens (ADR-034)

- The dark semantic layer had hardcoded `oklch()` values for bg-base, bg-subtle, bg-muted, border-base, input-bg, and input-bg-readonly because no matching primitives existed.
- Consumers could not retheme dark surfaces without editing the semantic layer.
- Filled colored surfaces (primary buttons, solid badges, stepper indicators) used `text-(--nuka-text-inverse)`.
  - In dark mode that token resolves to `neutral-950` (14% L), which gives 2.56:1 on accent-500 (44% L) and fails WCAG AA.
  - `--nuka-accent-fg` (white in both themes) gives 7.77:1 on accent-500, but danger and success had no equivalent.
- In dark mode `--nuka-accent-bg-subtle` referenced `accent-800` (20.8% L), 9 L points below bg-base (30% L).
- Alert secondary/default, Banner default, and the SelectItem selected state therefore rendered as dark wells and not raised tinted surfaces.

### cloneElement vs Slot for asChild components with internal content (ADR-035)

- The `asChild` pattern uses `Slot` to merge wrapper props onto a consumer-provided child.
- Slot needs exactly one React element as its child. This works for `PaginationLink` and `Button`, whose `Comp` element has no internal children, so the consumer's child is the sole content.
- `PaginationPrevious` and `PaginationNext` render internal content (an Icon and label text) inside `Comp`.
- With `asChild=true` and `Comp=Slot`, Slot receives both the internal Icon and the consumer's child, which breaks the single-child constraint.

## Decision

### Variant and intent API (ADR-001)

- Separate `variant` and `intent` into distinct props.
  - `variant` controls visual weight and shape (primary, secondary, outline, ghost, link).
  - `intent` controls semantic color (default, danger, success, warning).
- All variant x intent combinations are valid. CVA `compoundVariants` handles class composition.
- Rejected: flat variants, because they are simpler at first but cause combinatorial explosion, and `ghost-danger`, `outline-success`, and `link-warning` become unwieldy and undiscoverable.
- Rejected: CSS data attributes (`<Button data-intent="danger">`), because they avoid prop pollution but lose TypeScript type safety and make the API less explicit.

### Token architecture, primitives and semantic layer (ADR-002)

- Use a two-layer token architecture.
  - Primitive tokens are raw scale values with no `--nuka-` prefix (for example `--color-accent-500`, `--space-4`).
  - Semantic tokens are purpose-driven, `--nuka-` prefixed, and reference primitives (for example `--nuka-accent-bg: var(--color-accent-500)`).
- Components reference only semantic tokens.
- Consumers can remap semantic tokens without touching primitives.
- Rejected: a single flat layer, because dark mode and theming would require overriding every token individually.
- Rejected: three layers (primitives to semantic to component), because it is more granular but premature for the current component count. Deferred until component-specific theming needs arise.

### `data-theme` attribute for theming (ADR-003)

- Use the `data-theme` attribute on a container element.
- Semantic tokens are scoped to `[data-theme="light"]` and `[data-theme="dark"]`.
- Rejected: class-based theming (`.dark`), because it is Tailwind's default and works, but it collides with utility classes and makes nested themes awkward.
- Rejected: `prefers-color-scheme` only, because it is automatic but gives consumers no control over manual theme switching.

### No component-level tokens by default (ADR-004)

- Components reference semantic tokens directly.
- Component-level tokens are added only when a component has styling needs that existing semantic tokens cannot express.
- Rejected: per-component tokens for everything, because they give maximum flexibility at the cost of significant maintenance overhead and cognitive load for consumers learning the token system.

### Flat variants deferred in favor of variant and intent (ADR-005)

- Migrate to variant + intent before any other component is built.
- `danger`, `success`, and `warning` are intents, not variants.
- The migration was done early to avoid a breaking change later.

### Badge variant naming, element choice, and focus ring (ADR-006)

- Use `solid`/`subtle`/`outline` instead of `primary`/`secondary`/`ghost`.
  - Button's names describe action weight, and "primary" means the main action.
  - Badge has no actions, so its variants describe appearance. `solid` is a filled background, `subtle` a tinted background, and `outline` a bordered label.
  - Action-semantic names on a display-only element would mislead.
- Use `<span>` as the default element.
  - A `<span>` has no implicit ARIA role, which is correct for a non-interactive inline label.
  - Rejected: `<div>`, because it breaks inline flow.
  - Rejected: `<button>`, because it implies interactivity Badge does not have.
  - When interactivity is needed, consumers use `asChild` to render an interactive element.
- Put no focus ring in the base classes.
  - Badge is not interactive and never receives focus. Focus ring classes would never fire or would wrongly suggest interactivity.
  - When `asChild` wraps an interactive child such as `<a>`, the child's own focus styles apply and Badge adds nothing.

### Text polymorphism with an `as` allow-list (ADR-007)

- Use an `as` prop, not `asChild`.
  - `asChild` (Radix Slot) is for component composition, such as rendering a Button as a router Link.
  - Text's polymorphism is element switching. The consumer selects a semantic element and does not composite an external component.
  - Rejected: `asChild`, because it would add Radix as a dependency for a component with no Radix-native behavior.
- Use an allow-list (`TextElement` union), not full generic polymorphism.
  - The valid elements are `p`, `span`, `label`, `li`, `time`, `abbr`, `figcaption`, `div`.
  - An explicit union documents intent, keeps the type signature simple, and prevents misuse such as `as="button"`, which should use Button.
  - Rejected: a fully generic `as` prop (`<Text<T> as={T}>`), because the exact attribute inference is powerful but adds generic component signatures, conditional ref types, and complex narrowing.
- The ref type is `HTMLElement` (common base) since the rendered element varies.

### Divider (ADR-008)

- Give Divider no `variant` or `intent` props.
  - It is structural chrome with no semantic color meaning, and `intent` on a line separator would be API noise.
  - Its color comes from the single neutral token `--nuka-border-base`.
  - A consumer who needs a colored divider uses `className`.
- Use a conditional root element.
  - Horizontal without label renders `<hr>`, which has implicit `role="separator"` and `aria-orientation="horizontal"` and needs no redundant ARIA attributes.
  - Vertical without label renders `<div role="separator" aria-orientation="vertical">`, because `<hr>` does not support vertical orientation in practice.
  - Horizontal with label renders `<div role="separator" aria-orientation="horizontal">`, because the labeled layout is a flex container and not a semantic rule.
  - The ref type is `HTMLElement`, the common supertype of `HTMLHRElement` and `HTMLDivElement`, the same pattern as Text (ADR-007).
- Vertical + label is explicitly unsupported.
  - It needs 90-degree text rotation and is semantically unclear.
  - The component logs a `console.warn` in development and renders the vertical divider without the label.
- Give Divider no `asChild`.
  - It is not polymorphic and has no valid use for rendering a separator as another element.
  - Rejected: `asChild`, because it would add Radix as a dependency for zero benefit.

### First-party Slot and composeRefs instead of Radix UI (ADR-009)

- Remove all Radix UI dependencies.
- Implement `Slot` and `composeRefs` first-party in `src/utils/slot.tsx`. The public `asChild` prop API is unchanged.
- `Slot` merges props, refs, event handlers, className, and style from the Slot element onto its single child.
- `composeRefs` composes several refs (function refs and ref objects) into one ref callback.
- Reasoning
  - nuka-ui is a portfolio project that demonstrates platform-level frontend engineering, and a third-party primitive, even a small one, obscures understanding of a well-known pattern.
  - The `Slot` contract is stable, and the implementation is non-trivial enough to own, since ref composition, event handler merging, className concatenation, and style merging each need deliberate handling.
- Rejected: keeping `@radix-ui/react-slot` as a sanctioned carve-out, because it is inconsistent with the no-third-party-UI-primitives policy and would make the boundary subjective.
- Rejected: dropping `asChild` entirely, because it is a genuine composition tool, and removing it would push consumers into less ergonomic patterns (wrapper elements, manual className forwarding) without good reason.

### Avatar image loading (ADR-010)

- Track image loading state in React (`loaded`, `errored`) with `onLoad`/`onError` handlers.
- Always render the fallback layer (initials or icon) as the visible base layer.
- Layer the `<img>` on top with `opacity-0` initially, switched to `opacity-100` on successful load.
- On error, remove the `<img>` from the DOM so the fallback stays visible.
- Put `key={src}` on the `<img>` to force a clean remount when `src` changes, so no stale image shows.
- The parent detects the `src` change through a previous-value ref and resets `loaded`/`errored` synchronously during render. This is simpler and more reliable than a `useEffect` with cleanup that resets state.
- Rejected: `onError` only, because the broken image icon is visible during the network round trip before `onError` fires.
- Rejected: the Radix Avatar primitive, because it violates the no-third-party-UI-primitives policy (ADR-009) and the load state management is simple enough to own.
- Rejected: `useEffect` with cleanup for `src` changes, because it means more code and more edge cases (stale closures, races between effect cleanup and state updates). `key={src}` achieves the same reset with no extra code.

### Icon accessibility contract (ADR-011)

- Icon is decorative by default.
  - Without a `label` prop it renders `aria-hidden="true"` on the wrapper.
  - Most icon use is decorative, next to visible text that already carries the meaning.
  - Requiring `aria-hidden` on every decorative icon would be error-prone and lead to violations when forgotten.
  - The `label` prop switches to labelled mode (`role="img"` + `aria-label`), the minority case for standalone icons.
- Use `React.cloneElement` to inject `aria-hidden` onto child SVGs.
  - The accessible name lives on the wrapper, so the child SVG must always be `aria-hidden="true"`.
  - Icon clones the child and injects `aria-hidden="true"`, `width="100%"`, and `height="100%"`, so the wrapper owns the accessibility contract and not the consumer.
- Constrain `children` to `React.ReactElement`.
  - `React.cloneElement` works only on a single element, and the type enforces that. `React.ReactNode` is rejected for that reason.
  - In development, a runtime warning fires when `children` is not a valid element.
  - This trades flexibility (no string children, no fragments) for safety, since Icon wraps a single SVG.
- Give Icon no `variant` or `intent`.
  - It is a utility wrapper with no semantic color role.
  - Its `color` prop maps to `--nuka-text-*` tokens with `"inherit"` as the default, so the icon inherits `currentColor` from its parent.
- Use two CVA instances, `iconVariants` and `iconColorVariants`.
  - This follows the Spinner precedent (`spinnerVariants` + `spinnerColorVariants`), which had no ADR before this one.
  - Separate size and color instances keep each concern isolated and composable.
  - The `color` prop conflicts with the native HTML `color` attribute on `HTMLSpanElement`. It is resolved with `Omit<React.HTMLAttributes<HTMLSpanElement>, "color">`, the same pattern as Spinner.

### Kbd (ADR-012)

- Render a `<kbd>` element.
  - It is semantically defined as keyboard input and is the only valid root. `<span>`, `<code>`, and other elements are not appropriate.
- Give Kbd no `variant` or `intent` props.
  - It is structural chrome, and `intent="danger"` on a key label has no valid use.
  - One visual treatment uses `--nuka-bg-subtle`, `--nuka-border-base`, and `--nuka-text-base`.
  - Consumers who need custom color use `className`.
- Give Kbd no `asChild`.
  - `<kbd>` is the semantic, no other element can substitute for it, and `asChild` would add complexity and encourage incorrect usage.
- Use `size` as the only variant axis.
  - Three sizes (`sm`, `md`, `lg`) cover tooltips (small), body copy (medium), and command palettes (large).
  - No other axis is meaningful for a key label.
- Use an individual `<kbd>` composition model.
  - The HTML spec describes shortcuts as nested `<kbd>` elements, a wrapping `<kbd>` containing individual `<kbd>` children.
  - `Kbd` renders a single key, and consumers compose sequences themselves.
  - There is no `KbdGroup` and no `keys` prop, since that is a separate concern.

### Select (ADR-013)

- Use a composable multi-component API of five parts.
  - `Select` is the root context provider.
  - `SelectTrigger` is the combobox button.
  - `SelectContent` is the listbox container.
  - `SelectItem` is the option.
  - `SelectSeparator` is the visual divider.
  - Consumers compose them declaratively. This matches Radix Select and shadcn/ui and gives control over content without passing an array of option objects.
- Keep the listbox `<div role="listbox">` always in the DOM with `hidden={!open}`.
  - `aria-controls` on the trigger then always resolves to a valid element.
  - Rejected: conditional rendering (`{open && <div>}`), because it leaves `aria-controls` pointing at a missing element when closed, which ARIA 1.2 allows but axe-core flags.
  - `hidden` removes the element from the accessibility tree and keeps it in the DOM.
  - It also lets `SelectItem` components register their labels on mount, so the trigger can show the selected label while the listbox is closed.
- Use a registry version counter for synchronous label display.
  - `SelectItem` registers its value, label, and ref through `useLayoutEffect` on mount.
  - The option registry is a `Map` in a ref for stable identity.
  - A `registryVersion` state counter increments on each registration and is a `useMemo` dependency of the context value.
  - This forces context consumers, notably `SelectTrigger`, to re-render when options register, so the trigger shows the selected label right after mount.
- Use an `aria-label` fallback for the combobox accessible name.
  - `role="combobox"` has `nameFrom: author`, so text content does not contribute to the name.
  - Without `aria-labelledby` (outside a `FormField`), the trigger derives `aria-label` from the selected option label, the `placeholder` prop, or the fallback `"Select"`.
  - Inside `FormField`, `aria-labelledby` from the `Label` takes precedence and `aria-label` is omitted.
- Treat the Storybook a11y panel's "inconclusive" `aria-controls` report on Select stories as a known tooling limit.
  - axe-core runs in the parent frame and cannot resolve element IDs inside the story iframe.
  - Console inspection confirms the DOM is correct. `aria-controls` on the trigger matches the `id` of the listbox, which is in the DOM with `hidden=""`.
  - It is not a WCAG violation.

### Alert, Progress, and Skeleton (ADR-014)

- Alert uses controlled-only dismiss with no internal state.
  - An optional `onDismiss?: () => void` prop renders a dismiss button when provided.
  - There is no internal `open`/`isOpen` state, and the consumer owns visibility. This matches React's controlled component pattern and avoids dual controlled/uncontrolled modes for a simple presentational component.
  - The dismiss button is a plain `<button>` with ghost styling and not a `Button` component, which avoids circular import risk and over-engineering for a single icon button.
- Progress uses two CVA instances.
  - `progressTrackVariants` styles the outer track and owns `size`.
  - `progressFillVariants` styles the inner fill and owns `intent`.
  - `size` and `intent` apply to different DOM elements. A single instance would pass the full variant set to both elements with unused variants on each.
- Skeleton has no variant, intent, or size prop, and a hardcoded `aria-hidden`.
  - It is purely structural with no semantic color meaning.
  - It has a `shape` prop (`rect`, `circle`, `text`).
  - Consumers control dimensions through `className` or `style`, because skeleton dimensions must match the content they replace, which varies per usage.
  - `aria-hidden="true"` is hardcoded and not overridable, since Skeleton is visual decoration. Loading announcements belong to the parent context (for example `aria-busy` on a container), never the skeleton.
  - Letting consumers remove `aria-hidden` would create an accessibility antipattern.
- Progress indeterminate mode uses a CSS animation with reduced-motion support.
  - When `value` is `undefined`, Progress runs the `nuka-progress-indeterminate` keyframe animation.
  - `aria-valuenow` is omitted, not set to the string `undefined`, per the ARIA progressbar specification.
  - `@media (prefers-reduced-motion: reduce)` disables the animation, with no JavaScript prop.
- ADR-025 extracts the dismiss button into the shared `DismissButton` utility (`src/utils/dismiss-button.tsx`), which supersedes the inline implementation in the first Alert decision.

### `@floating-ui/react` (ADR-015)

- Add `@floating-ui/react` to `dependencies` as the only deliberate exception to the no-third-party-UI-primitives policy of ADR-009.
- Reasoning
  - The distinction from Radix UI is categorical.
  - Radix UI imposes a full component API and owns rendering, ARIA semantics, keyboard navigation, and state management, so using it hands the whole component contract to a third party.
  - Floating UI is a positioning primitive. It computes `{ x, y }` coordinates and exposes hooks for interaction detection (`useHover`, `useClick`, `useDismiss`). It renders no DOM elements, imposes no component structure, and manages no accessible names or roles beyond what the consumer configures.
  - First-party floating positioning would be worse, with real edge cases around `ResizeObserver` and `IntersectionObserver` cross-browser behavior, scroll container detection across shadow DOM boundaries, overflow boundary calculation with nested scrolling contexts, and sub-pixel rounding errors.
  - These are positioning math problems and not component design problems, so owning them adds maintenance burden and shows no component architecture skill.
- Rejected: a first-party positioning engine, because the complexity is high, the edge cases are browser-specific, and the result would be strictly worse than Floating UI. It is a solved problem and not a learning opportunity.
- Deferred: CSS Anchor Positioning (`anchor()`), because browser support is insufficient (no Firefox, no Safari stable as of early 2026). Revisit when baseline support reaches 90%+.

### Tooltip and Popover (ADR-016)

- Both use a compound component pattern (Root + Trigger + Content).

  ```tsx
  <Tooltip>
    <TooltipTrigger>...</TooltipTrigger>
    <TooltipContent>...</TooltipContent>
  </Tooltip>
  ```

  - The Root (`Tooltip`, `Popover`) is a context provider that owns state and Floating UI configuration. It renders no DOM element.
  - Trigger and Content are separate components that consume context.
  - Rejected: a single-prop wrapper (`<Tooltip content="...">`), because the compound form allows arbitrary trigger elements through `asChild` (icon buttons, links, custom components), gives full control over content (Popover content can hold forms, lists, or interactive elements), and matches the pattern of `Select` (ADR-013) and the planned Tier 4 components (Dialog, DropdownMenu, Tabs).

- Tooltip is hover + focus with non-interactive content.
  - It opens on hover (configurable delay, default 600ms) and on focus (immediate).
  - It closes on mouseleave, blur, and Escape.
  - Content has `role="tooltip"` and `pointer-events-none`, and tooltips are never interactive.
  - The trigger uses `aria-describedby` pointing to the tooltip's `id`.
  - The `side` prop on the Root controls placement (`top`, `right`, `bottom`, `left`).
  - The delay applies only to hover-open. Focus-triggered tooltips must be immediate per WCAG 1.4.13 (Content on Hover or Focus), since the user has already acted explicitly.
- Popover is click with interactive content.
  - It opens on click and closes on Escape and outside click.
  - Content has `role="dialog"`, since Popover panels are interactive regions.
  - Focus moves into the panel on open, to the first focusable child or to the panel itself through `tabIndex={-1}`.
  - Focus returns to the trigger on close, handled natively by Floating UI's `useDismiss`.
  - The trigger uses `aria-expanded` and `aria-controls`.
  - There is no focus trap. That belongs to Dialog (Tier 4).
- Both render through `ReactDOM.createPortal(..., document.body)` to escape stacking contexts.
  - Content is conditionally rendered (`{open && <portal>}`) and not hidden with the `hidden` attribute. Unlike Select (ADR-013), no registry needs options in the DOM when closed.
  - Both Content components guard with `typeof document === 'undefined'` for SSR safety.
- Neither has `variant` or `intent`.
  - They are structural chrome with no semantic color meaning. Tooltip has one dark surface style and Popover one bordered surface style.
  - This follows Divider (ADR-008), Kbd (ADR-012), and Skeleton (ADR-014).

### Toast (ADR-017)

- Use a module-level singleton store, not Context/Provider.
  - The store is a plain TypeScript module (`toastStore.ts`) with no React dependency, and state lives in a module-level `let state: ToastItem[]`.
  - React subscribes with `useSyncExternalStore(store.subscribe, store.getSnapshot)`.
  - `toast()` then works from event handlers, async callbacks, and non-React code with no provider.
  - Rejected: a Context-based approach, because it needs a `<ToastProvider>` around the app for no benefit, as toast state is inherently global (one queue per page).
- Use `useSyncExternalStore`.
  - It is React's sanctioned API for external mutable state, and it handles concurrent mode tearing, server-side rendering (through `getServerSnapshot`), and re-rendering.
  - Rejected: `useState` + `useEffect`, because syncing external state that way is fragile and prone to tearing in React 18+ concurrent features.
- Queue at most 5 visible toasts.
  - More than 5 at once overwhelm the user.
  - Toasts beyond the limit are queued (`visible: false`) and promoted FIFO as visible toasts dismiss.
  - The queue is transparent, and `toast()` accepts calls whatever the current count.
  - Auto-dismiss timers start when a toast becomes visible, not when it is queued.
- Use a `dismissing` flag for the exit animation.
  - `toast.dismiss(id)` marks the toast `dismissing: true`, which triggers the `data-state="closed"` CSS animation.
  - The toast stays in the DOM for 300ms (the exit animation duration), then `remove(id)` filters it from state.
  - This decouples animation timing from React rendering.
- Use `duration: Infinity` for persistent toasts.
  - `Infinity` is a valid JavaScript number that passes an `if (duration === Infinity) return` check with no special-casing of string sentinels or nullable types. The timer never starts.
- `toastStore.__reset()` is dev/test only and not public API.
  - It clears all toasts synchronously.
  - It is exported from `toastStore.ts` and not re-exported from `src/index.ts`. The double-underscore prefix signals it is internal.
  - Storybook story isolation and test `beforeEach` cleanup need it.
- Add an `action` slot on `ToastItem`.
  - `ToastItem.action` is an optional `{ label: string; onClick: () => void }` that renders an inline action button such as "Undo". Message strings alone cannot do this.
  - The action button dismisses the toast after running the callback.
  - The slot is a single label and callback and not arbitrary React nodes, which would complicate the store's serializable-friendly shape.

### Banner (ADR-018)

- Use `role="region"` and not `role="alert"`.
  - Alert's `role="alert"` triggers an assertive live-region announcement, right for urgent, transient feedback such as form errors and action results.
  - Banner carries persistent contextual information that should not interrupt the user.
  - `role="region"` with a required `aria-label` makes a navigable landmark with no assertive announcement. This is the key semantic difference from Alert.
- Require `aria-label` at the type level.
  - A `role="region"` without an accessible name is an anonymous landmark, which is worse than none.
  - The interface uses `Omit<React.HTMLAttributes, 'aria-label'>` to drop the optional default and redeclares it as required.
  - The requirement becomes a compile-time error and not an audit finding.
- Use no portal and no fixed positioning.
  - Banner does not use `createPortal` and applies no `position: fixed` or `position: sticky`.
  - Consumers own placement, which avoids z-index conflicts, scroll behavior assumptions, and stacking context issues.
- Use intent-only CVA with no `variant` prop.
  - Banner has one visual weight, full-width with a border-left accent. A secondary, outline, or ghost treatment is not meaningful, and `variant` would create unused combinations.
  - Intent (default, success, danger, warning) covers all real use cases.
  - It is the first component with intent-only CVA and no compound variants.
- Add an `action` slot.
  - An optional `action?: React.ReactNode` renders between the message content and the dismiss button, for patterns such as "Learn more" links and "Accept"/"Decline" button pairs.
  - It takes arbitrary React nodes and not a structured `{ label, onClick }` shape like Toast's action, because Banner actions are often multi-element layouts.

### EmptyState (ADR-019)

- Provide `illustration` and `icon` as separate slots with a priority rule.
  - `illustration` is for large artwork (SVGs, images, custom components) and `icon` for simpler icons.
  - When both are given, `illustration` wins and `icon` is silently ignored. The implementation is `const visual = illustration ?? icon ?? null`.
  - Rejected: a single `visual` slot, because two slots make the API self-documenting. Consumers know which fidelity they provide, and the component can style each container appropriately.
- Make `heading` required.
  - An EmptyState without a heading is not a valid pattern, since the user needs to know why the area is empty.
  - The type-level requirement stops a bare icon with no explanation.
- Use `role="status"`.
  - EmptyState reports that content is absent, which is a state condition and not an error or alert.
  - `role="status"` is a polite live region that announces changes without interrupting, which fits content going from populated to empty (for example after filtering).
- Use no CVA, variant, or intent.
  - It is a neutral layout container with no "danger empty state" or "success empty state".
  - All visual treatment is structural (centering, spacing, max-width), and consumers who need custom styling use `className`.
  - This follows Divider (ADR-008) and Kbd (ADR-012).

### Timeline (ADR-020)

- Use a compound component, `Timeline` + `TimelineItem`.
  - `Timeline` renders `<ol>` (root) and `TimelineItem` renders `<li>` (entry). Screen readers announce "list with N items", and consumers control each item's content.
  - Rejected: a single component with an `items` array prop, because it loses arbitrary children per item.
- Use `<ol>` over `<ul>`.
  - Events are ordered by time, so an ordered list is semantically correct.
  - Rejected: `<ul>`, because it misrepresents the data structure to assistive technology.
- Render `timestamp` inside a `<time>` element.
  - It is the correct HTML element for temporal data and lets assistive technology and user agents recognize a date/time value.
- Put `intent` on `TimelineItem` only, not on `Timeline`.
  - Individual events have different semantic states (success, danger, warning) and the timeline as a whole does not.
  - Intent on the root would force every item to share one color, which contradicts mixed-status sequences, the primary use case.
- Use marker-only CVA (`timelineItemMarkerVariants`).
  - Only the circular marker dot gets intent styling.
  - The content area (title, description, timestamp) uses neutral text tokens whatever the intent, so color does not overwhelm the text.
- Build the connector line in CSS with `group`/`group-last:hidden`.
  - The vertical connector is a `<div>` with `w-px` and `bg-(--nuka-border-base)`.
  - The `<li>` has the `group` class and the connector has `group-last:hidden`, Tailwind's first-class utility for hiding an element when its group parent is the last child.
  - This hides the connector on the last item with no SVG, pseudo-elements, or arbitrary CSS selectors.

### Responsive prop pattern (ADR-021)

- Introduce a `Responsive<T>` type that accepts a scalar or a breakpoint object.

  ```ts
  type Breakpoint = "base" | "sm" | "md" | "lg" | "xl" | "2xl";
  type Responsive<T> = T | Partial<Record<Breakpoint, T>>;
  ```

- It uses Tailwind v4 default breakpoints.
- The `base` key is the mobile-first default with no breakpoint prefix.
- Both `direction="row"` and `direction={{ base: "column", md: "row" }}` are valid.
- Rejected: per-breakpoint prop suffixes (`directionSm`, `directionMd`, ...), because every layout prop would multiply by the number of breakpoints.
- Rejected: inline styles, because they bypass Tailwind's class-based system, lose theming coherence, and make responsive behavior impossible without JavaScript media query listeners.

### Lookup tables for responsive classes (ADR-022)

- Use static lookup tables mapping every (breakpoint, prop value) pair to a complete Tailwind class string.
- A `buildLookup` helper generates breakpoint-keyed records from a base map at module initialization.
- The `resolveResponsiveClasses` utility resolves `Responsive<T>` values against the tables and returns an array of class strings for `cn()` to spread.
- Rejected: CSS custom properties with inline styles, because they lose Tailwind integration and theming coherence. Gap would need `style={{ gap: 'var(--space-4)' }}` and not `gap-4`.
- Rejected: dynamic string construction (`` `${bp}:gap-${n}` ``), because Tailwind's scanner cannot detect those classes and they would be purged.

### useControllableState (ADR-023)

- Extract the pattern into `src/hooks/use-controllable-state.ts`.
- The hook accepts a controlled value, a default value, and an optional onChange callback.
- It returns the current value and a stable setter. The setter updates internal state when uncontrolled and always calls onChange.

### useFormFieldProps (ADR-024)

- Extract the block into `src/hooks/use-form-field-props.ts`.
- The hook accepts consumer prop values and an options object, calls `useFormField()` internally, and returns resolved ARIA attributes ready to spread.
- A `skipInvalid` option lets components like Switch opt out of aria-invalid without fighting the hook output.
- Input derives aria-invalid from `intent="danger"` as a tertiary fallback after the consumer prop and context hasError. That fallback is Input-specific and stays in Input.tsx, not in the hook.

### DismissButton and Portal (ADR-025)

- Extract `DismissButton` (`src/utils/dismiss-button.tsx`) and `Portal` (`src/utils/portal.tsx`) as internal utilities. Neither is exported from the public package entry point.
- DismissButton uses a single SVG (`viewBox="0 0 24 24"`) with wrapper sizing of `size-3` (sm) and `size-4` (md), following the sizing pattern of the Switch thumb and Checkbox/Radio indicators.
- Portal wraps `ReactDOM.createPortal` with a `typeof document === "undefined"` SSR guard, replacing the identical guard inlined in TooltipContent and PopoverContent.
- Rejected: using the Button component, because Button is a public component with variant/intent/size props that a dismiss button does not use, and the circular import concern remains valid.
- Rejected: two separate SVG shapes for sm/md, because one SVG scales through wrapper `size-*` classes, consistent with Switch, Checkbox, and Radio.

### Card (ADR-026)

- Give Card no `intent` prop. Variant alone covers all valid visual states, following Divider (ADR-008) and Banner (ADR-018).
- Use a compound pattern of Card + CardHeader + CardTitle + CardDescription + CardBody + CardFooter, each independently exported and composable.
- CardTitle delegates to Heading, CardDescription delegates to Text, and CardHeader and CardFooter use Stack, applying the component reuse rules of CLAUDE.md.
- The default root element is `div`. `asChild` is available for polymorphism, for example rendering Card as `<article>` or `<section>` when semantics require it.
- CardTitle accepts the full `HeadingElement` union (`h1` to `h6`) through its `as` prop and defaults to `h3`.
- CardHeader and CardFooter use Stack when `asChild` is false. When `asChild` is true they skip Stack and render through Slot directly.
- Add shadow tokens (`--shadow-sm`, `--shadow-md` primitives and `--nuka-shadow-card` semantic) for the `elevated` variant. Dark mode uses hardcoded higher-opacity values for visibility on dark surfaces.
- Rejected: an `intent` prop, because Card is structural chrome, and intent would create variants with no standard design meaning and unused compound variant definitions.
- Rejected: constraining `CardTitle` `as` to `h2` to `h4`, because under `exactOptionalPropertyTypes` a consumer passing a valid `HeadingElement` outside the subset would get a type error. The full union avoids that and keeps flexibility.
- Rejected: wrapping Slot inside Stack for `asChild`, because Stack adds flex layout classes that conflict with the consumer's child. The explicit conditional branch keeps behavior predictable.

### Collapsible and Accordion (ADR-027)

- Animate Collapsible with CSS grid rows (`0fr` to `1fr`) using Tailwind utilities.
  - The base is `grid grid-rows-[0fr]`, the open state is `data-[state=open]:grid-rows-[1fr]`, and the transition is `transition-[grid-template-rows]`.
  - There are no custom CSS classes in `src/styles/index.css`.
  - An inner div with `overflow-hidden` hides content during the `0fr` state.
  - `motion-reduce:transition-none` disables the transition for users who prefer reduced motion.
- Accordion uses two context layers, a root context for shared state and config and an item context for per-item open state. This avoids prop-drilling through AccordionItem.
- Accordion delegates content animation to Collapsible by wrapping CollapsibleTrigger and CollapsibleContent internally. It does not re-implement open/close logic.
- The AccordionTrigger chevron uses Icon wrapping an SVG, per the CLAUDE.md reuse rules.
- `useControllableState` is used at the Accordion root for both single and multiple modes. The type parameter is `string | undefined` for single and `string[]` for multiple.
- Keyboard navigation (ArrowUp/Down, Home/End) works on `button[data-accordion-trigger]` elements through `querySelectorAll` on the root ref. Focus wraps cyclically.

### Tabs (ADR-028)

- Inactive panels use the `hidden` attribute and not conditional rendering.
  - This preserves form state and scroll position and avoids remounting.
  - The attribute excludes panels from the accessibility tree.
- Triggers use roving tabindex.
  - Only the active/focused trigger has tabIndex=0 and all others have tabIndex=-1.
  - This matches the ARIA tabs keyboard model and stops Tab from cycling through every trigger.
- Support two activation modes.
  - Automatic, where selection follows focus, is the common case.
  - Manual, where Enter/Space is required to select, suits tabs with expensive renders.
- Offer three visual variants on TabsList, underline (default), pill, and boxed.
  - They are style-only and behavior is identical.
  - Variant lives on TabsList and not the Tabs root, because it is a presentation concern of the list container.
- Derive IDs from a single `useId` call at the root, suffixed per value, which avoids N `useId` calls for N tabs.

### Dialog and Sheet (ADR-029)

- Write a first-party `useFocusTrap` hook that uses the `tabbable` package to query focusable elements.
  - `tabbable` is already a transitive dependency through `@floating-ui/react`.
  - It is a DOM query utility and not a UI primitive, so using it does not violate ADR-009.
- Write a first-party `useScrollLock` with ref-counting for stacked modals and scrollbar-width compensation to prevent layout shift.
- Dialog and Sheet have separate React contexts and share the same utility hooks. Sharing context would couple two components that may diverge in API.
- `DialogTitle` is required, verified at runtime in development with `console.error`, because `aria-labelledby` without a matching element is an invalid ARIA reference.
- Implement Sheet as a parallel structure to Dialog and not as a Dialog prop variant, which keeps each API clean and avoids one component with too many props.
- Sheet slide animations use Tailwind transition utilities (`transition-transform`, `data-[state=open]:translate-x-0`) and not CSS keyframes. This keeps all sheet styling in the component file and avoids side-specific keyframes in index.css.
- Dialog uses CSS keyframes for its scale + fade animation, because Tailwind has no built-in scale animation utility that composes with the centered transform.

### Menu system (ADR-030)

- Share a `useMenuNavigation` hook.
  - It is the third navigation pattern after RadioGroup and Select.
  - It handles the ARIA menu keyboard spec: arrow keys, Home/End, type-ahead, Escape, and Tab-to-close (not Tab-to-trap).
- Disabled items stay focusable through arrow keys, per the ARIA menu spec. This differs from Select, which skips disabled options, and reflects the spec's distinction between menu items and listbox options.
- ContextMenu uses the Floating UI virtual element API for cursor-position placement, the correct pattern for positioning at arbitrary coordinates with no DOM anchor.
- The ContextMenu trigger has no aria-haspopup or aria-expanded. Context menus are not announced in advance, and adding these attributes would be incorrect per the ARIA spec.
- Menubar coordinates across menus through root context.
  - When a menu is open and the user arrows horizontally, the root closes the current menu and opens the adjacent one atomically.
  - This needs root-level knowledge of which menu is open.
- Keep shared CVA variants in `src/components/Menu/`.
  - All three menu components share `menuItemVariants`, `menuContentVariants`, and base components (`MenuItemBase`, etc.) from a shared internal directory.
  - Nothing in Menu/ is part of the public API.

### NavigationMenu, Breadcrumb, and Pagination (ADR-031)

- NavigationMenu sub-panels use `role="dialog"` and not `role="menu"`.
  - Panel content is arbitrary (links, cards, featured content) and follows standard browser Tab focus order.
  - This is the key distinction from Menubar, whose panels use `role="menu"` with arrow-key navigation.
  - Floating UI handles positioning with the same pattern as Popover.
- Breadcrumb root is `<nav aria-label="Breadcrumb">` with an `<ol>` list.
  - `BreadcrumbPage` renders `<span aria-current="page">` and not `<a>`, since the current page is not navigable.
  - Separators use `role="presentation"` with `aria-hidden="true"`.
- Pagination uses a compound API with links and not a data-driven `onPageChange` callback.
  - `PaginationPrevious` and `PaginationNext` use `Button` with `asChild` internally, composing existing button styles and not reimplementing them.
  - The compound API composes link elements that consumers provide.
- None of the three has `variant` or `intent`. They are structural chrome, and color comes from semantic tokens directly and not from CVA compound variants.

### Stepper and Sidebar (ADR-032)

- Stepper infers state.
  - Step state (completed/current/upcoming) is inferred from `currentStep` when not given.
  - An explicit per-item `state` overrides inference.
  - The common case (sequential flow) stays simple and the complex case (an error on a specific step) stays expressive.
- Stepper uses `aria-current="step"` on the current item and `nav`/`ol` semantics, per the ARIA pattern for step indicators. No native ARIA role exists for steppers, and `<nav aria-label="Progress">` provides a navigation landmark.
- Sidebar shares content between desktop and mobile through context.
  - `SidebarProvider` stores the expanded/mobile/mobileOpen state.
  - On desktop, `Sidebar` renders as `<aside>`. On mobile it renders its children inside a `Sheet` from `side="left"`.
  - Content is declared once in JSX and rendered in the right context.
- The `SidebarMenuButton` `tooltip` prop is required and not optional, because it provides the accessible name in the icon-only collapsed state.
  - A sidebar button with neither label nor tooltip would be inaccessible.
  - The tooltip renders through the existing `Tooltip`/`TooltipTrigger`/`TooltipContent` components only when the sidebar is collapsed on desktop.
- Use `useMediaQuery` for breakpoint detection.
  - It is a simple `window.matchMedia` wrapper, SSR-safe (returns `false` when `window` is undefined).
  - The mobile breakpoint is configurable through a `SidebarProvider` prop and defaults to `(max-width: 768px)`.
- Stepper root and Sidebar have no `variant` or `intent`.
  - Stepper indicator color comes from step state (completed/current/upcoming/error), and Sidebar is structural chrome.
  - Both follow the precedent of navigation components without CVA (ADR-031).

### Token improvements and contrast fixes (ADR-033)

- Convert feedback primitives from role-named to a numeric scale.
  - The old three role-named steps per category (`-subtle`, `-base`, `-emphasis`) gave no intermediate values for the dark-mode semantic layer, which forced all 16 dark-mode feedback tokens to hardcoded `oklch()` literals.
  - The numeric scale (100 to 600, six steps per category) gives each step an exact value needed by the light or dark semantic layer, which removed all hardcoded dark-mode feedback values.
  - Steps run lightest (100) to darkest (600), matching the accent scale convention.
- Add intermediate primitive steps (success-250, danger-250) for dark-mode base surfaces.
  - Both themes referenced success-300 and danger-300 for `-base`.
  - In light mode, white text needs a darker surface. In dark mode, near-black text needs a lighter one. No single value passes 4.5:1 with both.
  - The intermediate steps decouple the dark-mode base surface from the light-mode base, using the two-layer architecture as designed.
  - The 250 steps are referenced only by dark-mode semantic tokens, and light-mode base tokens still reference the 300 steps.
  - Success-250 at oklch(58% 0.16 145) gives 5.04:1 with neutral-950. Danger-250 at oklch(60% 0.20 15) gives 4.59:1.
- Set `--nuka-warning-fg` to dark text (neutral-900) and do not darken the warning base color.
  - Warning amber (hue 85) cannot reach 4.5:1 with white text at the lightness that keeps a recognizable amber identity. Darkening it enough to pass produces brown.
  - It follows the `--nuka-accent-fg` pattern of a separate foreground token for content on filled warning surfaces.
  - The value is `var(--color-neutral-900)` in both themes, because warning-base is the same amber in both and dark text gives 7.11:1.
  - A lighter dark-mode value would be inconsistent with the token's purpose and unnecessary.
- Radio's inner dot uses `bg-current`, driven by the parent text color.
  - The indicator span sets `text-(--nuka-text-inverse)` as a base, and the warning selection indicator variant overrides it with `peer-checked:text-(--nuka-warning-fg)`. The dot inherits the resolved color.
  - This is the same mechanism Checkbox uses for its SVG checkmark (`stroke="currentColor"`).
  - Rejected: intent-specific dot color classes, because they need a new CVA variant axis on Radio or conditional className logic.
- Keep `--nuka-accent-fg` separate from `--nuka-text-inverse`.
  - Both default to `var(--color-neutral-0)` but have different roles.
  - `--nuka-text-inverse` means text on an inverse surface and couples to the surface system.
  - `--nuka-accent-fg` means foreground on an accent-colored surface, and it can be overridden independently when a consumer sets a lighter accent color.
- `--nuka-bg-overlay` has no primitive.
  - It is an alpha-composite value (`oklch(0% 0 0 / 0.5)`) that does not fit the discrete-step primitive scale.
  - The 0.5 opacity is an intentional default for both themes and is documented as consumer-overridable for dark mode contexts that need more visual weight.
- Resolve the shadow primitive bypass in dark mode.
  - Dark-mode `--nuka-shadow-card` was a hardcoded inline value.
  - Dark shadow primitives (`--shadow-sm-dark`, `--shadow-md-dark`, `--shadow-lg-dark`) were added to `:root`, and all dark semantic shadow tokens reference them through `var()`.
- Establish elevation shadow and disabled token categories.
  - `--nuka-shadow-overlay` (medium elevation) and `--nuka-shadow-modal` (high elevation) join `--nuka-shadow-card` (low elevation).
  - `--nuka-accent-bg-disabled` and `--nuka-border-disabled` extend disabled-state coverage beyond `--nuka-text-disabled` and `--nuka-input-bg-disabled`.

### Dark surface sub-scale and intent foreground tokens (ADR-034)

- Add a `--color-neutral-dark-*` primitive sub-scale on `:root`.
  - Six named primitives (dark-base, dark-subtle, dark-muted, dark-border, dark-input, dark-input-readonly) hold the dark surface values, and the dark semantic layer references them through `var()`.
  - Light and dark surface hierarchies have different lightness targets with no shared steps in the neutral scale, so a separate sub-scale avoids naming ambiguity and lets both be overridden independently.
  - Consumers retheme dark surfaces by overriding six primitives on `:root`.
- Add `--nuka-danger-fg` and `--nuka-success-fg` tokens, following the `--nuka-accent-fg` pattern of dedicated foregrounds for filled colored surfaces.
  - In light mode both use `neutral-0` (white), giving 4.65:1 on danger-300 and 5.51:1 on success-300.
  - In dark mode both use `neutral-950` (near-black), giving 5.04:1 on danger-250 and 4.65:1 on success-250.
  - White text in dark mode fails on both surfaces (3.95:1 and 4.28:1), because danger-250 and success-250 are intentionally lighter than their light-mode counterparts.
- Update all filled surface compound variants to use intent-specific fg tokens.
  - `text-(--nuka-text-inverse)` is replaced with `text-(--nuka-accent-fg)`, `text-(--nuka-danger-fg)`, `text-(--nuka-success-fg)`, or `text-(--nuka-warning-fg)` as appropriate.
  - This covers `intentCompoundVariants` in variants.ts, Button compoundVariants, Badge solid compoundVariants, and Stepper indicator states.
  - Only the primary/default cell changes visibly in dark mode, where white text replaces near-black on accent-500.
- Hardcode `--nuka-accent-bg-subtle` in dark mode to `oklch(35% 0.02 257)`.
  - This puts the subtle accent surface 5 L points above bg-base (30% L), matching the light-theme gap between accent-100 (96.8% L) and bg-base (100% L).
  - No existing primitive matches the value, and hardcoding is consistent with other dark-only values (text-muted, text-subtle tints).
- Rejected: extending the neutral scale with dark-range stops, because the scale is anchored to lightness values (higher number, lower L), and dark surface values at 26-46% L would interleave awkwardly with the 700-950 stops and create naming ambiguity.
- Rejected: keeping hardcoded values in the semantic layer, because it prevents consumer theming of dark surfaces without editing the semantic layer.
- Rejected: white text for all filled surfaces in dark mode, because it fails WCAG AA on danger-250 (3.95:1) and success-250 (4.28:1). Darkening those surfaces to pass with white would collapse them into the 300-step values and defeat the two-step light/dark architecture.

### cloneElement vs Slot for asChild components with internal content (ADR-035)

- Components with internal content that use `asChild` bypass `Slot` and use `React.cloneElement` directly.
- The consumer's child is cloned with merged props (aria-label, ref, event handlers), and the component's internal content (Icon, label) is injected as the clone's children.

  ```tsx
  if (asChild && React.isValidElement(children)) {
    const child = children;
    const label = child.props.children ?? "Previous";
    return (
      <Button asChild variant="ghost" size="sm">
        {React.cloneElement(
          child,
          { ref, "aria-label": "...", ...props },
          <Icon />,
          label,
        )}
      </Button>
    );
  }
  ```

- When `asChild=false`, the component uses its standard element (`"a"` or `"span"`) with internal content rendered normally.
- Reasoning
  - Slot cannot handle multiple children by design. Passing several is a misuse of the abstraction and not an edge case to work around.
  - `cloneElement` keeps the consumer's element type. A passed `<button>` renders as a `<button>`, wrapper props (aria-label, ref) are merged, and the consumer's own props (disabled, onClick) are kept. This matches the contract of `asChild`.
  - Injecting internal content is intentional. PaginationPrevious/PaginationNext provide structural chrome (navigation icons, default labels) that should appear whatever the rendered element. The consumer can override the label through their element's children, and the Icon is always present.

## Consequences

### Variant and intent API (ADR-001)

- Each component using the pattern needs 25 explicit compound variant definitions.
- The consumer API is cleaner, with `<Button variant="ghost" intent="danger">` in place of `<Button variant="ghost-danger">`.
- It scales to new intents or variants without breaking existing combinations.
- Adding a new intent requires N compoundVariants, N being the number of variants.

### Token architecture, primitives and semantic layer (ADR-002)

- Theming is done by overriding `--nuka-*` tokens on `[data-theme]`.
- Primitives are stable, so adding a color to the scale does not affect existing components.
- Component-level tokens are added only when semantic tokens are insufficient.

### `data-theme` attribute for theming (ADR-003)

- Multiple themes can coexist on one page through nested `data-theme` attributes.
- There is no class pollution, so themes do not interfere with utility class systems.
- The theme is explicit and readable in the DOM.

### No component-level tokens by default (ADR-004)

- There is less token surface area to maintain and document.
- Consumers who need per-component overrides use the `className` prop or CSS targeting.
- Component-level tokens added later are additive and non-breaking.

### Flat variants deferred in favor of variant and intent (ADR-005)

- If `intent` ever needs to affect layout or shape and not just color, the prop contract stays stable and `intent` values can be extended additively.

### Badge variant naming, element choice, and focus ring (ADR-006)

- Badge variant names are decoupled from Button, and each component uses names suited to its role.
- Future non-interactive display components (Tag, Alert) can follow Badge's naming pattern.
- `asChild` remains the escape hatch for interactive use without polluting Badge's base styles.

### Text polymorphism with an `as` allow-list (ADR-007)

- `Text` has no Radix dependency and is a pure HTML + CVA component.
- The `TextElement` allow-list must be extended when new valid elements are identified, which is additive and non-breaking.
- Consumers who need Text styles on a custom component use `className` directly with `textVariants()`.
- A future `TextLink` component would be separate and not an `asChild` extension of Text.
- Consumers who need a specific ref type must cast, since the ref type is `HTMLElement`.

### Divider (ADR-008)

- Divider is the first component to omit variant/intent on purpose, which establishes the pattern as opt-in per component and not mandatory.
- Conditional element rendering adds internal complexity but gives correct accessibility semantics for each configuration.
- Consumers who need a styled divider beyond the size variants use `className` directly.

### First-party Slot and composeRefs instead of Radix UI (ADR-009)

- No external UI primitive dependencies remain, and all composition behavior is owned, tested, and visible in the repository.
- Future components that need `asChild` import from `@nuka/utils/slot`, with no external dependency decision.
- `composeRefs` is available to any component that composes a forwarded ref with an internal ref.
- The implementation must be maintained internally, and edge cases in Slot behavior are the project's responsibility.

### Avatar image loading (ADR-010)

- There is no flash of broken image, since the fallback stays visible until the image has fully loaded.
- Load state is fully owned and visible, with no hidden browser behavior.
- The `<img>` remounts on every `src` change, which is acceptable for an avatar since `src` changes are infrequent.
- The three-tier fallback resolution (image to initials to icon) is explicit and testable.

### Icon accessibility contract (ADR-011)

- Icons are accessible by default with no consumer effort in the common decorative case.
- `cloneElement` needs icon library components to forward arbitrary props to their root SVG. Lucide, Heroicons, and Phosphor all do.
- `children: React.ReactElement` blocks strings, numbers, and fragments on purpose.
- The `color="inherit"` default makes Icon transparent to parent color context, as wanted for inline icons.

### Kbd (ADR-012)

- Kbd is the second component after Divider to omit variant/intent on purpose, which reinforces the pattern as opt-in per component.
- With no `asChild` there is no Slot import and no Radix-adjacent complexity.
- The composition model follows the HTML spec and is documented in the "Pattern: Keyboard Shortcut" story.
- `<kbd>` has no implicit ARIA role, so no `role` attribute is added, which is correct per the spec.

### Select (ADR-013)

- The composable API needs five imports for full use but matches industry convention and is self-documenting.
- With the `hidden` attribute, option elements exist in the DOM when closed but are excluded from the accessibility tree.
- The registry adds a render cycle on mount but keeps labels available to the trigger.
- No third-party UI primitive dependencies remain, and all keyboard navigation, type-ahead, and ARIA semantics are owned.
- Implementation note (2026-04-16). The option registry of decision 3 moved to `src/hooks/use-option-registry.ts` for reuse by Combobox. The approach (Map in a ref, version counter for context re-render) is unchanged, and the extraction is a refactor for code sharing and not a design change.

### Alert, Progress, and Skeleton (ADR-014)

- Alert's controlled-only pattern is simpler to implement and test, and consumers who need uncontrolled dismiss wrap it in their own state.
- The two-CVA-instance approach for Progress sets a pattern for future multi-element components (Slider already uses it).
- Skeleton's lack of variant/intent reinforces that the pattern is opt-in per component, joining Divider (ADR-008) and Kbd (ADR-012).
- Reduced-motion handling through a CSS `@media` query is consistent across Progress and Skeleton, with no per-component JavaScript.

### `@floating-ui/react` (ADR-015)

- `@floating-ui/react` is the sole external UI-adjacent dependency, and the exception is narrow and deliberate.
- Future floating components (DropdownMenu, Dialog popover mode, DatePicker) reuse it with no further dependency decision.
- The library is used as a primitive, and all ARIA semantics, focus management, and component structure stay first-party.
- If `@floating-ui/react` is ever abandoned, the migration surface is limited to positioning logic and no component APIs need rewriting.

### Tooltip and Popover (ADR-016)

- The compound pattern adds import count (3 per component) but is self-documenting and matches industry convention (Radix, shadcn/ui, Ark UI).
- Tooltip and Popover set the Floating UI integration pattern for all future floating components.
- The separation of Tooltip (non-interactive, `role="tooltip"`) from Popover (interactive, `role="dialog"`) prevents misuse, so consumers cannot put interactive content in a tooltip by accident.
- `side` on the Tooltip Root and not Content keeps placement configuration at the `useFloating` call site.

### Toast (ADR-017)

- No `<ToastProvider>` is needed. Consumers render `<Toaster />` once and call `toast()` anywhere.
- The singleton allows one toast queue per JavaScript context, and multiple `<Toaster />` instances render duplicate toasts, which is documented and not prevented.
- `__reset()` must be called in test and story setup to stop state leaking between tests.
- The `action` slot is additive and does not affect consumers who skip it.
- CSS keyframes for enter/exit animation live in `src/styles/animations.css`, following the Spinner pattern. A `@media (prefers-reduced-motion: reduce)` override disables all `data-state` animations globally.

### Banner (ADR-018)

- Banner and Alert stay distinct, with Banner for persistent context (`role="region"`) and Alert for urgent feedback (`role="alert"`).
- The required `aria-label` enforces accessibility at build time, so no consumer can ship an anonymous region by accident.
- With no positioning opinions, Banner works in any layout context without fighting consumer CSS.
- Intent-only CVA is simpler than the standard variant x intent pattern and needs no compound variants.

### EmptyState (ADR-019)

- The `illustration ?? icon ?? null` priority rule is simple and predictable, with no surprise when both slots are filled.
- Required `heading` prevents incomplete empty states at compile time.
- With no CVA there is no `EmptyStateVariantProps` export, so the API surface is smaller than most nuka-ui components.
- `role="status"` informs screen reader users when content disappears.

### Timeline (ADR-020)

- `Timeline` + `TimelineItem` is the third compound component in nuka-ui, after Select and Tooltip/Popover, which establishes the pattern as standard for multi-element components.
- `<ol>`/`<li>` semantics give screen reader users accurate list structure.
- Intent on individual items enables mixed-status timelines, the primary use case.
- The `group`/`group-last:hidden` connector uses only first-class Tailwind utilities and needs no custom CSS.

### Responsive prop pattern (ADR-021)

- Scalar and object forms are both valid, so simple cases stay simple and complex cases are possible.
- The `resolveResponsiveClasses` utility handles resolution for all layout components.
- All emitted classes must be statically present in source for Tailwind scanning (see ADR-022).
- Adding new breakpoints is additive and non-breaking.

### Lookup tables for responsive classes (ADR-022)

- Every valid class is enumerable and present as a complete string literal in source.
- The tables are verbose but explicit and safe, with no runtime string construction.
- The utility is independently testable with pure function tests.
- Adding a prop value or breakpoint means adding entries to the lookup table, and the type system enforces completeness.

### useControllableState (ADR-023)

- Six components are simplified, each losing about 5 lines of boilerplate.
- All future stateful components (Collapsible, Accordion, Tabs, Dialog, DropdownMenu) use the hook from day one.
- The hook is tested in isolation, so component tests no longer need to cover the controlled/uncontrolled switching logic exhaustively.
- It is an internal utility and is not exported from the public package entry point.

### useFormFieldProps (ADR-024)

- Six components are simplified.
- Future form controls (DatePicker input, Combobox) get correct FormField integration by calling the hook, with no manual assembly.
- The aria-describedby merge logic (consumer value + context ids, filter, join) exists in one place, so a future change to FormField's id scheme propagates automatically.
- It is an internal utility and is not exported from the public package entry point.

### DismissButton and Portal (ADR-025)

- Alert's missing focus ring is fixed as a side effect of the extraction.
- Toast's unicode dismiss character is replaced with the SVG used by Alert/Banner/Tag.
- All four dismissible components now have identical dismiss button behavior.
- Tooltip and Popover no longer contain inline portal + SSR guard code.
- Dialog, Sheet, and DropdownMenu (navigation batch) use Portal and DismissButton from day one.

### Card (ADR-026)

- Consumers who need custom card colors use className, so there is no variant explosion.
- CardTitle heading level is consumer-controlled through `as`, which supports a correct document outline in any context.
- Sub-components are independently importable when only part of the Card structure is needed.
- The shadow tokens set the pattern for future components that need elevation (Dialog, Sheet, DropdownMenu).

### Collapsible and Accordion (ADR-027)

- The grid-rows approach is widely supported and animates smoothly without measuring DOM heights. All styling is pure Tailwind with no custom CSS classes.
- Two context layers add file count but make AccordionItem a clean composition boundary.
- Accordion tests can rely on Collapsible's animation tests and only need to cover state coordination and keyboard navigation.
- The `data-accordion-trigger` attribute lets keyboard navigation target only accordion triggers and not nested button elements.

### Tabs (ADR-028)

- The `hidden` attribute approach means N panel DOM nodes always exist. That is acceptable for standard tab counts, and consumers with 50+ tabs should reconsider the UI pattern.
- Roving tabindex needs coordinated tabIndex state across all triggers, managed through the Tabs root context.

### Dialog and Sheet (ADR-029)

- The focus trap handles the portaled-children edge case through a `focusout`/`relatedTarget` check, which covers the most common case (a Popover inside a Dialog).
- With scroll lock ref-counting, the first Dialog to open is the last to release the lock.
- The `DialogTitle` runtime check adds a `useEffect` per Dialog instance, an acceptable cost.
- `tabbable` is a transitive dependency. If `@floating-ui/react` drops it, it can be added as a direct dependency with no code changes.

### Menu system (ADR-030)

- `useMenuNavigation` replaces the `navigateItems` placeholder in docs/COMPONENTS.md.
- ContextMenu and DropdownMenu share the same CVA variants for menu items through the shared Menu/ directory.
- Menubar is the most complex component in this batch because of cross-menu coordination, and it was built last within the tier.

### NavigationMenu, Breadcrumb, and Pagination (ADR-031)

- NavigationMenu content panels allow standard Tab navigation, so consumers can put any content inside without fighting a menu keyboard model.
- Breadcrumb and Pagination are purely structural, and consumers who need router integration use `asChild` on `BreadcrumbLink`, `PaginationLink`, `PaginationPrevious`, and `PaginationNext`.
- Pagination reuses `Button` and creates no parallel button system, so future Button style changes propagate to pagination controls.

### Stepper and Sidebar (ADR-032)

- With state inference, consumers set only `currentStep` for the common case, and the per-item `state` prop covers edge cases such as error states.
- `onStepClick` fires only for completed, non-disabled steps, which prevents navigation to future steps.
- Sidebar reuses Sheet (with focus trap and scroll lock) and Tooltip (with Floating UI positioning) and builds no custom drawer or tooltip behavior.
- `useMediaQuery` is an internal utility, is not exported from the public package entry point, and is independently testable.

### Token improvements and contrast fixes (ADR-033)

- Dark-mode feedback tokens are all `var()` references, and the "hardcoded for dark mode, primitives are light-first" comment was removed as no longer accurate.
- Consumer overrides now possible that were not before include accent foreground independent of inverse text, modal/overlay shadow elevation independent of card shadow, backdrop overlay opacity, and disabled accent and border colors.
- Warning primary buttons and selection indicators render dark text on amber in both themes, which is visually distinct from other intents by design.
- The `bg-current` pattern in Radio makes the dot color depend on the indicator span's text color, so changes to indicator text color classes propagate to the dot.
- Info-300 was darkened from 55% to 53%. Info is not an exposed intent in the component API, so no component is directly affected, and the change is for architectural correctness.
- Six pre-existing contrast failures are resolved and no previously passing pair was broken.

### Dark surface sub-scale and intent foreground tokens (ADR-034)

- Dark surface tokens are all `var()` references. No hardcoded oklch() surface values remain in the semantic layer except overlay (alpha composite, documented), text tints (intentional, documented), and accent-bg-subtle (dark-only, documented).
- Consumers can retheme dark surfaces by overriding six `:root` primitives, documented in CUSTOMIZATION.md.
- Danger and success foreground tokens use dark text in dark mode, matching warning's existing pattern, since white text on these surfaces would fail WCAG AA.
- The only visible change is primary/default in dark mode, with white text on accent-500 (7.77:1) replacing near-black text (2.56:1).
- Alert, Banner, and SelectItem accent-bg-subtle surfaces lift from 20.8% L to 35% L in dark mode, which resolves the visual well effect.

### cloneElement vs Slot for asChild components with internal content (ADR-035)

- Two `asChild` patterns now exist, Slot for components without internal content and cloneElement for components with it. The choice depends on whether the component renders its own children inside `Comp`.
- `composeRefs` must be imported from `@nuka/utils/slot` when using cloneElement, to merge the forwarded ref with any ref on the consumer's child.
- Future components with internal content + `asChild` should follow PaginationPrevious as the reference implementation, not Button or PaginationLink.
- The first instances are `PaginationPrevious` and `PaginationNext` in `src/components/Pagination/Pagination.tsx`.
