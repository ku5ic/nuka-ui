import { describe, it, expect, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import * as FloatingUI from "@floating-ui/react";
import type { Middleware } from "@floating-ui/react";
import { useFloatingPopover } from "@nuka/hooks/useFloatingPopover";
import type { UseFloatingPopoverOptions } from "@nuka/hooks/useFloatingPopover";

vi.mock("@floating-ui/react", async () => {
  const actual = await vi.importActual<typeof FloatingUI>("@floating-ui/react");
  return {
    ...actual,
    autoUpdate: vi.fn(() => () => undefined),
  };
});

type HarnessProps = Pick<UseFloatingPopoverOptions, "open"> &
  Partial<Pick<UseFloatingPopoverOptions, "strategy" | "middleware">>;

function Harness(props: HarnessProps) {
  const { refs, floatingStyles } = useFloatingPopover({
    onOpenChange: () => undefined,
    placement: "bottom-start",
    offset: 4,
    ...props,
  });
  const { open } = props;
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

  it("positions absolutely unless a strategy is passed", () => {
    const { rerender } = render(<Harness open={false} />);
    expect(screen.getByText("Panel")).toHaveStyle({ position: "absolute" });

    rerender(<Harness open={false} strategy="fixed" />);
    expect(screen.getByText("Panel")).toHaveStyle({ position: "fixed" });
  });

  it("runs caller middleware after offset, flip and shift", async () => {
    let ranBefore: string[] = [];
    const probe: Middleware = {
      name: "probe",
      fn(state) {
        ranBefore = Object.keys(state.middlewareData);
        return {};
      },
    };
    render(<Harness open={false} middleware={[probe]} />);
    await waitFor(() => {
      expect(ranBefore).toEqual(["offset", "flip", "shift"]);
    });
  });
});
