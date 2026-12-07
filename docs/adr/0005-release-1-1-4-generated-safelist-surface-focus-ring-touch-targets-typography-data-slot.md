# 5. Release 1.1.4: generated safelist, surface focus ring, touch targets, typography, data-slot

Date: 2026-04-21

## Status

Accepted

## Context

This record replaces ADR-049 to ADR-054 of the former `docs/DECISIONS.md`, and its sources are theirs.

### Generated Tailwind safelist (ADR-049)

- `src/utils/responsive.ts` exposes layout-primitive lookups (`gapClasses`, `directionClasses`, `textSizeClasses`, etc.). Components consume them through the `Responsive<T>` prop pattern (ADR-021, ADR-022).
- Each lookup comes from a `buildLookup<T>()` call. It takes a base map like `{ none: "gap-0", xs: "gap-1", ... }` and builds a breakpoint-keyed `{ base, sm, md, lg, xl, "2xl" }` record at module init time, prefixing each base token with the matching Tailwind breakpoint (`"sm:"`, `"md:"`, etc.).
- Tailwind v4's scanner includes a class in the compiled CSS only if it appears as a complete string literal in the source. `buildLookup` builds its outputs by string concatenation, so `"sm:gap-4"` is never visible to the scanner even though the lookup returns it.

Measurement of the 1.1.3 `dist/styles.css` against every class the lookups can emit:

- `aspectRatioClasses` had 100 percent coverage (36 of 36), because a hand-authored `_aspectRatioSafelist` array sat at the bottom of `responsive.ts` for this purpose.
- Every other lookup had 17 to 31 percent coverage. The variants that appeared did so only because some Storybook story or component source happened to contain the literal string. No mechanism covered every variant.
- In aggregate, 228 of 324 originally expected classes were missing.

Consumer impact:

- `<Stack gap={{ base: "sm", md: "lg" }}>` returns the strings `gap-2` and `md:gap-6`.
- If the consumer's own sources do not contain the literal `md:gap-6`, no CSS rule exists and the component renders with no gap at `md` and up.
- Every layout primitive accepting a `Responsive<T>` prop was affected.

### Surface-aware focus ring (ADR-050)

- `--nuka-border-focus` is a single value per theme, accent-500 in light mode and accent-400 in dark mode. Components that render a focus ring reference this token directly.
- A dark block inside a light page (a `<Section background="emphasis">`, a hero panel, a CTA strip) fails WCAG 2.2 AA with the light-theme focus ring. The ratio is about 2.3:1, below the 3:1 minimum for UI components. The symmetric failure exists in dark theme on inverse (white) blocks at about 2.6:1.
- The zanakadric port worked around this with 8+ sites using `[--nuka-border-focus:...]` inline on buttons inside dark sections. That pattern is a workaround, not a solution.
- A per-component `focusIntent` prop would spread the fix to every interactive component (Button, Input, Select, Checkbox, Radio, Switch, Tabs trigger, Menu item, NavigationMenu trigger, every dismiss button). Each would grow an identical prop, documentation, and tests for one concern. That is the wrong shape for a uniform cross-cutting token.

### 24x24 CSS px touch target invariant (ADR-051)

- WCAG 2.2 Level AA Success Criterion 2.5.8 (Target Size Minimum) requires each pointer target to be at least 24x24 CSS pixels.
- A cluster-5 audit of the interactive primitives found one failure. Switch at the `md` size rendered a 20x36 track, below the 24 px height minimum.
- The failure was easy to miss for three reasons.
  - jsdom does not compute CSS layout, so component unit tests cannot measure the rendered box.
  - The Storybook a11y addon does not enforce 2.5.8 by default.
  - A gap on one size variant of one component is invisible in the variant matrix.
- Raising Switch `md` to 24 collapsed the `sm`/`md`/`lg` size ramp, which was built around different heights (24/20/24). The rebalance grows md and lg in all three axes (track height, track width, thumb size) to restore a clear visual progression.

### Typography contract and nine-value weight scale (ADR-052)

Four typography inconsistencies had accumulated across the library.

1. `Text.as` accepted 8 elements. Semantic HTML has roughly three times as many phrasing and flow elements that legitimately want typographic control.
2. Font-weight scales were partial.
   - Text and Heading accepted 4 weight values (regular / medium / semibold / bold).
   - Eyebrow, Label, CardTitle, CardDescription, and EmptyState internals exposed nothing and hardcoded their own defaults.
   - Button, Badge, Tag, Chip, Avatar, and 13 other chrome components hardcoded `font-medium` as a Tailwind literal, bypassing the `--font-weight-*` token contract.
