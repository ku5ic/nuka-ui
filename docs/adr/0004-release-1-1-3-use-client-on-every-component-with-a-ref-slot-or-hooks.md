# 4. Release 1.1.3: use client on every component with a ref, Slot, or hooks

Date: 2026-04-17

## Status

Accepted

Amends [3. Release 1.1.0: layout and form components, server component directives, font tokens](0003-release-1-1-0-layout-and-form-components-server-component-directives-font-tokens.md)

## Context

This record replaces ADR-048 of the former `docs/DECISIONS.md`, and its sources are that record's.

- 1.1.2 applied `"use client"` only to components that called React hooks. Components that used only `cn()`, CVA, `Slot`, and forwarded refs shipped without it, as a "server-safe" subset.
- A consumer rendering `<BreadcrumbLink asChild>` around `next/link` from a Server Component page hit "Refs cannot be used in Server Components" at runtime.
- Any consumer attaching a ref from a Server Component to a "server-safe" component hits the same error. React Hook Form's `register()`, `framer-motion`'s ref props, and any `useRef` forwarded through composition all do this.

## Decision

- Every component that accepts a `ref` prop carries `"use client";` on line 1 of its source file.
- Every component that uses `Slot` from `@nuka/utils/slot` or accepts an `asChild` prop carries it.
- Every component that calls a React hook or a `useXxx` custom hook carries it.
- The `nuka/require-use-client` ESLint rule, added in 1.1.3, enforces all three in CI and blocks merges that regress them.
- This reverses the partial coverage of ADR-045 in ADR 3.
- Rejected: keeping the server-safe subset and relaxing the rule for ref-only components, because ref serialization from a Server Component is the failure 1.1.2 hit.
- Rejected: one barrel-level directive on `src/index.ts`, because it makes the whole barrel a client module. Per-file directives keep tree-shaking and let Next.js include only the components a page uses.

## Consequences

- Every public component ships as a Client Component. There is no "server-safe" subset.
- Consumers import any component from a Server Component boundary in Next.js App Router, or another RSC framework, with no extra configuration. The bundler creates the client boundary.
- Every component's compiled code ships to the client. The former server-safe subset (Stack, Grid, Container, Heading) was a distinction consumers couldn't rely on once refs or composition came in.
- SEO is unaffected. Client Components render to HTML on the server in the initial response, and the directive controls hydration code, not where rendering happens.
