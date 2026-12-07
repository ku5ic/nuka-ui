/**
 * Contract test for component displayName.
 *
 * Every exported component function carries a displayName equal to its export
 * name, so React DevTools and error messages show the name consumers import.
 * Components are found by walking the package entry point, so a new component
 * is covered as soon as it is exported.
 */
import { describe, it, expect } from "vitest";
import * as nuka from "@nuka/index";

const componentExports: [string, unknown][] = Object.entries(
  nuka as Record<string, unknown>,
).filter(([name, value]) => /^[A-Z]/.test(name) && typeof value === "function");

describe("displayName contract", () => {
  it("finds the exported components", () => {
    expect(componentExports.length).toBeGreaterThan(100);
  });

  it.each(componentExports)(
    "%s has displayName equal to its export name",
    (name, component) => {
      expect(component).toHaveProperty("displayName", name);
    },
  );
});