3. Color vocabularies differed. Text accepted 9 color values and Eyebrow accepted 3, for the same semantic axis.
4. No document stated which component exposes which axis. The rule "new typography components should match existing ones" was implicit, relied on review, and had already drifted.

The four-value weight scale was the most visible gap.

- Per MDN, CSS `font-weight` has nine common named steps (100 to 900) matching the OpenType `usWeightClass` specification.
- Port feedback cited 48-72 px italic display numbers and 128 px hero treatments that need weights 800 or 900.
- Weight 950 is sometimes cited (Google Fonts) but is not in the CSS specification. MDN documents the nine-step ramp as canonical.

### Callout primitive (ADR-053)

Three port cases need one primitive.

1. Pulled quotations from testimonials or case studies. A block of emphasized text attributed to a source, semantically a `<blockquote>` with a `<cite>` child, visually raised or bordered.
2. Inline editorial asides. Short "note", "warning", or "tip" blocks that interrupt main-body prose. Treatment varies by intent, with no urgency (not a live region).
3. Marketing emphasis blocks. A sentence or paragraph pulled from surrounding copy to draw the eye, often with an accent border and larger type.

- Alert nearly covers cases 2 and 3 but fails case 1 (no citation, no blockquote semantics). It also carries `role="alert"`, which announces the content in the live region. Editorial content should not interrupt screen reader flow.
- No existing component provides a blockquote primitive.
- The Cluster 1 TextElement union (ADR-052) added `blockquote` and `cite` specifically to enable this component.

### `data-slot` attribute contract (ADR-054)

Consumers who want to target internal parts of compound components have three brittle paths.

1. `className` on an exported sub-component. It fails for parts that are not exported on their own, such as Dialog's overlay, Select's listbox when closed, Accordion's connector line, Timeline's marker, and every inline element inside a composite.
2. Descendant selectors over DOM structure, such as `[&>div:nth-child(2)]`. They work until the internal DOM changes.
3. CVA class names. CVA output is not part of the public API and changes per release.

- The zanakadric downstream port accumulated eight sites using one of these approaches across Dialog, Select, Sheet, and Tabs. A refactor of any internal DOM structure breaks consumers silently.
- The ecosystem convention (Radix `data-radix-*`, shadcn/ui `data-slot` since late-2024) is a stable data-attribute contract.

Deferred item F8 (Timeline and Stepper component tokens)

- The zanakadric port backlog F8 proposed component-level tokens for Timeline marker size, Timeline connector thickness, Stepper indicator size, and Stepper connector thickness.
- ADR-004 states "Components reference semantic tokens directly. Component-level tokens are added only when a component has styling needs that cannot be expressed through existing semantic tokens."
- Timeline markers use `w-8 h-8 rounded-full` + `border-2` with semantic tokens for color (`--nuka-accent-bg`, `--nuka-border-base`). The dimensions match the `Icon size="sm"` (32px) the marker contains. Stepper's indicator uses the same size for the same reason.

## Decision

### Generated Tailwind safelist (ADR-049)

Split the base maps into a shared module and generate a safelist file from them on every build.

- `src/utils/responsive-maps.ts` is the single source of truth. It exports every base map, the `BREAKPOINT_PREFIXES` object, all type aliases (`GapScale`, `Direction`, ...), and an `ALL_BASE_MAPS` array that enumerates every base map by name.
- `src/utils/responsive.ts` imports the base maps and passes each to `buildLookup<T>()`. Runtime behavior is unchanged, and public exports keep the same name, type, and value.
- `tools/generate-safelist.mjs` loads `responsive-maps.ts` through `esbuild.transformSync` plus a data-URL dynamic import. This adds no dependency, since esbuild is already a transitive Vite dependency.
  - It computes the full cross-product of breakpoint prefixes and whitespace-split base tokens, and writes `src/utils/_tailwind-safelist.ts`.
  - It sorts, deduplicates, and formats the output with prettier, so output is byte-for-byte deterministic across runs.
- `_tailwind-safelist.ts` exports a single `_safelist` array of string literals, which Tailwind's scanner sees. Nothing in `src/` imports it at runtime. The generator checks this with an import-shaped regex across `src/` and fails if any runtime file pulls it in.
- A package `prebuild` lifecycle script wires the generator into every build path (`pnpm run build`, `pnpm run prepare`, `pnpm run test:dist`, `pnpm run release`).
- A `check:safelist` script runs the generator in dry-run mode and fails if the on-disk file is out of date. It is chained first in `test:all` because it is the cheapest signal, with the clearest message when a developer forgot to regenerate.
- `tests/dist/responsive-safelist.test.ts` reads the actual `dist/styles.css`, recomputes the expected set from `ALL_BASE_MAPS`, and asserts every expected class appears as a correctly escaped rule in the bundle. It runs as part of `test:dist`, which runs against the built output.

