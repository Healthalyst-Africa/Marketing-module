"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronDownIcon } from "@okrenahealth/icons";
import { useMarketingMotionPause } from "@okrenahealth/ui/components/marketing-motion-pause";
import { cn } from "@okrenahealth/ui/lib/utilities";

/** One field of the replayed form and the value typed into it. */
export interface MarketingFormReplayField {
  label: string;
  value: string;
  /** A menu shows its value at once and a chevron; text is typed. */
  kind?: "text" | "menu";
  /** Shown while the field is empty. */
  placeholder?: string;
}

/** One card of the choice under the fields, such as a priority band. */
export interface MarketingFormReplayOption {
  label: string;
  description: string;
}

/** Pause before moving to the next field, and between typed characters. */
const FIELD_PAUSE_IN_MILLISECONDS = 380;
const CHARACTER_PAUSE_IN_MILLISECONDS = 95;
/** How long the finished form rests before it clears and starts again. */
const FINISHED_PAUSE_IN_MILLISECONDS = 3200;
/** Times the form is filled before it stays filled (WCAG 2.2.2). */
const REPLAY_COUNT = 3;

interface ReplayMoment {
  /** The field being filled; `fields.length` once every field is done. */
  activeFieldIndex: number;
  /** Characters of the active field's value shown so far. */
  typedCharacterCount: number;
  optionIsChosen: boolean;
  /** Time to wait before the next moment. */
  pauseInMilliseconds: number;
}

/** Every moment of one filling, from the empty form to the chosen option. */
function buildReplayMoments(fields: readonly MarketingFormReplayField[]) {
  const moments: ReplayMoment[] = [];

  fields.forEach((field, fieldIndex) => {
    moments.push({
      activeFieldIndex: fieldIndex,
      typedCharacterCount: 0,
      optionIsChosen: false,
      pauseInMilliseconds: FIELD_PAUSE_IN_MILLISECONDS,
    });

    if (field.kind === "menu") {
      moments.push({
        activeFieldIndex: fieldIndex,
        typedCharacterCount: field.value.length,
        optionIsChosen: false,
        pauseInMilliseconds: FIELD_PAUSE_IN_MILLISECONDS,
      });
      return;
    }

    for (
      let characterCount = 1;
      characterCount <= field.value.length;
      characterCount += 1
    ) {
      moments.push({
        activeFieldIndex: fieldIndex,
        typedCharacterCount: characterCount,
        optionIsChosen: false,
        pauseInMilliseconds:
          characterCount === field.value.length
            ? FIELD_PAUSE_IN_MILLISECONDS
            : CHARACTER_PAUSE_IN_MILLISECONDS,
      });
    }
  });

  moments.push({
    activeFieldIndex: fields.length,
    typedCharacterCount: 0,
    optionIsChosen: true,
    pauseInMilliseconds: FINISHED_PAUSE_IN_MILLISECONDS,
  });

  return moments;
}

function usePrefersReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPrefersReducedMotion(mediaQuery.matches);

    update();
    mediaQuery.addEventListener("change", update);

    return () => mediaQuery.removeEventListener("change", update);
  }, []);

  return prefersReducedMotion;
}

/**
 * A product form that fills itself in, as if someone were using it: each
 * field takes focus and its value is typed, menus show their choice, and
 * finally one option card is chosen. It rests, clears and plays again, a few
 * times, then stays filled.
 *
 * It is a picture, not a form: hidden from assistive technology and not
 * focusable, so the composition around it carries the description. It fills
 * its positioned parent and scales with that parent's width, so place it in
 * a box with the form's proportions, such as a `MarketingFloatingScreens`
 * card. It plays only while on screen, shows the filled form under reduced
 * motion, and pauses with a surrounding `MarketingMotionPauseProvider`.
 */
