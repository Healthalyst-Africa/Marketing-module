import type { CSSProperties } from "react";

/**
 * The shared entrance classes, kept in a plain module so server components
 * (the feature grid, the sequence, the record list and the rest) can apply
 * them while {@link MarketingReveal} stays a client component. The reveal fades
 * and lifts content in as it scrolls into view and stays still under reduced
 * motion.
 */

/**
 * The rise applied to a reveal wrapper itself through `appearance="rise"`, so
 * wrapping a block animates it in once.
 */
export const RISE_APPEARANCE_CLASSNAME =
  "transition-[opacity,transform] duration-700 ease-out data-[revealed=false]:translate-y-4 data-[revealed=false]:opacity-0 motion-reduce:transition-none motion-reduce:data-[revealed=false]:translate-y-0 motion-reduce:data-[revealed=false]:opacity-100";

/**
 * The same rise for an element that opts in from inside a `group` reveal (a
 * descendant of a `MarketingReveal`). Give each item in a group this class and
 * an increasing {@link revealStaggerDelay} so they cascade in one after
 * another.
 */
export const REVEAL_CHILD_CLASSNAME =
  "transition-[opacity,transform] duration-700 ease-out group-data-[revealed=false]/reveal:translate-y-4 group-data-[revealed=false]/reveal:opacity-0 motion-reduce:transition-none motion-reduce:group-data-[revealed=false]/reveal:translate-y-0 motion-reduce:group-data-[revealed=false]/reveal:opacity-100";

/** The step between one staggered item's entrance and the next. */
export const REVEAL_STAGGER_STEP_IN_MILLISECONDS = 80;

/** The transition delay for the item at `index` in a staggered group. */
export function revealStaggerDelay(index: number): CSSProperties {
  return {
    transitionDelay: `${index * REVEAL_STAGGER_STEP_IN_MILLISECONDS}ms`,
  };
}