Invariant enforced by the verification test:

- For every base map entry in `ALL_BASE_MAPS`, every prefix in `BREAKPOINT_PREFIXES`, and every whitespace-split token in every value of that map, the prefixed token appears as a CSS rule in `dist/styles.css` using Tailwind v4's escape form (`.\32 xl\:aspect-\[4\/3\]` and similar).
- The test also asserts that the generated `_safelist` contains exactly the expected set, so generator drift is caught independently of CSS coverage.

Rejected alternatives:

- Rejected: extending the hand-authored safelist to all lookups, because the array would be roughly 500 lines and every base-map edit would need a manual, error-prone sync. The 228 missing classes in 1.1.3 are the failure mode the hand-authored approach produces at scale.
- Rejected: a Tailwind config-level safelist, because it is not available. Tailwind v4 has no configuration-level safelist like v3's `safelist` option, and literal-in-source is the only supported mechanism.
- Rejected: parsing `responsive.ts` for object literals in the generator, because it couples generator correctness to code-shape details that the runtime refactor is free to change. The task brief allowed it as a fallback. Extracting the base maps into a dedicated module removes that coupling for a single-file cost.
- Rejected: a Vite plugin instead of a package script, because the scanner-visibility guarantee is not bundler-specific. A package lifecycle generator runs under every tool that invokes `pnpm run build`, and a Vite plugin would only run under Vite.

### Surface-aware focus ring (ADR-050)

Redefine `--nuka-border-focus` inside any subtree that carries the attribute `data-surface="inverse"`. The redefinition lives in `src/styles/tokens.css` as attribute selectors scoped to each theme.

```css
[data-theme="light"] [data-surface="inverse"],
:root [data-surface="inverse"] {
  --nuka-border-focus: var(--color-accent-400);
}

[data-theme="dark"] [data-surface="inverse"] {
  --nuka-border-focus: var(--color-accent-500);
}
```

- `<Section background="emphasis">` emits `data-surface="inverse"` automatically in its render. The common case needs no consumer action.
- Consumers who build custom dark surfaces set the attribute themselves.

Contrast ratios:

- Light inverse is accent-400 on neutral-900, about 6.9:1 (passes AA 3:1 for UI components).
- Dark inverse is accent-500 on neutral-0, about 7.8:1 (passes AA 3:1 for UI components).

Rejected alternatives:

- Rejected: a per-component `focusIntent` prop, because it scales poorly (one prop per interactive component, identical semantics in each), invites inconsistency (some components forget it), and puts the burden on consumers to set it per instance.
- Rejected: a per-instance className override (`[--nuka-border-focus:...]`), because it forces every consumer to rediscover the fix, does not compose with nested dark surfaces, and is the pattern that produced the 8-site workaround in zanakadric.
- Rejected: automatic detection via `color-mix()` or JS luminance inspection, because no reliable CSS-only path exists to inspect computed background luminance inside a selector. JS detection via `getComputedStyle` is fragile (it does not re-run on prop changes and adds a hydration step), framework-coupled, and costs runtime on every focusable element.
- Rejected: a `focusRingVariant` CVA variant per component, because of the same scaling reasons as the prop option, plus compound-variant combinations that do not match real design decisions.

### 24x24 CSS px touch target invariant (ADR-051)

Defense in depth, with three independent enforcement mechanisms.

1. **CSS contract.** Each component's size variants declare classes that produce ≥24 px on the interactive element. Documented in `docs/ACCESSIBILITY.md`.
2. **Regression test.** `tests/a11y/touch-targets.test.tsx` renders every interactive primitive at every size and asserts height ≥24 through a className to pixel lookup. jsdom cannot lay out CSS, so className parsing is the substitute.
3. **Lint rule.** `nuka/no-sub-touch-target-sizes` flags Tailwind classes `h-1..h-5`, `min-h-1..min-h-5`, `size-1..size-5`, and arbitrary-value equivalents inside CVA `variants.*.*` positions within `*.variants.ts` files. Indicator-inside-wrapper exemptions use `eslint-disable-next-line`.

Switch scale rebalance:

| Size | Track              | Thumb            | Fill ratio |
| ---- | ------------------ | ---------------- | ---------- |
| sm   | 24×40 (`h-6 w-10`) | 16×16 (`size-4`) | 67%        |
| md   | 28×48 (`h-7 w-12`) | 20×20 (`size-5`) | 71%        |
| lg   | 32×56 (`h-8 w-14`) | 24×24 (`size-6`) | 75%        |

