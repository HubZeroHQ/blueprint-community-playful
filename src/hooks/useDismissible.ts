"use client";

import { useEffect, useRef, type RefObject } from "react";

let lockDepth = 0;
let restoreOverflowTo: string | null = null;

function acquireScrollLock() {
  if (lockDepth === 0) {
    restoreOverflowTo = document.body.style.overflow;
    document.body.style.overflow = "hidden";
  }
  lockDepth += 1;
}

function releaseScrollLock() {
  lockDepth = Math.max(0, lockDepth - 1);
  if (lockDepth === 0) {
    document.body.style.overflow = restoreOverflowTo ?? "";
    restoreOverflowTo = null;
  }
}

interface UseDismissibleOptions {
  open: boolean;
  onDismiss: () => void;
  restoreFocusTo?: RefObject<HTMLElement | null>;
  lockScroll?: boolean;
  closeOnEscape?: boolean;
}

export function useDismissible({ open, onDismiss, restoreFocusTo, lockScroll = true, closeOnEscape = true }: UseDismissibleOptions): void {
  const onDismissRef = useRef(onDismiss);
  useEffect(() => { onDismissRef.current = onDismiss; }, [onDismiss]);

  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const configuredFocusTarget = restoreFocusTo?.current;
    if (lockScroll) acquireScrollLock();
    const onKeyDown = (event: KeyboardEvent) => {
      if (closeOnEscape && event.key === "Escape") onDismissRef.current();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      if (lockScroll) releaseScrollLock();
      const target = configuredFocusTarget ?? previouslyFocused;
      const active = document.activeElement;
      const focusWasLost = !active || active === document.body || active === document.documentElement;
      if (focusWasLost && target?.isConnected) target.focus();
    };
  }, [open, lockScroll, closeOnEscape, restoreFocusTo]);
}
