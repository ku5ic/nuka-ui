"use client";
import * as ReactDOM from "react-dom";
import type { ReactNode } from "react";
import { usePortalContainer } from "@nuka/context/portalContainerContext";

interface PortalProps {
  children: ReactNode;
}

function Portal({ children }: PortalProps) {
  const container = usePortalContainer();
  if (typeof document === "undefined") return null;
  return ReactDOM.createPortal(children, container ?? document.body);
}

Portal.displayName = "Portal";

export { Portal };
export type { PortalProps };
