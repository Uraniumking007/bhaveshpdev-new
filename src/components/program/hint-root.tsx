"use client";

import { useEffect } from "react";
import { bindHintToggle, wireHints } from "@/components/program/wire-hints";

export function HintRoot() {
  useEffect(() => {
    wireHints(document);
    bindHintToggle();
    let cancelled = false;

    const loadPolyfills = async () => {
      if (!Object.hasOwn(HTMLElement.prototype, "popover")) {
        await import("@oddbird/popover-polyfill");
      }
      if (!("interestForElement" in HTMLButtonElement.prototype)) {
        await import("interestfor");
      }
      if (!cancelled) wireHints(document);
    };

    void loadPolyfills();

    const observer = new MutationObserver(() => {
      wireHints(document);
    });
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, []);

  return null;
}
