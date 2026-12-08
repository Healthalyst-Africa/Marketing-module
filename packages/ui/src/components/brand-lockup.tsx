import type { ReactNode } from "react";
import {
  cva as createClassVariants,
  type VariantProps as VariantProperties,
} from "class-variance-authority";
import { cn } from "@okrenahealth/ui/lib/utilities";

const brandLockupVariants = createClassVariants(
  "inline-flex shrink-0 items-center font-sans font-bold leading-none tracking-[-0.035em]",
  {
    variants: {
      size: {
        /** Headers: a 32 px mark. */
        default: "gap-1.5 text-[1.3125rem] [&_[data-slot=brand-mark]]:size-8",
        /** Footers and holding pages: a 56 px mark. */
        large:
          "gap-2.5 text-[2.25rem] [&_[data-slot=brand-mark]]:size-14 max-sm:text-[1.75rem] max-sm:[&_[data-slot=brand-mark]]:size-11",
        /** The mark alone at the centre of a diagram. */
        hub: "[&_[data-slot=brand-mark]]:size-16",
      },
      tone: {
        /** Brand-colour name on light surfaces. */
        default: "text-primary",
        /** Light name on brand-coloured or dark surfaces. */
        inverse: "text-primary-foreground",
      },
    },
    defaultVariants: {
      size: "default",
      tone: "default",
    },
  }
);

export type BrandLockupProperties = VariantProperties<
  typeof brandLockupVariants
> & {
  /** The artwork of the mark, drawn to fill its box. */
  mark: ReactNode;
  /** The name as it is set beside the mark, such as a lower-case wordmark. */
  name?: string;
  /** How assistive technology announces the brand. */
  accessibleName: string;
  className?: string;
};

/**
 * A logo: the brand's mark, optionally followed by its name set as live text.
 * It is announced once, by `accessibleName`, and the parts inside are hidden
 * from assistive technology. Leave out `name` to show the mark alone. Pass
 * layout classes only; choose appearance with `size` and `tone`.
 */
export function BrandLockup({
  mark,
  name,
  accessibleName,
  size,
  tone,
  className,
}: BrandLockupProperties) {
  return (
    <span
      role="img"
      aria-label={accessibleName}
      className={cn(brandLockupVariants({ size, tone }), className)}
    >
      <span
        data-slot="brand-mark"
        aria-hidden="true"
        className="inline-flex shrink-0 [&>svg]:size-full"
      >
        {mark}
      </span>
      {name ? <span aria-hidden="true">{name}</span> : null}
    </span>
  );
}
