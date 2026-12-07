import { describe, it, expect } from "vitest";
import { getActiveElement } from "@nuka/utils/getActiveElement";

describe("getActiveElement", () => {
  it("returns document.activeElement in a browser environment", () => {
    const result = getActiveElement();
    expect(result).toBe(document.activeElement);
  });
});
