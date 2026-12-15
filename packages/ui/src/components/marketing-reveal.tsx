"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@okrenahealth/ui/lib/utilities";

/**
 * The shared entrance animation: a gentle fade and short upward rise. Applied
 * to the reveal wrapper itself through `appearance="rise"`, so a whole section
 * animates in once by being wrapped. It stays still under reduced motion and
 * is visible before scripts run.
 */
const RISE_APPEARANCE_CLASSNAME =
  "transition-[opacity,transform] duration-700 ease-out data-[revealed=false]:translate-y-4 data-[revealed=false]:opacity-0 motion-reduce:transition-none motion-reduce:data-[revealed=false]:translate-y-0 motion-reduce:data-[revealed=false]:opacity-100";

/**
 * Lets content animate in the first time a quarter of it scrolls into view.
 * Before scripts run there is no `data-revealed` attribute, so content is
 * visible; once mounted it is `false` until it scrolls into view, then
 * `true`.
 *
 * With `appearance="rise"` (the simple case) the wrapper itself fades and
 * rises in, so wrapping a section is all that is needed. With the default
 * `appearance="group"`, children opt in with `group-data-[revealed=false]/reveal:`
 * classes, which allows staggered reveals; those children should stay still
 * under reduced motion (`motion-reduce:` classes).
 */
export function MarketingReveal({
  children,
  appearance = "group",
  className,
}: {
  children: ReactNode;
  /** `rise` fades and lifts the whole wrapper in; `group` lets children opt in. */
  appearance?: "rise" | "group";
  className?: string;
}) {
  const containerReference = useRef<HTMLDivElement>(null);
  const [isRevealed, setIsRevealed] = useState<boolean | undefined>();

  useEffect(() => {
    const container = containerReference.current;

    if (!container) {
      return;
    }

    setIsRevealed(false);
    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setIsRevealed(true);
          intersectionObserver.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    intersectionObserver.observe(container);

    return () => intersectionObserver.disconnect();
  }, []);

  return (
    <div
      ref={containerReference}
      data-revealed={isRevealed}
      className={cn(
        "group/reveal",
        appearance === "rise" && RISE_APPEARANCE_CLASSNAME,
        className
      )}
    >
      {children}
    </div>
  );
}