All three sizes pass 2.5.8 AA, and each size is visually distinct.

Rejected alternatives:

- Rejected: a Storybook test-runner with real layout measurement, because it needs new infrastructure (test-runner config, headless browser in CI). It is high value but out of scope for a single-violation fix.
- Rejected: per-component inline size assertions, because they scale poorly as components are added. A shared regression test over a table of primitives is one place to change when the touch-target rule changes.
- Rejected: trusting the a11y addon alone, because it does not enforce 2.5.8 by default. Even with enforcement enabled it runs only in Storybook runs, not in unit-test CI.
- Rejected: the naive Switch fix (h-5 to h-6 only), because keeping all three tracks at the same 24 px height collapsed the ramp to width-only differences of 4-8 px, giving three toggles that looked nearly identical. The rebalance grows each size in three axes so the progression is obvious.

### Typography contract and nine-value weight scale (ADR-052)

1. **Contract document.** Add `docs/TYPOGRAPHY.md`. It specifies the canonical scale per axis (family, weight, size, color, align, truncate), a per-component exposure matrix, invariants new components must satisfy, and a rendering caveat about synthesized-weight fallback.
2. **Nine-value weight token scale.** Extend `--font-weight-*` tokens in `tokens.css` and `root.css` from 4 values to 9.
   - The values are `thin` (100), `extralight` (200), `light` (300), `regular` (400, existing), `medium` (500, existing), `semibold` (600, existing), `bold` (700, existing), `extrabold` (800), and `black` (900).
   - The four existing tokens keep their names and values, so the change is purely additive.
3. **Full scale on every typography component.** Text, Heading, Eyebrow, and Label each expose a `weight` prop accepting all 9 values. No subsetting, because subsets encode judgments nobody remembers. CardTitle, CardDescription, and EmptyState forward optional weight props to their internal Text or Heading instance, so consumers can override typography through compound APIs.
4. **Eyebrow color alignment.** Widen Eyebrow's `color` from 3 values to the full 9-value set that Text accepts.
5. **Tokenize all chrome font-weight classes.** Replace every Tailwind font-weight literal (`font-medium`, `font-semibold`, etc.) in production component files with the arbitrary-value form `font-[number:var(--font-weight-<name>)]`. This covers 15 occurrences across 14 files. A machine-executable grep guard in cmd-test enforces that no Tailwind font-weight keyword appears in any authored class string under `src/components/**/*.{ts,tsx}` (excluding stories and tests).
6. **Chrome components do not expose weight props.** Button, Badge, Tag, Chip, Avatar, Nav, NavigationMenu triggers / links, MenubarTrigger, SkipLink, Stepper indicators, Table header / footer, BreadcrumbPage, CommandMenuGroup, and menu label variants hardcode their weight by design. Weight variation within a button group or badge row would look like a bug.

Rejected alternatives:

- Rejected: keeping the four-value weight scale, because it omits weights port feedback needs and pushes consumers to `className` overrides that silently leak past the token system.
- Rejected: subsetting the scale per component, because a component accepting `regular / medium / semibold / bold / extrabold / black` looks intentional but encodes a judgment ("we don't think `thin` and `extralight` are ever useful for headings") that nobody remembers later. The partial-scale pattern is what this ADR exists to eliminate.
- Rejected: including weight 950, because it is not in the CSS specification per MDN. Google Fonts supports it and other foundries do not, so a 950 token would degrade inconsistently across font sources.
- Rejected: no contract document and reliance on code review, because the current state is the counter-example. Eyebrow's 3-value color enum survived multiple reviews.
- Rejected: runtime enforcement (throw if a component passes a weight outside the canonical scale), because the contract is a social artifact for maintainers, not a runtime check for consumers. TypeScript's structural type system already gives compile-time errors for out-of-union values.
- Rejected: hardcoded-weight components exposing the prop with a "recommended" subset, because it violates invariant #1 of the contract (no subsetting). If variation looks like a bug in a button row, a smaller menu does not change that.
- Rejected: doing the literal replacement (piece 5) only in the five originally named files. This was rejected during preflight, because the goal is eliminating token-bypass leaks and leaving 13 other sites with the same leak defeats it. Bundling all sites into one refactor commit keeps the diff reviewable and the grep guard tractable.

### Callout primitive (ADR-053)

