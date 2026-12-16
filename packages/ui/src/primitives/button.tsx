"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import type { VariantProps as VariantProperties } from "class-variance-authority";
import { buttonVariants } from "@okrenahealth/ui/lib/button-variants";
import { cn } from "@okrenahealth/ui/lib/utilities";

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
