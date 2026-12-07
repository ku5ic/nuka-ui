# 6. Release 2.0.0: pnpm, TypeScript 7 alias split, latest majors, overlays above modals

Date: 2026-12-07

## Status

Accepted

## Context

- On 2026-12-04 every major bump was held. Dependabot PR 182 (Vitest 5 and jest-dom 8) failed CI, PR 117 (TypeScript 7) conflicted, and Storybook 11 and jsdom 31 had no PR. The `@vitest/mocker` alerts (#59, #73) couldn't be fixed on Vitest 4 under npm: three npm attempts failed with ERESOLVE.
- jest-dom 8.0.0 peers `vitest >=5 <6`, and `@storybook/addon-vitest@11.0.2` peers `vitest ^4 || ^5`, so Vitest, jest-dom and Storybook move together.
- typescript-eslint 8.74.0 peers `typescript >=4.8.4 <6.1.0`. TypeScript 7 has no programmatic API, and Storybook's docgen can't use it either. `@typescript/typescript6` serves tools that need the TypeScript 6 API.
- GitHub's Dependabot docs say a pnpm 12 pinned through `packageManager` writes a two-document `pnpm-lock.yaml`, and then no alerts or security updates are created.
- Under pnpm's strict layout, packages imported but not declared stop resolving: `@storybook/react` (63 stories), `esbuild` (`tools/generateSafelist.mjs`), `@typescript-eslint/parser` (the `require-use-client` rule test), and `jiti`, which ESLint uses to load `eslint.config.ts`.
- On 1.1.8, Select rendered its listbox inline with `absolute` positioning, so an `overflow: hidden` parent clipped it. Moving it to a portal put it at `--z-dropdown` (50), under Dialog and Sheet at `--z-modal` (100); the deep review of this branch found it.
- The contract check found one type break: `SelectContextValue`, exported with `SelectContext` and `useSelect`, gains four required fields. It breaks only code that renders `SelectContext` with its own value. The author chose the strict semver reading, a major.

Options weighed for the package manager: staying on npm, which kept the held majors and the open alerts unfixable; pnpm with `packageManager` pinned, which stops Dependabot alerts; pnpm with its version set only in CI, chosen.

Options weighed for TypeScript 7: staying on TypeScript 6, the cheapest, which leaves `tsc` a major behind; TypeScript 7 alone, which breaks typescript-eslint, declaration emit and Storybook docgen; the alias split, chosen.

## Decision

We use pnpm 12.26.0, set by `pnpm/action-setup` in `.github/workflows/ci.yml`, `cd.yml` and `release.yml`, with no `packageManager` field. `pnpm-workspace.yaml` holds the `esbuild` override and allows build scripts for `esbuild` and `fsevents` only. Every package the source imports is declared in `package.json`.

We split TypeScript by alias: `typescript` is `npm:@typescript/typescript6@^6.0.2` for typescript-eslint, vite-plugin-dts and Storybook docgen, and `typescript7` is `npm:typescript@^7.0.2`, which owns `tsc` and the `typecheck` script.

We move to Vitest 5, jest-dom 8, Storybook 11 and jsdom 31. CI runs Node 22.22, which jsdom 31 requires.

We render every overlay that leaves its DOM position through `Portal` and position it with `useFloatingPopover` in `src/hooks/`. Portaled overlays sit on a new `--nuka-z-popover` layer (120), between `--nuka-z-modal` and `--nuka-z-toast`, so an overlay opened from a Dialog or Sheet shows above it. `--nuka-z-dropdown` stays for in-flow dropdowns.

We release this as 2.0.0, because `SelectContextValue` gains required fields.

## Consequences

- Dependabot keeps reading `pnpm-lock.yaml`, and a pnpm upgrade means editing the version in three workflows.
- `pnpm run typecheck` runs TypeScript 7 while lint and the shipped declarations use TypeScript 6. When typescript-eslint and vite-plugin-dts support TypeScript 7, the alias goes.
- Consumers upgrading get the behavior changes the 2.0.0 changelog entry lists: the Select portal, the popover layer, Table as a region only while it scrolls, the Toaster region, hoverable Tooltip content, default accessible names, `styles.css` holding only component classes, and raised contrast.
- A theme that overrides `--nuka-z-dropdown` to move overlays must now override `--nuka-z-popover`.
- The first `cd.yml` and `release.yml` runs on pnpm happen after merge, and publishing through `pnpm publish` with npm trusted publishing has no run yet to confirm it.