1. **New `Callout` component.** The default root is `<blockquote>` (HTMLQuoteElement). It has the 4-variant display-primitive shape (`primary`, `secondary`, `outline`, `ghost`) matching Alert, Badge, Tag, Chip, plus 4 intents (`default`, `danger`, `success`, `warning`) and 3 sizes (`sm`, `md`, `lg`). It reuses `intentCompoundVariants({ secondaryDefault: [accent tokens] })` with the same secondary-default cell as Alert.
2. **Optional `citation` prop.** It renders a `<cite>` child below the main body. The prop is named `citation`, not `cite`, to avoid collision with the native HTML `cite` attribute on `<blockquote>`, which takes a source URL and stays reachable through prop spread.
3. **`asChild` escape hatch.** It uses `Slot` from `@nuka/utils/slot` for a clean root swap.
   - When `asChild` is true, the consumer's tree renders verbatim with Callout classes merged.
   - The `citation` prop is ignored in this path, and consumers compose their own figure+figcaption structure.
   - A dev-mode `console.warn` fires when both `asChild` and `citation` are passed.
4. **Body and citation both inherit color from the parent.**
   - Body children render directly in the `<blockquote>`, matching Alert, since consumer content is not structural chrome.
   - The citation renders as a bare `<cite className="text-sm">` so it inherits the CVA intent color.
   - Body font-size comes from CVA size variants (`text-sm / text-base / text-lg`). The citation is hardcoded at `text-sm` with the browser default `<cite>` italic for visual hierarchy.
5. **No icon slot.** Editorial callouts rarely benefit from a severity icon. Consumers who need iconography compose with `asChild` + `<figure>`.
6. **No `role="alert"`.** Screen readers announce Callout as a standard blockquote region, and editorial content does not interrupt live-region speech.

Rejected alternatives:

- Rejected: extending Alert with a `citation` prop and a `role` prop override, because it conflates urgent feedback (live region) with editorial emphasis. Role is not a prop and should not be consumer-swappable on a feedback component.
- Rejected: rendering Callout as `<aside>`, because `<aside>` is for tangentially related content (sidebars, page-level asides). A pulled quotation is the `<blockquote>` semantic.
- Rejected: naming the prop `cite` and using `Omit<..., "cite">` on the base HTML attributes, because it drops a native HTML attribute without replacement. `citation` preserves both axes and reads clearly.
- Rejected: an icon slot matching Alert, because editorial content rarely benefits from a severity icon and it reads as visual noise. Consumers who want iconography compose with `asChild` + `<figure>`.
- Rejected: exposing `weight`, `color`, and `family` props directly on Callout, because it duplicates the Text API. Contract compliance means Callout defers to internal Text defaults. Consumers who need per-instance control compose their own Text inside Callout's children or use `asChild`.
- Rejected: wrapping body children in `<Text as="p">` to satisfy the compound-component Text-usage rule, because that rule applies to structural text slots the component owns (titles, descriptions, labels), not to arbitrary consumer-provided children. Alert does not wrap its children either. Text's `defaultVariants.color = "base"` also emits `text-(--nuka-text-base)` unconditionally, which would override Callout's CVA intent color on the parent. The body correctly inherits from the blockquote.
- Rejected: rendering the citation through `<Text as="cite" color="muted">`, because `muted` is a neutral gray token chosen to recede on neutral surfaces. It fails WCAG 4.5:1 contrast on primary+danger, primary+success, and primary+warning colored backgrounds. Any fixed Text color has the same problem on at least some of the 16 variant x intent cells. Wrapping the citation in `<Text>` at all has the override problem described above.
  - Instead the citation is a bare `<cite className="text-sm">` that inherits the intent color from the parent blockquote. Hierarchy comes from the smaller size and the browser default italic of `<cite>`.
  - Font-family, weight, and color propagate through inheritance, which meets the token-tracking goal of the Text-usage rule without a cross-variant contrast regression.

### `data-slot` attribute contract (ADR-054)

Every compound component emits a `data-slot="<name>"` attribute on every nameable internal DOM element. Slot names are kebab-case, describe role not implementation, and are part of the library's public API. Rename is a major version bump and addition is a minor.

Shared primitives emit `data-slot` from the base.

- `src/utils/modal-primitive.tsx` emits `trigger`, `title`, `description`, `close`. Dialog and Sheet inherit. DialogContent and SheetContent add `overlay` and `content`.
- `src/components/Menu/*Base.tsx` emit `item`, `checkbox-item`, `radio-item`, `group`, `label`, `separator`, `item-indicator`. DropdownMenu, ContextMenu, and Menubar inherit.

Components that do not emit slots, or emit only `root`:

