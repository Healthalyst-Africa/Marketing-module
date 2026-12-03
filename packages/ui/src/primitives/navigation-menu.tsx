"use client";

import * as React from "react";
import * as NavigationMenuPrimitive from "@radix-ui/react-navigation-menu";
import {
  cva as createClassVariants,
  type VariantProps as VariantProperties,
} from "class-variance-authority";
import { ChevronDownIcon } from "@okrenahealth/icons";

import { cn } from "@okrenahealth/ui/lib/utilities";

/**
 * `viewportPlacement`: `trigger` (default) opens the panel under the menu;
 * `container` spans the nearest positioned ancestor, such as a header's
 * container, and centres the panel in it, for wide menus; `screen` spans the
 * nearest positioned ancestor edge to edge, such as a full-width header, as
 * a flush panel under it. Its content should fill the width (`md:w-full`).
 */
type NavigationMenuViewportPlacement = "trigger" | "container" | "screen";

const NavigationMenu = React.forwardRef<
  React.ElementRef<typeof NavigationMenuPrimitive.Root>,
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Root> & {
    viewportPlacement?: NavigationMenuViewportPlacement;
  }
>(
  (
    { className, children, viewportPlacement = "trigger", ...properties },
    elementReference
  ) => (
    <NavigationMenuPrimitive.Root
      ref={elementReference}
      className={cn(
        "z-10 flex max-w-max flex-1 items-center justify-center",
        viewportPlacement === "trigger" && "relative",
        className
      )}
      {...properties}
    >
      {children}
      <NavigationMenuViewport placement={viewportPlacement} />
    </NavigationMenuPrimitive.Root>
  )
);
NavigationMenu.displayName = NavigationMenuPrimitive.Root.displayName;

const NavigationMenuList = React.forwardRef<
  React.ElementRef<typeof NavigationMenuPrimitive.List>,
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.List>
>(({ className, ...properties }, elementReference) => (
  <NavigationMenuPrimitive.List
    ref={elementReference}
    className={cn(
      "group flex flex-1 list-none items-center justify-center space-x-1",
      className
    )}
    {...properties}
  />
));
NavigationMenuList.displayName = NavigationMenuPrimitive.List.displayName;

const NavigationMenuItem = NavigationMenuPrimitive.Item;

/**
 * Shared look of top-level menu triggers and plain links in the same bar. Pass
 * it to `NavigationMenuLink` as `className` for links. `inverse` is for a bar
 * on a brand-coloured field.
 */
const navigationMenuTriggerStyle = createClassVariants(
  "group inline-flex h-10 w-max items-center justify-center rounded-full bg-transparent px-4 text-[15px] font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 motion-reduce:transition-none",
  {
    variants: {
      tone: {
        default:
          "text-foreground hover:bg-secondary hover:text-primary focus:bg-secondary focus:text-primary data-[state=open]:bg-secondary data-[state=open]:text-primary",
        inverse:
          "text-primary-foreground hover:bg-primary-foreground/10 focus:bg-primary-foreground/10 focus-visible:ring-primary-foreground data-[state=open]:bg-primary-foreground/10",
      },
    },
    defaultVariants: {
      tone: "default",
    },
  }
);

const NavigationMenuTrigger = React.forwardRef<
  React.ElementRef<typeof NavigationMenuPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Trigger> &
    VariantProperties<typeof navigationMenuTriggerStyle>
>(({ className, children, tone, ...properties }, elementReference) => (
  <NavigationMenuPrimitive.Trigger
    ref={elementReference}
    className={cn(navigationMenuTriggerStyle({ tone }), "group", className)}
    {...properties}
  >
    {children}{" "}
    <ChevronDownIcon
      className="relative top-[1px] ml-1 size-3 transition-transform duration-200 group-data-[state=open]:rotate-180 motion-reduce:transition-none"
      aria-hidden="true"
    />
  </NavigationMenuPrimitive.Trigger>
));
NavigationMenuTrigger.displayName = NavigationMenuPrimitive.Trigger.displayName;

/**
 * `switchMotion`: `slide` (default) fades and slides content sideways when
 * the visitor moves between menus; `none` keeps it still, for panels whose
 * only movement is the viewport's height.
 */
const NavigationMenuContent = React.forwardRef<
  React.ElementRef<typeof NavigationMenuPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Content> & {
    switchMotion?: "slide" | "none";
  }
>(({ className, switchMotion = "slide", ...properties }, elementReference) => (
  <NavigationMenuPrimitive.Content
    ref={elementReference}
    className={cn(
      "left-0 top-0 w-full md:absolute md:w-auto",
      switchMotion === "slide" &&
        "data-[motion^=from-]:animate-in data-[motion^=to-]:animate-out data-[motion^=from-]:fade-in data-[motion^=to-]:fade-out data-[motion=from-end]:slide-in-from-right-52 data-[motion=from-start]:slide-in-from-left-52 data-[motion=to-end]:slide-out-to-right-52 data-[motion=to-start]:slide-out-to-left-52",
      className
    )}
    {...properties}
  />
));
NavigationMenuContent.displayName = NavigationMenuPrimitive.Content.displayName;

const NavigationMenuLink = NavigationMenuPrimitive.Link;

const NavigationMenuViewport = React.forwardRef<
  React.ElementRef<typeof NavigationMenuPrimitive.Viewport>,
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Viewport> & {
    placement?: NavigationMenuViewportPlacement;
  }
>(({ className, placement = "trigger", ...properties }, elementReference) => (
  <div
    className={cn(
      "absolute top-full flex justify-center",
      placement === "trigger" ? "left-0" : "inset-x-0"
    )}
  >
    <NavigationMenuPrimitive.Viewport
      className={cn(
        "relative h-[var(--radix-navigation-menu-viewport-height)] w-full overflow-hidden border bg-popover text-popover-foreground",
        placement === "screen"
          ? // Only the height moves: down from the header to open, back up to close.
            "border-x-0 shadow-md data-[state=open]:animate-[navigation-menu-roll-down_320ms_cubic-bezier(0.22,1,0.36,1)] data-[state=closed]:animate-[navigation-menu-roll-up_260ms_cubic-bezier(0.4,0,0.2,1)] motion-reduce:animate-none md:w-full"
          : "origin-top-center mt-1.5 rounded-xl shadow data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-90 md:w-[var(--radix-navigation-menu-viewport-width)]",
        className
      )}
      ref={elementReference}
      {...properties}
    />
  </div>
));
NavigationMenuViewport.displayName =
  NavigationMenuPrimitive.Viewport.displayName;

const NavigationMenuIndicator = React.forwardRef<
  React.ElementRef<typeof NavigationMenuPrimitive.Indicator>,
  React.ComponentPropsWithoutRef<typeof NavigationMenuPrimitive.Indicator>
>(({ className, ...properties }, elementReference) => (
  <NavigationMenuPrimitive.Indicator
    ref={elementReference}
    className={cn(
      "top-full z-[1] flex h-1.5 items-end justify-center overflow-hidden data-[state=visible]:animate-in data-[state=hidden]:animate-out data-[state=hidden]:fade-out data-[state=visible]:fade-in",
      className
    )}
    {...properties}
  >
    <div className="relative top-[60%] h-2 w-2 rotate-45 rounded-tl-sm bg-border shadow-md" />
  </NavigationMenuPrimitive.Indicator>
));
NavigationMenuIndicator.displayName =
  NavigationMenuPrimitive.Indicator.displayName;

export {
  navigationMenuTriggerStyle,
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuContent,
  NavigationMenuTrigger,
  NavigationMenuLink,
  NavigationMenuIndicator,
  NavigationMenuViewport,
};
