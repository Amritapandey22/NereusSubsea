"use client";

import { useEffect } from "react";

// Each page's behaviour (scripts/pages/*.js) is plain browser JavaScript that reads the finished DOM: it wires the
// nav, enquiry dialog, hero film and, after first paint, GSAP + Lenis. It is loaded here, after React has hydrated
// the page, and only in the browser. Pages are navigated with full page loads, so each script starts exactly once.
const ENTRIES = {
  home: () => import("@/scripts/pages/home.js"),
  purpose: () => import("@/scripts/pages/purpose.js"),
  service: () => import("@/scripts/pages/service.js"),
  "island-tour": () => import("@/scripts/pages/island-tour.js"),
};

export type PageScriptName = keyof typeof ENTRIES;

declare global {
  interface Window {
    __pageScriptStarted?: boolean;
  }
}

let started = false;

export default function PageScript({ name }: { name: PageScriptName }) {
  useEffect(() => {
    // React's development Strict Mode runs effects twice; the script must start once.
    if (started) return;
    started = true;
    // In development, a hot update re-runs this module on a page the script has already rewired: start clean.
    if (window.__pageScriptStarted) return window.location.reload();
    window.__pageScriptStarted = true;
    void ENTRIES[name]();
  }, [name]);
  return null;
}
