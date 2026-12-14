import type { ReactNode } from "react";
import {
  cva as createClassVariants,
  type VariantProps as VariantProperties,
} from "class-variance-authority";
import { cn } from "@okrenahealth/ui/lib/utilities";

const sectionHeadingVariants = createClassVariants("grid gap-4", {
  variants: {
    alignment: {
      /** Heading and introduction centred over the section. */
      center: "mx-auto max-w-[52rem] justify-items-center text-center",
      /** Heading on the left, introduction on the right from laptops up. */
      split:
        "lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-end lg:gap-16",
    },
    tone: {
      /** On light surfaces. */
      default:
        "[&_[data-slot=heading]]:text-ink [&_[data-slot=introduction]]:text-muted-foreground",
      /** On brand-coloured or dark surfaces. */
      inverse:
        "[&_[data-slot=heading]]:text-primary-foreground [&_[data-slot=introduction]]:text-primary-foreground/80",
    },
  },
  defaultVariants: {
    alignment: "center",
    tone: "default",
  },
});

/**
 * A section's heading in the heading font at the section step, with an
 * optional introduction in the lede step. Centred, or split with the heading
 * on the left. The heading is an `h2` unless `headingLevel` says otherwise.
 * Pass layout classes only, such as the space below it.
 */
export function MarketingSectionHeading({
  heading,
  introduction,
  headingIdentifier,
  headingLevel = 2,
  alignment,
  tone,
  introductionSize = "lede",
  introductionWidth = "default",
  className,
}: {
  heading: ReactNode;
  introduction?: ReactNode;
  /** For `aria-labelledby` on the section. */
  headingIdentifier?: string;
  headingLevel?: 2 | 3;
  /** `lede` (20 px, default) or `body` (18 px, as product pages set it). */
  introductionSize?: "lede" | "body";
  /** `narrow` holds the introduction to 472 px, as some Figma sections do. */
  introductionWidth?: "default" | "narrow";
  className?: string;
} & VariantProperties<typeof sectionHeadingVariants>) {
  const HeadingElement = headingLevel === 3 ? "h3" : "h2";
  return (
    <div className={cn(sectionHeadingVariants({ alignment, tone }), className)}>
      <HeadingElement
        id={headingIdentifier}
        data-slot="heading"
        className="text-balance text-section font-bold"
      >
        {heading}
      </HeadingElement>
      {introduction ? (
        <p
          data-slot="introduction"
          className={cn(
            "text-pretty",
            introductionWidth === "narrow" ? "max-w-[472px]" : "max-w-[60ch]",
            introductionSize === "body" ? "text-body" : "text-lede",
            alignment === "split" && "lg:justify-self-end"
          )}
        >
          {introduction}
        </p>
      ) : null}
    </div>
  );
}
