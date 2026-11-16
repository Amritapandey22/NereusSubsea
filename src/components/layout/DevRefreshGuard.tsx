"use client";

import { useEffect, type ReactNode } from "react";

// Development only. When a component file is edited, Next.js hot-swaps the new markup into the open page. The
// browser scripts (scripts/pages/*.js) have already wired the old elements (split text, pinned sections, the ports
// map), and would keep animating detached copies while the new markup sits on screen unstyled and overlapping.
// A fresh page tree arrives as new `children`, so a change in them reloads the page and the scripts start clean.
let previous: ReactNode = null;

export default function DevRefreshGuard({ children }: { children: ReactNode }) {
  useEffect(() => {
    if (process.env.NODE_ENV === "production") return;
    if (previous !== null && previous !== children && window.__pageScriptStarted) window.location.reload();
    previous = children;
  }, [children]);
  return children;
}
