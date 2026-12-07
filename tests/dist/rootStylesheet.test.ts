import { describe, it, expect, beforeAll } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const repoRoot = resolve(__filename, "../../..");

interface Rule {
  selectors: string[];
  declarations: Map<string, string>;
}

function parseRules(css: string): Rule[] {
  // Top-level rules only: @media and other at-rule blocks (reduced motion) are dropped.
  const topLevel = css
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/@[^{;]+\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}/g, "");
  const rules: Rule[] = [];
  for (const match of topLevel.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const selectorText = match[1] ?? "";
    const body = match[2] ?? "";
    const declarations = new Map<string, string>();
    for (const declaration of body.matchAll(/(--[\w-]+)\s*:\s*([^;]+);?/g)) {
      declarations.set(declaration[1] ?? "", (declaration[2] ?? "").trim());
    }
    rules.push({
      selectors: selectorText.split(",").map((s) => s.trim()),
      declarations,
    });
  }
  return rules;
}

function rootTokens(rules: Rule[]): Map<string, string> {
  const tokens = new Map<string, string>();
  for (const rule of rules) {
    if (!rule.selectors.includes(":root")) continue;
    for (const [name, value] of rule.declarations) tokens.set(name, value);
  }
  return tokens;
}

// dist/styles-root.css is the single-theme stylesheet: every token tokens.css
// applies at :root, and none of its dark-theme overrides.
describe("dist/styles-root.css", () => {
  let sourceRules: Rule[] = [];
  let builtRules: Rule[] = [];

  beforeAll(() => {
    sourceRules = parseRules(
      readFileSync(resolve(repoRoot, "src/styles/tokens.css"), "utf-8"),
    );
    builtRules = parseRules(
      readFileSync(resolve(repoRoot, "dist/styles-root.css"), "utf-8"),
    );
  });

  it("declares every :root token from tokens.css with the same value", () => {
    const expected = rootTokens(sourceRules);
    const actual = rootTokens(builtRules);
    const mismatches = [...expected]
      .filter(([name, value]) => actual.get(name) !== value)
      .map(([name, value]) => `${name}: expected ${value}, got ${actual.get(name) ?? "nothing"}`);
    expect(expected.size).toBeGreaterThan(0);
    expect(mismatches, mismatches.join("\n")).toEqual([]);
  });

  it("keeps the :root inverse-surface focus ring", () => {
    const inverse = builtRules.find((rule) =>
      rule.selectors.includes(':root [data-surface="inverse"]'),
    );
    expect(inverse?.declarations.get("--nuka-border-focus")).toBe(
      "var(--color-accent-400)",
    );
  });

  it("carries no dark-theme token overrides", () => {
    const darkTokenRules = builtRules.filter(
      (rule) =>
        rule.selectors.some((s) => s.startsWith('[data-theme="dark"]')) &&
        [...rule.declarations.keys()].some((name) => name.startsWith("--nuka-")),
    );
    expect(darkTokenRules).toEqual([]);
  });
});
