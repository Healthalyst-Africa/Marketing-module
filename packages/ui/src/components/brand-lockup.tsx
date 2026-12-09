import type { ReactNode } from "react";
import {
  cva as createClassVariants,
  type VariantProps as VariantProperties,
} from "class-variance-authority";
import { cn } from "@okrenahealth/ui/lib/utilities";

const brandLockupVariants = createClassVariants(
  "inline-flex shrink-0 whitespace-nowrap font-sans font-bold leading-none tracking-[-0.02em]",
  {
    variants: {
      size: {
        /** Headers. */
        default: "text-[1.3125rem]",
        /** Footers and holding pages. */
        large: "text-[1.75rem] sm:text-[2.25rem]",
        /** The mark alone at the centre of a diagram: 64 px. */
        hub: "[&_[data-slot=brand-mark]]:size-16",
      },
      markPlacement: {
        /** The mark stands before the name. */
        beside: "items-center",
        /**
         * The mark is the name's first letter: it sits on the text's baseline,
         * sized from the text, and the name continues from it.
         */
        initial:
          "items-baseline [&_[data-slot=brand-mark]]:-mr-[0.1em] [&_[data-slot=brand-mark]]:size-[1.25em] [&_[data-slot=brand-mark]]:translate-y-[0.06em]",
        /**
         * The artwork is a designer's logo file that already holds the name:
         * it keeps its own proportions at the size's height.
         */
        artwork: "items-center [&_[data-slot=brand-mark]>img]:!w-auto",
      },
      tone: {
        /** Brand-colour name on light surfaces. */
        default: "text-primary",
        /** Light name on brand-coloured or dark surfaces. */
        inverse: "text-primary-foreground",
      },
    },
    compoundVariants: [
      {
        size: "default",
        markPlacement: "artwork",
        className: "[&_[data-slot=brand-mark]]:h-9",
      },
      {
        size: "large",
        markPlacement: "artwork",
        className:
          "[&_[data-slot=brand-mark]]:h-11 sm:[&_[data-slot=brand-mark]]:h-14",
      },
      {
        size: "default",
        markPlacement: "beside",
        className: "gap-1.5 [&_[data-slot=brand-mark]]:size-8",
      },
      {
        size: "large",
        markPlacement: "beside",
        className:
          "gap-2.5 [&_[data-slot=brand-mark]]:size-11 sm:[&_[data-slot=brand-mark]]:size-14",
      },
    ],
    defaultVariants: {
      size: "default",
      markPlacement: "beside",
      tone: "default",
    },
  }
);

export type BrandLockupProperties = VariantProperties<
  typeof brandLockupVariants
> & {
  /** The artwork of the mark (an `svg` or `img`), drawn to fill its box. */
  mark: ReactNode;
  /**
   * The text set after the mark. With `markPlacement="initial"` it is the
   * name without its first letter, which the mark draws.
   */
  name?: string;
  /** How assistive technology announces the brand. */
  accessibleName: string;
  className?: string;
};

/**
 * A logo: the brand's mark, optionally followed by its name set as live text.
 * It is announced once, by `accessibleName`, and the parts inside are hidden
 * from assistive technology. Leave out `name` to show the mark alone. Pass
 * layout classes only; choose appearance with `size`, `markPlacement` and
 * `tone`.
 */
export function BrandLockup({
  mark,
  name,
  accessibleName,
  size,
  markPlacement,
  tone,
  className,
}: BrandLockupProperties) {
  return (
    <span
      role="img"
      aria-label={accessibleName}
      className={cn(
        brandLockupVariants({ size, markPlacement, tone }),
        className
      )}
    >
      <span
        data-slot="brand-mark"
        aria-hidden="true"
        className="inline-flex shrink-0 [&>img]:size-full [&>img]:object-contain [&>svg]:size-full"
      >
        {mark}
      </span>
      {name ? <span aria-hidden="true">{name}</span> : null}
    </span>
  );
}
