# 1. Record one architecture decision per release

Date: 2026-12-04

## Status

Accepted

## Context

Until release 1.1.8, `docs/DECISIONS.md` held ADR-001 to ADR-054 in one 1,969-line file. They were dated 2026-04-03 to 2026-04-20, and 35 of them shipped together in 1.0.0.

The author chose claude-kit's format on 2026-12-04, during the release that moves the project to pnpm and the latest majors.

## Decision

ADRs live in `docs/adr/`, one file each, created with adr-tools (`adr new`; `.adr-dir` points at `docs/adr`).

Each release gets at most one ADR, written with `adr new` at the end of the release and titled after it. It records only an architecture decision or a change in what the library does for its consumers. A fix, a tuning, a refactor, or a follow-up to a recent decision gets no ADR, and its commit body says why.

A later release that reverses an earlier decision says so in its own ADR. When it replaces everything an earlier release ADR decided, it supersedes that ADR with `adr new -s`. ADRs are never amended.

ADR-001 to ADR-054 were consolidated on 2026-12-04 into one ADR per release that shipped them, by the first tag containing the commit that added each:

| Release | Old ADRs           | New ADR |
| ------- | ------------------ | ------- |
| 1.0.0   | ADR-001 to ADR-035 | 2       |
| 1.1.0   | ADR-036 to ADR-047 | 3       |
| 1.1.3   | ADR-048            | 4       |
| 1.1.4   | ADR-049 to ADR-054 | 5       |

Each is built from the text of the ADRs it replaces and names the same sources. Git history keeps `docs/DECISIONS.md`.

## Consequences

- A reference to an old number, such as ADR-040 in a code comment, now names the release ADR that holds it (ADR 3).
- A release with no architecture decision gets no ADR, so the numbers don't track releases one to one.
- One ADR covers several decisions, so a reader finds a decision by its heading inside the release ADR.
