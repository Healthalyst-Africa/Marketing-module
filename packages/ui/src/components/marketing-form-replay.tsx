"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronDownIcon } from "@okrenahealth/icons";
import { useMarketingMotionPause } from "@okrenahealth/ui/components/marketing-motion-pause";
import { cn } from "@okrenahealth/ui/lib/utilities";

/** One field of the replayed form and the value typed into it. */
export interface MarketingFormReplayField {
  label: string;
  /** Typed in when the form plays; empty leaves the field blank. */
  value: string;
  /** A menu shows its value at once and a chevron; text is typed. */
  kind?: "text" | "menu";
  /** Shown while the field is empty. */
  placeholder?: string;
  /** Marks the label with an asterisk, as the product does. */
  isRequired?: boolean;
  /** Spans every column rather than one. */
  isFullWidth?: boolean;
}

/** A group of fields under an optional heading, in one or more columns. */
export interface MarketingFormReplaySection {
  heading?: string;
  columns: 1 | 2 | 3;
  fields: readonly MarketingFormReplayField[];
}

/** One card of the choice under the fields, such as a priority band. */
export interface MarketingFormReplayOption {
  label: string;
  description: string;
}

export interface MarketingFormReplayChoice {
  label: string;
  options: readonly MarketingFormReplayOption[];
  chosenOptionIndex: number;
}

export interface MarketingFormReplayActions {
  cancelLabel?: string;
  submitLabel: string;
  /** Shown as a notice once the form is sent. */
  confirmation?: string;
}

/** Pause before moving to the next field, and between typed characters. */
const FIELD_PAUSE_IN_MILLISECONDS = 360;
const CHARACTER_PAUSE_IN_MILLISECONDS = 85;
/** How long the finished form rests before it clears and starts again. */
const FINISHED_PAUSE_IN_MILLISECONDS = 3200;
/** Times the form is filled before it stays filled (WCAG 2.2.2). */
const REPLAY_COUNT = 3;

interface ReplayMoment {
  /** Index of the field being filled, counted across sections. */
  activeFieldIndex: number;
  /** Characters of the active field's value shown so far. */
  typedCharacterCount: number;
  optionIsChosen: boolean;
  submitIsPressed: boolean;
  isSubmitted: boolean;
  /** Time to wait before the next moment. */
  pauseInMilliseconds: number;
}

/** Every moment of one filling, from the empty form to the sent form. */
function buildReplayMoments(
  fields: readonly MarketingFormReplayField[],
  hasChoice: boolean,
  hasSubmit: boolean
) {
  const moments: ReplayMoment[] = [];
  const blank = {
    optionIsChosen: false,
    submitIsPressed: false,
    isSubmitted: false,
  };

  fields.forEach((field, fieldIndex) => {
    if (!field.value) {
      return;
    }

    moments.push({
      ...blank,
      activeFieldIndex: fieldIndex,
      typedCharacterCount: 0,
      pauseInMilliseconds: FIELD_PAUSE_IN_MILLISECONDS,
    });

    if (field.kind === "menu") {
      moments.push({
        ...blank,
        activeFieldIndex: fieldIndex,
        typedCharacterCount: field.value.length,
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
        ...blank,
        activeFieldIndex: fieldIndex,
        typedCharacterCount: characterCount,
        pauseInMilliseconds:
          characterCount === field.value.length
            ? FIELD_PAUSE_IN_MILLISECONDS
            : CHARACTER_PAUSE_IN_MILLISECONDS,
      });
    }
  });

  const done = { activeFieldIndex: fields.length, typedCharacterCount: 0 };

  if (hasChoice) {
    moments.push({
      ...done,
      ...blank,
      optionIsChosen: true,
      pauseInMilliseconds: hasSubmit ? 700 : FINISHED_PAUSE_IN_MILLISECONDS,
    });
  }

  if (hasSubmit) {
    moments.push({
      ...done,
      optionIsChosen: hasChoice,
      submitIsPressed: false,
      isSubmitted: false,
      pauseInMilliseconds: 500,
    });
    moments.push({
      ...done,
      optionIsChosen: hasChoice,
      submitIsPressed: true,
      isSubmitted: false,
      pauseInMilliseconds: 260,
    });
    moments.push({
      ...done,
      optionIsChosen: hasChoice,
      submitIsPressed: false,
      isSubmitted: true,
      pauseInMilliseconds: FINISHED_PAUSE_IN_MILLISECONDS,
    });
  }

  if (moments.length === 0) {
    moments.push({
      ...done,
      ...blank,
      pauseInMilliseconds: FINISHED_PAUSE_IN_MILLISECONDS,
    });
  }

  return moments;
}

