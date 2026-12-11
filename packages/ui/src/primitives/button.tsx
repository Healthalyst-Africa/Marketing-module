"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import {
  cva as createClassVariants,
  type VariantProps as VariantProperties,
} from "class-variance-authority";
import { cn } from "@okrenahealth/ui/lib/utilities";

/**
 * Button styles. Compositions do not render `Button` directly: use
 * `ActionButton` for actions and `ActionLink` for navigation that should look
 * like a button. Both pass these variants through unchanged.
 */
const buttonVariants = createClassVariants(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-[color,background-color,border-color,box-shadow] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 aria-busy:opacity-80 motion-reduce:transition-none [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        /** No visual styling, for branded wrappers that supply their own. */
        unstyled: "",
        /** The primary action: brand fill. */
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        /**
         * The primary action on a brand-coloured field, such as the hero: an
         * accent fill with brand-colour text.
         */
        accent:
          "bg-accent text-accent-foreground hover:bg-accent/90 focus-visible:ring-primary-foreground focus-visible:ring-offset-primary",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        /** A secondary action: control outline on the working surface. */
        outline:
          "border border-input bg-card text-foreground hover:bg-secondary hover:text-secondary-foreground",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        /**
         * A control floating over the page: brand fill and a soft shadow that
         * lifts it off whatever it passes over.
         */
        floating:
          "bg-primary text-primary-foreground shadow-[0_2px_4px_rgba(15,23,20,0.08),0_8px_20px_rgba(15,23,20,0.14)] hover:bg-primary/90",
        ghost: "hover:bg-secondary hover:text-secondary-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        /** The primary action on a brand-coloured field: inverted fill. */
        inverse:
          "bg-primary-foreground text-primary hover:bg-primary-foreground/90 focus-visible:ring-primary-foreground focus-visible:ring-offset-primary",
        /** A quiet control on a brand-coloured field, such as pausing decoration. */
        inverseGhost:
          "bg-transparent text-primary-foreground/70 hover:bg-primary-foreground/10 hover:text-primary-foreground focus-visible:ring-primary-foreground focus-visible:ring-offset-primary",
        /** A secondary action on a brand-coloured field. */
        inverseOutline:
          "border border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 focus-visible:ring-primary-foreground focus-visible:ring-offset-primary",
        /**
         * A secondary action on a brand-coloured field shown as text alone,
         * such as the hero's Explore Products; a soft fill on hover.
         */
        inverseText:
          "bg-transparent text-primary-foreground hover:bg-primary-foreground/10 focus-visible:ring-primary-foreground focus-visible:ring-offset-primary",
      },
      size: {
        unstyled: "",
        /** 48 px tall with 24 px sides, as every button in the Figma design. */
        default: "h-12 px-6 text-label",
        /** For dense controls inside other components, never a page's main action. */
        small: "h-9 px-4 text-sm",
        large: "h-12 px-6 text-label",
        extraLarge: "h-14 px-8 text-base",
        /** A compact icon control inside a field, such as a send button. */
        smallIcon: "size-8",
        icon: "size-10",
        largeIcon: "size-11 [&_svg]:size-5",
        /** A prominent floating icon control, such as a chat link. */
        extraLargeIcon: "size-14 [&_svg]:size-7",
      },
      shape: {
        /** Buttons are pills throughout the website. */
        default: "rounded-full",
        pill: "rounded-full",
        /** For a control set inside a field, matching the field's corners. */
        field: "rounded-field",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
      shape: "default",
    },
  }
);

export interface ButtonProperties
  extends
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProperties<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProperties>(
  (
    { asChild = false, className, variant, size, shape, ...properties },
    elementReference
  ) => {
    const Component = asChild ? Slot : "button";

    return (
      <Component
        ref={elementReference}
        className={cn(buttonVariants({ variant, size, shape }), className)}
        {...properties}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