- Single-part components do not emit `data-slot`, since the root element is the whole component. Excluded are Button, Badge, Tag, Chip, Text, Heading, Label, Eyebrow, VisuallyHidden, Spinner, Skeleton, Progress, Icon, Kbd, Divider, Code, Section, Input, Textarea, Avatar, AspectRatio, Container, Grid, Stack, Banner, Alert, SkipLink.
- Pure context providers (Dialog, Sheet, Tooltip, Popover, DropdownMenu, ContextMenu, MenubarMenu, Combobox, CommandMenu when closed, DatePicker) do not emit a `root` slot because they render no DOM.
- CSS-only parts (ScrollArea scrollbar and thumb per ADR-040) do not emit slots. ScrollArea emits `root` only.
- Consumer-supplied slots are not attributed. SplitLayout emits `root` only, and main and side are consumer-supplied children.

`asChild` and Accordion:

- `asChild`-composed parts forward `data-slot` through `src/utils/slot.tsx`. `mergeProps` spreads slot-provided props first, and the consumer's child only overrides if it also sets `data-slot`, which is opt-in. Forwarding is locked by `src/utils/slot.test.tsx`.
- Accordion keeps its existing `data-accordion-trigger=""` attribute (ADR-027 keyboard navigation) and adds `data-slot="trigger"` alongside. These are two attributes with two purposes.
- Replacing `data-accordion-trigger` with a scoped `data-slot="trigger"` query would force every Accordion keyboard handler to ancestor-scope via `closest("[data-slot='root']")` before `querySelectorAll(...)`, to avoid matching DialogTrigger, TooltipTrigger, and every other `trigger` in the tree. The dedicated attribute is safer and simpler.

Slot naming table. The full table (approximately 140 rows) is enforced by `tests/contracts/data-slots.test.tsx` and mirrored in `docs/CUSTOMIZATION.md`. Summary by family:

- **Modal (Dialog, Sheet):** `trigger`, `title`, `description`, `close`, `content`, `overlay`. Sheet additionally coexists with `data-side`.
- **Floating (Tooltip, Popover):** `trigger`, `content`. No arrow element.
- **Menu (DropdownMenu, ContextMenu, Menubar):** `trigger`, `content`, `item`, `checkbox-item`, `radio-item`, `group`, `label`, `separator`, `item-indicator`. Menubar additionally emits `root` on its menu bar container. All three families share the item-level slot vocabulary, and consumers disambiguate by trigger-anchored ancestor scope.
- **Listbox:** Select `root`, `trigger`, `content`, `item`, `separator`. Combobox `trigger`, `input-wrapper`, `input`, `content`, `listbox`, `item`, `group`, `empty`.
- **Palette (CommandMenu):** `overlay`, `dialog`, `input-wrapper`, `input`, `list`, `item`, `group`, `group-heading`, `empty`, `shortcut`. It uses `dialog` not `content` because CommandMenu is a modal palette, not a drawer or popover.
- **Disclosure:** Card `root`, `header`, `title`, `description`, `body`, `footer`. Accordion `root`, `item`, `trigger-heading`, `trigger`, `content`. Collapsible `root`, `trigger`, `content`, `content-inner`. Tabs `root`, `list`, `trigger`, `content`.
- **Ordered display:** Timeline `root`, `item`, `item-marker-wrapper`, `item-marker`, `item-connector`, `item-content`, `item-timestamp`, `item-title`, `item-description`. Stepper `root`, `list`, `separator` (horizontal connector), `item`, `indicator`, `title`, `description`, `content`.
- **Navigation:** Breadcrumb `root`, `list`, `item`, `link`, `page`, `separator`, `ellipsis`. Pagination `root`, `list`, `item`, `link`, `previous`, `next`, `ellipsis`. Nav `root`, `list`, `item`, `link`, `trigger`, `submenu`. NavigationMenu `root`, `list`, `item`, `trigger`, `content`, `link`. NavigationMenu has no indicator or viewport elements, and scope-list entries for them do not correspond to rendered DOM.
- **Tabular:** Table `root` (scroll wrapper), `table` (nested element), `caption`, `header`, `head-cell`, `body`, `row`, `cell`, `footer`. DataTable inherits Table and Pagination slots and adds no attributes.
- **Form controls with internal parts:** RadioGroup `root`. Radio `item`, `item-input`, `item-indicator`, `item-label`. Checkbox `root`, `input`, `indicator`, `label`. Switch `root`, `thumb`, `label`. Slider `root`, `input`, `track`, `fill`, `thumb`, `value`. FileInput `root`, `zone`, `input`, `file-list`, `file-item`, `file-name`, `file-size`, `file-remove-button`. NumberInput `root`, `input`, `decrement`, `increment`.
- **Structural and remaining:** FormField `root`, `hint`, `error`. Sidebar `provider`, `root`, `header`, `content`, `footer`, `group`, `group-label`, `inset`, `menu`, `menu-item`, `menu-button`, `trigger`. AppShell `root`, `header`, `body`, `main`. EmptyState `root`, `visual`, `heading`, `description`, `action`. Callout `root`, `citation`. DatePicker, where DatePickerInput has `input-root`, `input`, `toggle`, and DatePickerCalendar has `calendar`, `calendar-header`, `prev-button`, `month-year-label`, `next-button`, `grid`, `weekday-row`, `weekday`, `week-row`, `day-cell`, `day-button`. Toast `toast`, `message`, `action`, `close`. Toaster `toaster`.

