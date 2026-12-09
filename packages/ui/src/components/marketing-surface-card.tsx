import { cloneElement, type ReactElement, type ReactNode } from "react";
import {
  cva as createClassVariants,
  type VariantProps as VariantProperties,
} from "class-variance-authority";
import { cn } from "@okrenahealth/ui/lib/utilities";

export const surfaceCardVariants = createClassVariants(
  "relative block border transition-[box-shadow,transform] duration-200 motion-reduce:transition-none",
  {
    variants: {
      surface: {
        /** White, lifted off the page with the raised shadow. */
        raised: "border-transparent bg-card shadow-raised",
        /** White with a 1 px edge and no shadow. */
        flat: "border-border bg-card",
        /** The quiet panel fill with a 1 px edge. */
        panel: "border-border bg-secondary",
      },
      corners: {
        default: "rounded-card",
        large: "rounded-card-large",
      },
    },
    defaultVariants: {
      surface: "raised",
      corners: "default",
    },
  }
);

/** Hover and keyboard focus lift a linked card 4 px onto the floating shadow. */
export const LINKED_SURFACE_CLASSES =
  "hover:-translate-y-1 hover:shadow-floating focus-visible:-translate-y-1 focus-visible:shadow-floating focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 motion-reduce:hover:translate-y-0 motion-reduce:focus-visible:translate-y-0";

/**
 * A card: a surface that holds one item. Give it `link`, such as a Next.js
 * `Link`, and the whole card becomes that link and lifts on hover and focus;
 * the link's own children are replaced by the card's. Pass layout classes
 * only.
 */
export function MarketingSurfaceCard({
  children,
  link,
  surface,
  corners,
  className,
}: {
  children: ReactNode;
  link?: ReactElement<{ className?: string; children?: ReactNode }>;
  className?: string;
} & VariantProperties<typeof surfaceCardVariants>) {
  const classes = cn(surfaceCardVariants({ surface, corners }), className);
  if (link) {
    return cloneElement(link, {
      className: cn(classes, LINKED_SURFACE_CLASSES, link.props.className),
      children,
    });
  }
  return <div className={classes}>{children}</div>;
}
