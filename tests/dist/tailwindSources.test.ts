import { describe, it, expect } from "vitest";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { dirname, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { compile } from "tailwindcss";

const __filename = fileURLToPath(import.meta.url);
const repoRoot = resolve(__filename, "../../..");
const distDir = resolve(repoRoot, "dist");

const stylesheets: Record<string, string> = {
  "@nuka-ui/core/styles/tailwind": resolve(distDir, "tailwind.css"),
  tailwindcss: resolve(repoRoot, "node_modules/tailwindcss/index.css"),
};

async function loadStylesheet(id: string, base: string) {
  const path = stylesheets[id] ?? resolve(base, id);
  return { path, base: dirname(path), content: await readFile(path, "utf-8") };
}

// The `--text-*: var(--font-size-*)` pairs src/styles/theme.css routes.
function themeTextSizes(): [string, string][] {
  const css = readFileSync(resolve(repoRoot, "src/styles/theme.css"), "utf-8");
  return [...css.matchAll(/--text-([\w-]+):\s*(var\(--font-size-[\w-]+\));/g)].map(
    (m) => [m[1] ?? "", m[2] ?? ""],
  );
}

function sourcePaths(css: string): string[] {
  return [...css.matchAll(/^@source\s+"([^"]+)";/gm)].map((m) => m[1] ?? "");
}

// A consumer's Tailwind resolves each @source against dist/tailwind.css, so
// every path must land on a built folder inside the published dist/.
describe("dist/tailwind.css", () => {
  const css = readFileSync(resolve(distDir, "tailwind.css"), "utf-8");
  const paths = sourcePaths(css);

  it("declares source paths and finds theme.css text sizes", () => {
    expect(paths.length).toBeGreaterThan(0);
    expect(themeTextSizes().length).toBeGreaterThan(0);
  });

  it.each(paths)("@source %s points at built JS inside dist/", (path) => {
    const target = resolve(distDir, path);
    expect(relative(distDir, target).startsWith("..")).toBe(false);
    expect(statSync(target, { throwIfNoEntry: false })?.isDirectory()).toBe(true);
    const files = readdirSync(target, { recursive: true, encoding: "utf-8" });
    expect(files.some((file) => file.endsWith(".js"))).toBe(true);
  });

  // README import order: nuka-ui's stylesheets before `@import "tailwindcss"`.
  it.each(themeTextSizes())(
    "routes text-%s through %s in a consumer's Tailwind build",
    async (size, token) => {
      const compiler = await compile(
        '@import "@nuka-ui/core/styles/tailwind";\n@import "tailwindcss";\n',
        { base: repoRoot, loadStylesheet },
      );
      const css = compiler.build([`text-${size}`]);
      const rule = new RegExp(`\\.text-${size} \\{\\s*font-size: ([^;]+);`).exec(css);
      expect(rule?.[1]).toBe(token);
    },
  );
});