/** The filled form, as shown when nothing moves. */
function stillMoment(fieldCount: number): ReplayMoment {
  return {
    activeFieldIndex: fieldCount,
    typedCharacterCount: 0,
    optionIsChosen: true,
    submitIsPressed: false,
    isSubmitted: false,
    pauseInMilliseconds: 0,
  };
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
 * field takes focus and its value is typed, menus show their choice, an
 * option card may be chosen and the form may be sent, with a notice. It
 * rests, clears and plays again, a few times, then stays filled.
 *
 * It is a picture, not a form: hidden from assistive technology and not
 * focusable, so the composition around it carries the description. It fills
 * its positioned parent and scales with that parent's width: text is 16 px
 * when the parent is `referenceWidth` pixels wide. It plays only while on
 * screen, shows the filled form under reduced motion, and pauses with a
 * surrounding `MarketingMotionPauseProvider`.
 */
export function MarketingFormReplay({
  title,
  description,
  isTitleProminent = false,
  sections,
  choice,
  actions,
  referenceWidth,
  startDelayInMilliseconds = 0,
  className,
}: {
  title: string;
  description?: string;
  /** Sets the title large in the heading typeface, as a dialog's title. */
  isTitleProminent?: boolean;
  sections: readonly MarketingFormReplaySection[];
  choice?: MarketingFormReplayChoice;
  actions?: MarketingFormReplayActions;
  referenceWidth: number;
  /** Delay before the first play, to stagger several forms. */
  startDelayInMilliseconds?: number;
  className?: string;
}) {
  const fields = useMemo(
    () => sections.flatMap((section) => section.fields),
    [sections]
  );
  const moments = useMemo(
    () => buildReplayMoments(fields, Boolean(choice), Boolean(actions)),
    [fields, choice, actions]
  );
  const finalMomentIndex = moments.length - 1;
  const prefersReducedMotion = usePrefersReducedMotion();
  const sharedPause = useMarketingMotionPause();
  const isPaused = sharedPause?.isPaused ?? false;
  const containerReference = useRef<HTMLDivElement>(null);
  const [isOnScreen, setIsOnScreen] = useState(false);
  const [hasStarted, setHasStarted] = useState(startDelayInMilliseconds === 0);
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
  const canPlay =
    isOnScreen && !prefersReducedMotion && !isPaused && !isFinished;

  useEffect(() => {
    if (!canPlay || hasStarted) {
      return;
    }

    const timeout = window.setTimeout(
      () => setHasStarted(true),
      startDelayInMilliseconds
    );

    return () => window.clearTimeout(timeout);
  }, [canPlay, hasStarted, startDelayInMilliseconds]);

  useEffect(() => {
    if (!canPlay || !hasStarted) {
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
  }, [
    canPlay,
    hasStarted,
    momentIndex,
    finalMomentIndex,
    completedReplays,
    moments,
  ]);

  const moment =
    prefersReducedMotion || isFinished
      ? stillMoment(fields.length)
      : !hasStarted
        ? { ...stillMoment(-1), optionIsChosen: false }
        : (moments[momentIndex] ?? stillMoment(fields.length));
  let fieldCounter = 0;

  return (
    <div
      ref={containerReference}
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 select-none overflow-hidden bg-white text-left [container-type:inline-size]",
        className
      )}
    >
      <div
        className="flex h-full flex-col px-[1.25em] pt-[1em] leading-[1.3] text-foreground"
        style={{ fontSize: `${1600 / referenceWidth}cqw` }}
      >
        {isTitleProminent ? (
          <p className="font-serif text-[1.55em] leading-[1.15]">{title}</p>
        ) : (
          <p className="font-semibold">{title}</p>
        )}
        {description && (
          <p className="mt-[0.45em] text-[0.88em] text-muted-foreground">
            {description}
          </p>
        )}
        {sections.map((section, sectionIndex) => (
          <div
            key={section.heading ?? sectionIndex}
            className={sectionIndex === 0 ? "mt-[1em]" : "mt-[1.3em]"}
          >
            {section.heading && (
              <p className="mb-[0.6em] font-semibold">{section.heading}</p>
            )}
            <div
              className="grid gap-x-[1em] gap-y-[0.85em]"
              style={{
                gridTemplateColumns: `repeat(${section.columns}, minmax(0, 1fr))`,
              }}
            >
              {section.fields.map((field) => {
                const fieldIndex = fieldCounter;
                fieldCounter += 1;
                const isActive = fieldIndex === moment.activeFieldIndex;
                const shownValue =
                  fieldIndex < moment.activeFieldIndex
                    ? field.value
                    : isActive
                      ? field.value.slice(0, moment.typedCharacterCount)
                      : "";

                return (
                  <div
                    key={field.label}
                    className={cn(field.isFullWidth && "col-span-full")}
                  >
                    <p className="truncate text-[0.92em]">
                      {field.label}
                      {field.isRequired && (
                        <span className="text-destructive">*</span>
                      )}
                    </p>
                    <div
                      className={cn(
                        "mt-[0.45em] flex h-[2.6em] items-center rounded-[0.45em] border bg-white px-[0.85em] transition-[border-color,box-shadow] duration-200",
                        isActive
                          ? "border-primary ring-[0.2em] ring-primary/15"
                          : "border-border"
                      )}
                    >
                      <span
                        className={cn(
                          "flex-1 truncate text-[0.92em]",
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
          </div>
        ))}
        {choice && (
          <div className="mt-[1.3em]">
            <p className="text-[0.92em]">{choice.label}</p>
            <div
              className="mt-[0.45em] grid gap-x-[0.7em]"
              style={{
                gridTemplateColumns: `repeat(${choice.options.length}, minmax(0, 1fr))`,
              }}
            >
              {choice.options.map((option, optionIndex) => {
                const isChosen =
                  moment.optionIsChosen &&
                  optionIndex === choice.chosenOptionIndex;

                return (
                  <div
                    key={option.label}
                    className={cn(
                      "flex gap-[0.6em] rounded-[0.5em] border p-[0.8em] transition-colors duration-300",
                      isChosen ? "border-primary bg-primary/5" : "border-border"
                    )}
                  >
                    <span
                      className={cn(
                        "mt-[0.1em] flex size-[1.1em] shrink-0 items-center justify-center rounded-full border transition-colors duration-300",
                        isChosen ? "border-primary" : "border-border"
                      )}
                    >
                      <span
                        className={cn(
                          "size-[0.55em] rounded-full bg-primary transition-transform duration-300",
                          isChosen ? "scale-100" : "scale-0"
                        )}
                      />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[0.92em] font-medium">
                        {option.label}
                      </span>
                      <span className="mt-[0.25em] block text-[0.8em] leading-[1.3] text-muted-foreground">
                        {option.description}
                      </span>
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}
        {actions && (
          <div className="relative mt-auto flex items-center justify-end gap-[0.6em] border-t border-border py-[0.9em]">
            {actions.confirmation && (
              <p
                className={cn(
                  "absolute inset-x-0 bottom-[calc(100%+0.8em)] mx-auto w-fit rounded-full bg-foreground px-[1em] py-[0.45em] text-[0.85em] text-background shadow-lg transition-[opacity,transform] duration-300",
                  moment.isSubmitted
                    ? "translate-y-0 opacity-100"
                    : "translate-y-[0.6em] opacity-0"
                )}
              >
                {actions.confirmation}
              </p>
            )}
            {actions.cancelLabel && (
              <span className="rounded-full border border-border px-[1em] py-[0.5em] text-[0.88em] font-medium">
                {actions.cancelLabel}
              </span>
            )}
            <span
              className={cn(
                "rounded-full bg-primary px-[1.1em] py-[0.5em] text-[0.88em] font-medium text-primary-foreground transition-transform duration-150",
                moment.submitIsPressed && "scale-95 brightness-90"
              )}
            >
              {actions.submitLabel}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
