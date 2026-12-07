/**
 * Contract: every custom property a class list or style references is defined.
 *
 * Tailwind emits no rule for `gap-(--space-0.5)` when the name can't be a
 * token, and an undefined `var()` falls back silently, so a missing token
 * only shows up as missing spacing. Test files are skipped, since they
 * assert class strings, not render them.
 */
import { describe, it, expect } from "vitest";
import { readFileSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = resolve(fileURLToPath(import.meta.url), "../../..");
const srcDir = join(repoRoot, "src");
const STYLESHEETS = ["src/styles/tokens.css", "src/styles/animations.css"];

function sourceFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) return sourceFiles(full);
    return /\.tsx?$/.test(entry.name) && !/\.test\.tsx?$/.test(entry.name)
      ? [full]
      : [];
  });
}

function definedProperties(): Set<string> {
  const names = new Set<string>();
  for (const sheet of STYLESHEETS) {
    const css = readFileSync(join(repoRoot, sheet), "utf-8");
    for (const match of css.matchAll(/(--[\w-]+)\s*:/g))
      names.add(match[1] ?? "");
  }
  return names;
}

describe("custom property references", () => {
  it("every (--token) and var(--token) in src is defined in the stylesheets", () => {
    const defined = definedProperties();
    const undefinedRefs: string[] = [];
    for (const file of sourceFiles(srcDir)) {
      const text = readFileSync(file, "utf-8");
      for (const match of text.matchAll(
        /(?:\(|var\()(--[\w.-]*[\w.])(?![\w.$<-])/g,
      )) {
        const name = match[1] ?? "";
        if (!defined.has(name)) {
          undefinedRefs.push(`${name} in ${file.slice(repoRoot.length + 1)}`);
        }
      }
    }
    expect(undefinedRefs, undefinedRefs.join("\n")).toEqual([]);
  });
});
