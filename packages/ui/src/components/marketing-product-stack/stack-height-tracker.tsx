"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * The product stack's list. It writes each card's height to the card's
 * `--card-height`, so a card taller than the screen, as on phones, holds
 * only once its bottom is in view and is never covered before it is read.
 * The cards themselves stay server-rendered children.
 */
export function StackHeightTracker({
  label,
  className,
  children,
}: {
  label: string;
  className?: string;
  children: ReactNode;
}) {
  const listReference = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const list = listReference.current;
    if (!list) return;
    const items = Array.from(list.children).filter(
      (child): child is HTMLElement => child instanceof HTMLElement
    );
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const item = entry.target as HTMLElement;
        item.style.setProperty("--card-height", `${item.offsetHeight}px`);
      }
    });
    for (const item of items) resizeObserver.observe(item);
    return () => resizeObserver.disconnect();
  }, []);

  return (
    <ol ref={listReference} aria-label={label} className={className}>
      {children}
    </ol>
  );
}