export function MarketingFormReplay({
  title,
  fields,
  optionsLabel,
  options,
  chosenOptionIndex,
  className,
}: {
  title: string;
  fields: readonly MarketingFormReplayField[];
  optionsLabel: string;
  options: readonly MarketingFormReplayOption[];
  chosenOptionIndex: number;
  className?: string;
}) {
  const moments = useMemo(() => buildReplayMoments(fields), [fields]);
  const finalMomentIndex = moments.length - 1;
  const prefersReducedMotion = usePrefersReducedMotion();
  const sharedPause = useMarketingMotionPause();
  const isPaused = sharedPause?.isPaused ?? false;
  const containerReference = useRef<HTMLDivElement>(null);
  const [isOnScreen, setIsOnScreen] = useState(false);
  const [momentIndex, setMomentIndex] = useState(0);
  const [completedReplays, setCompletedReplays] = useState(0);

  useEffect(() => {
    const container = containerReference.current;

    if (!container) {
      return;
    }

    const intersectionObserver = new IntersectionObserver(([entry]) =>
      setIsOnScreen(entry?.isIntersecting ?? false)
    );
    intersectionObserver.observe(container);

    return () => intersectionObserver.disconnect();
  }, []);

  const isFinished = completedReplays >= REPLAY_COUNT;
  const isPlaying =
    isOnScreen && !prefersReducedMotion && !isPaused && !isFinished;

  useEffect(() => {
    if (!isPlaying) {
      return;
    }

    const timeout = window.setTimeout(() => {
      if (momentIndex < finalMomentIndex) {
        setMomentIndex(momentIndex + 1);
        return;
      }

      const replays = completedReplays + 1;
      setCompletedReplays(replays);

      if (replays < REPLAY_COUNT) {
        setMomentIndex(0);
      }
    }, moments[momentIndex]?.pauseInMilliseconds ?? 0);

    return () => window.clearTimeout(timeout);
  }, [isPlaying, momentIndex, finalMomentIndex, completedReplays, moments]);

  const moment =
    prefersReducedMotion || isFinished
      ? moments[finalMomentIndex]
      : moments[momentIndex];
  const activeFieldIndex = moment?.activeFieldIndex ?? 0;
  const optionIsChosen = moment?.optionIsChosen ?? false;

  return (
    <div
      ref={containerReference}
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 select-none bg-white text-left [container-type:inline-size]",
        className
      )}
    >
      <div className="px-[1.18em] pt-[0.7em] text-[1.215cqw] leading-[1.3] text-foreground">
        <p className="font-semibold">{title}</p>
        <div className="mt-[1.05em] grid grid-cols-3 gap-x-[1.25em] gap-y-[1.15em]">
          {fields.map((field, fieldIndex) => {
            const isActive = fieldIndex === activeFieldIndex;
            const shownValue =
              fieldIndex < activeFieldIndex
                ? field.value
                : isActive
                  ? field.value.slice(0, moment?.typedCharacterCount ?? 0)
                  : "";

            return (
              <div key={field.label}>
                <p className="truncate">{field.label}</p>
                <div
                  className={cn(
                    "mt-[0.6em] flex h-[3.4em] items-center rounded-[0.4em] border px-[0.95em] transition-[border-color,box-shadow] duration-200",
                    isActive
                      ? "border-primary ring-[0.2em] ring-primary/15"
                      : "border-border"
                  )}
                >
                  <span
                    className={cn(
                      "flex-1 truncate text-[0.95em]",
                      !shownValue && "text-muted-foreground"
                    )}
                  >
                    {shownValue || field.placeholder}
                    {isActive && field.kind !== "menu" && (
                      <span className="ml-px inline-block h-[1.05em] w-[0.08em] translate-y-[0.15em] animate-pulse bg-foreground" />
                    )}
                  </span>
                  {field.kind === "menu" && (
                    <ChevronDownIcon className="size-[1.1em] text-muted-foreground" />
                  )}
                </div>
              </div>
            );
          })}
        </div>
        <p className="mt-[2.1em]">{optionsLabel}</p>
        <div className="mt-[0.35em] grid grid-cols-3 gap-x-[1em]">
          {options.map((option, optionIndex) => {
            const isChosen =
              optionIsChosen && optionIndex === chosenOptionIndex;

            return (
              <div
                key={option.label}
                className={cn(
                  "flex h-[7.4em] gap-[0.9em] rounded-[0.45em] border px-[1.3em] pt-[1.3em] transition-colors duration-300",
                  isChosen ? "border-primary bg-primary/5" : "border-border"
                )}
              >
                <span
                  className={cn(
                    "mt-[0.1em] flex size-[1.2em] shrink-0 items-center justify-center rounded-full border transition-colors duration-300",
                    isChosen ? "border-primary" : "border-border"
                  )}
                >
                  <span
                    className={cn(
                      "size-[0.6em] rounded-full bg-primary transition-transform duration-300",
                      isChosen ? "scale-100" : "scale-0"
                    )}
                  />
                </span>
                <span>
                  <span className="block font-medium">{option.label}</span>
                  <span className="mt-[0.4em] block text-[0.88em] text-muted-foreground">
                    {option.description}
                  </span>
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