F8 deferred (Timeline and Stepper component tokens):

- F8 is filed as deferred, not rejected.
- Adding four new tokens per component, each verified against every variant and surface, multiplies the contract doc surface area without concrete demand. No consumer on record has requested an override of these dimensions, and the port itself never needed one.
- If a future consumer raises a documented use case (a dense Timeline in a narrow panel that needs smaller markers, for instance), revisit with that use case in hand.

Rejected alternatives:

- Rejected: class-based targeting, because CVA outputs are not public API. Class strings mutate between releases and break consumers silently.
- Rejected: descendant tag-position selectors (`[&>div:nth-child(2)]`), because they couple to DOM order and break on any internal structure change.
- Rejected: exposing every internal as a public sub-component (`<DialogOverlay>`, `<TimelineMarker>`), because it explodes the API surface without benefit. Dialog's overlay is the backdrop of a specific modal, not a standalone primitive. Timeline's marker is an inline column of its item and does not compose elsewhere.
- Rejected: a `data-radix-*` namespace for cross-library compatibility, because nuka-ui has never depended on Radix. Inheriting the namespace implies a relationship that does not exist and does not help consumers who are not using Radix.
- Rejected: a `data-nuka-slot` prefix to guard against namespace collisions, because `data-slot` is the ecosystem convention (shadcn/ui since late-2024). Matching it lowers consumer cognitive load.
- Rejected: runtime slot derivation from `displayName`, because `displayName` is dev-mode-only and not stable through minification. A static attribute is simpler, cheaper, and production-safe.
- Rejected: a differentiated slot vocabulary per menu family (`dropdown-menu-item`, `context-menu-item`), because all three emit the same role (`menuitem`) and serve the same consumer purpose. Ancestor scoping handles differentiation, and a shared vocabulary matches the shared semantic.

## Consequences

### Generated Tailwind safelist (ADR-049)

- Every class that `buildLookup` can return at runtime has a matching rule in `dist/styles.css`. The `<Stack gap={{ md: "lg" }}>` class of bug is gone for every `buildLookup` consumer.
- The hand-authored `_aspectRatioSafelist` block is removed. The generated safelist is the single mechanism.
- Adding a new lookup takes five steps.
  - Add the base map and types to `responsive-maps.ts`.
  - Add an entry to `ALL_BASE_MAPS`.
  - Wire the lookup in `responsive.ts`.
  - Run `pnpm run build:safelist`.
  - Commit both files.
- The CI `check:safelist` step catches forgotten regenerations.
- The safelist file's exact byte contents are tied to the installed prettier version. A prettier upgrade that changes formatting defaults will show up as a `check:safelist` failure in otherwise unrelated PRs. The fix is to regenerate and commit, with no behavior change.
- Generator placement is a package lifecycle script rather than a Vite plugin. The scanner-visibility guarantee is a language-level concern (every emitted class appears as a source literal), not a bundler-level one. Storybook, Vitest, and any future consumer build pipeline invoking `pnpm run build` inherit the guarantee for free.

### Surface-aware focus ring (ADR-050)

- `data-surface` becomes part of the library's public theming contract. **Removing or renaming it is a major version bump.**
- `data-theme` and `data-surface` compose via CSS cascade, and both can appear on different ancestor elements. When both apply to the same subtree, the surface rule wins. Its selector `[data-theme="x"] [data-surface="inverse"]` has specificity (0, 2, 0) against the theme rule's (0, 1, 0).
- Consumers learn one new attribute convention. `Section background="emphasis"` auto-wires, so most consumers do not see the attribute directly.
- No interactive-component source code changes. Focus-ring resolution was already token-based, and this change alters what the token resolves to in a given subtree.
- If new tokens later need surface-scoped redefinition (for example `--nuka-text-base` on an emphasis surface), the mechanism is in place and only the override block is extended.
- The mechanism does not support `data-theme` and `data-surface` on the same element. Consumers who need inverse-on-root nest, as in `<html data-theme="dark"><div data-surface="inverse">...</div></html>`. This is documented in `docs/THEMING.md`.

