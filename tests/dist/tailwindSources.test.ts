import { describe, it, expect } from "vitest";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const distDir = resolve(__filename, "../../../dist");

function sourcePaths(css: string): string[] {
  return [...css.matchAll(/^@source\s+"([^"]+)";/gm)].map((m) => m[1] ?? "");
}

// A consumer's Tailwind resolves each @source against dist/tailwind.css, so
// every path must land on a built folder inside the published dist/.
describe("dist/tailwind.css", () => {
  const css = readFileSync(resolve(distDir, "tailwind.css"), "utf-8");
  const paths = sourcePaths(css);

  it("declares source paths", () => {
    expect(paths.length).toBeGreaterThan(0);
  });

  it.each(paths)("@source %s points at built JS inside dist/", (path) => {
    const target = resolve(distDir, path);
    expect(relative(distDir, target).startsWith("..")).toBe(false);
    expect(statSync(target, { throwIfNoEntry: false })?.isDirectory()).toBe(true);
    const files = readdirSync(target, { recursive: true, encoding: "utf-8" });
    expect(files.some((file) => file.endsWith(".js"))).toBe(true);
  });
});
