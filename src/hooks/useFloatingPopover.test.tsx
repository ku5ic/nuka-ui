import { describe, it, expect, vi } from "vitest";
import { render } from "@testing-library/react";
import * as FloatingUI from "@floating-ui/react";
import { useFloatingPopover } from "@nuka/hooks/useFloatingPopover";

vi.mock("@floating-ui/react", async () => {
  const actual = await vi.importActual<typeof FloatingUI>("@floating-ui/react");
  return {
    ...actual,
    autoUpdate: vi.fn(() => () => undefined),
  };
});

function Harness({ open }: { open: boolean }) {
  const { refs, floatingStyles } = useFloatingPopover({
    open,
    onOpenChange: () => undefined,
    placement: "bottom-start",
    offset: 4,
  });
  return (
    <>
      <button
        type="button"
        ref={(node) => {
          refs.setReference(node);
        }}
      >
        Anchor
      </button>
      <div
        ref={(node) => {
          refs.setFloating(node);
        }}
        style={floatingStyles}
        hidden={!open}
      >
        Panel
      </div>
    </>
  );
}

describe("useFloatingPopover", () => {
  it("tracks the anchor only while open", () => {
    const { rerender } = render(<Harness open={false} />);
    expect(FloatingUI.autoUpdate).not.toHaveBeenCalled();

    rerender(<Harness open />);
    expect(FloatingUI.autoUpdate).toHaveBeenCalledTimes(1);
  });
});