### 24x24 CSS px touch target invariant (ADR-051)

- The Switch `md` fix and rebalance bring the library to full 2.5.8 AA compliance.
- `md` and `lg` Switches are taller than in 1.1.3. Consumers with tight vertical layouts around them may need to adjust. `sm` is unchanged and remains the compact option.
- Adding a new interactive primitive now requires passing the regression test and not tripping the lint rule. The cost is a handful of extra lines in a pull request.
- The lint rule is a heuristic that operates on string literals and misses dynamic class composition. The regression test is the ground truth.
- The test relies on a static Tailwind class to pixel map. If the project changes Tailwind config values for the spacing or typography scale, the map must be updated. The current scale is default Tailwind (0.25rem = 4 px per step at 16 px root).

### Typography contract and nine-value weight scale (ADR-052)

- Contributors have a single reference document for typography API shape. Future coherence reviews compare component implementations against `docs/TYPOGRAPHY.md` instead of against memory or whichever sibling component a reviewer remembers.
- Consumers can express the full CSS weight range through tokens, including sub-regular weights for editorial light body text and display-heavy weights for hero treatments. The tokens are customizable, so a consumer can retune any weight value.
- Consumers load font files that support the weights they use. The library exposes every CSS-spec weight but ships no font files.
  - Synthesized fallback glyphs (what the browser produces when the loaded font lacks a requested weight) are lower quality than hinted faces.
  - At weights 100 and 200 combined with low contrast, MDN warns they may be unreadable. The contract document surfaces this risk.
- API symmetry holds. Every weight-bearing prop across Text, Heading, Eyebrow, and Label accepts the same 9 values, so cross-component memorization is one mental model.
- Chrome components cannot be retuned at the prop level. Consumers who need a display-light button label need a different primitive (Text-as-button, a Link composite, etc.). The library treats this as the correct outcome, since mixed weights in a button row signal a bug.
- The grep guard catches regressions at cmd-test time, not at review time. New components that land with a `font-medium` literal fail CI.

### Callout primitive (ADR-053)

- Consumers have a dedicated primitive for pulled and emphasized content, distinct from Alert. Editorial content no longer reaches for `role="alert"`.
- The citation pattern is structured (a dedicated prop) for the simple case and composable (`asChild` with figure + figcaption) for the full HTML-spec-recommended case.
- It validates the Cluster 1 typography work. The TextElement union addition in ADR-052 was made for this use case, which is the intended home of `cite` typography.
- Callout does not expose typographic props. Consumers who need custom weight, family, or color inside the body compose their own Text children instead of a bare string.
- Consumers who need the native HTML `cite` attribute (source URL) pass it through prop spread. The name collision between the `citation` display-text prop and the native `cite` URL attribute is resolved by preserving both axes.

### `data-slot` attribute contract (ADR-054)

- Consumers target internal parts via `[data-slot="overlay"]` in plain CSS or `[&_[data-slot=overlay]]:...` in Tailwind arbitrary variants, without depending on class names or DOM structure.
- Slot names are semver-protected. Renaming a slot is a breaking change and needs a major version bump.
- Internal DOM can refactor freely as long as slot names stay on the correct elements.
- Every existing `data-*` attribute (`data-state`, `data-theme`, `data-surface`, `data-variant`, `data-side`, `data-expanded`, `data-collapsed`, `data-accordion-trigger`) coexists with `data-slot` without collision. Each serves a distinct purpose, namely structural identity, runtime state, context cascade, or style variant.
- `data-testid` attributes on Slider (`slider-fill`, `slider-thumb`) and FileInput (`file-input-zone`) remain in place, so there is no breaking change.
- ScrollArea cannot target its scrollbar or thumb via `data-slot`. Those are pseudo-elements only per ADR-040, and `::-webkit-scrollbar-thumb` and the `scrollbar-color` property are the consumer-facing hooks.
- SplitLayout emits `root` only because main and side are consumer-supplied children. Consumers who want to attribute those parts do it themselves.
- New compound components must register their slots in `tests/contracts/data-slots.test.tsx`. Missing registration is detectable in review.
- With F8 deferred, Timeline and Stepper sizing has no component tokens. The `className` escape hatch is sufficient for one-off sizing.
