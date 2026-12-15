import { MarketingReveal } from "@okrenahealth/ui/components/marketing-reveal";
import {
  REVEAL_CHILD_CLASSNAME,
  revealStaggerDelay,
} from "@okrenahealth/ui/components/marketing-reveal-appearance";
import { cn } from "@okrenahealth/ui/lib/utilities";

/** One stage in an ordered sequence. */
export interface MarketingSequenceStep {
  title: string;
  description: string;
}

/**
 * An ordered list for steps that happen in order. Each numeral sits in a
 * circle with the subtle accent background and an accent outline, joined to
 * the next by a vertical line, so the order reads at a glance.
 */
export function MarketingSequence({
  steps,
  appearance = "connected",
  stagger = false,
  className,
}: {
  steps: readonly MarketingSequenceStep[];
  /**
   * `connected` (default): circled numerals joined by a dotted line.
   * `tiles`: numerals on soft square tiles, with larger text and no line.
   */
  appearance?: "connected" | "tiles";
  /** Cascade each step in, one after another, as the list scrolls into view. */
  stagger?: boolean;
  className?: string;
}) {
  const isTiles = appearance === "tiles";
  const sequence = (
    <ol className={cn("flex flex-col", isTiles && "gap-5", className)}>
      {steps.map((step, stepIndex) => (
        <li
          key={step.title}
          style={stagger ? revealStaggerDelay(stepIndex) : undefined}
          className={cn(
            "relative grid gap-4",
            isTiles
              ? "grid-cols-[2.5rem_1fr]"
              : "grid-cols-[2rem_1fr] pb-7 last:pb-0",
            stagger && REVEAL_CHILD_CLASSNAME
          )}
        >
          {stepIndex < steps.length - 1 && (
            <span
              aria-hidden="true"
              className={cn(
                "absolute w-0 border-l-2 border-dotted border-accent",
                isTiles
                  ? "bottom-0 left-5 top-10"
                  : "bottom-0 left-[15px] top-8"
              )}
            />
          )}
          <span
            className={cn(
              "relative flex items-center justify-center text-sm font-semibold tabular-nums text-foreground",
              isTiles
                ? "size-10 rounded-lg border-2 border-dashed border-accent bg-accent-subtle font-bold text-accent-foreground"
                : "size-8 rounded-full border border-accent bg-accent-subtle"
            )}
          >
            {stepIndex + 1}
          </span>
          <div className={isTiles ? undefined : "pt-1"}>
            <h3
              className={cn(
                "font-semibold leading-snug text-foreground",
                isTiles ? "text-body font-bold" : "text-base"
              )}
            >
              {step.title}
            </h3>
            <p
              className={cn(
                "mt-1 leading-relaxed text-muted-foreground",
                isTiles ? "text-label" : "text-[15px]"
              )}
            >
              {step.description}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );

  if (!stagger) {
    return sequence;
  }

  return <MarketingReveal>{sequence}</MarketingReveal>;
}
