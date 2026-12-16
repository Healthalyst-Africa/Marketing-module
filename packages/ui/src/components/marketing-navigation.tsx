"use client";

import {
  cloneElement,
  useEffect,
  useState,
  type ReactElement,
  type ReactNode,
} from "react";
import {
  ArrowRightIcon,
  MenuIcon,
  NigeriaFlagIcon,
  PhoneIcon,
} from "@okrenahealth/icons";
import { ActionButton } from "@okrenahealth/ui/components/action-button";
import {
  ActionLink,
  type ActionLinkElement,
} from "@okrenahealth/ui/components/action-link";
import { MarketingContainer } from "@okrenahealth/ui/components/marketing-section";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@okrenahealth/ui/primitives/navigation-menu";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@okrenahealth/ui/primitives/sheet";
import { cn } from "@okrenahealth/ui/lib/utilities";
import { MarketingIconBadge } from "@okrenahealth/ui/components/marketing-icon-badge";

/** A destination in the header's dropdown, shown with a one-line description. */
export interface MarketingMenuItem {
  title: string;
  description: string;
  /** Optional icon, shown in a thin ring beside the title. */
  icon?: ReactNode;
  /**
   * Optional illustration from `@okrenahealth/ui/illustrations`, shown at
   * 48 px beside the title in place of the icon.
   */
  illustration?: ReactNode;
  /** A link element without children; the menu supplies the visible content. */
  link: ReactElement<{ children?: ReactNode; className?: string }>;
}

/**
 * The menu's columns for three or four groups: one for each group and, with a
 * feature, a fixed one for its photograph. Written out so Tailwind finds them.
 */
const GROUP_COLUMNS: Record<number, string> = {
  3: "grid-cols-3",
  4: "grid-cols-4",
};
const FEATURE_COLUMNS: Record<number, string> = {
  3: "grid-cols-[repeat(3,minmax(0,1fr))_240px]",
  4: "grid-cols-[repeat(4,minmax(0,1fr))_200px]",
};

/**
 * The picture beside a menu item: its illustration, or else its ringed icon.
 * Items highlight with the illustration disc's colour, so the disc turns to
 * the card colour while its item is hovered or focused.
 */
function MenuItemPicture({ item }: { item: MarketingMenuItem }) {
  if (item.illustration) {
    return (
      <span
        aria-hidden="true"
        className="block size-12 shrink-0 group-hover/item:[--illustration-base:hsl(var(--card))] group-focus/item:[--illustration-base:hsl(var(--card))]"
      >
        {item.illustration}
      </span>
    );
  }

  return item.icon ? (
    <MarketingIconBadge icon={item.icon} size="small" />
  ) : null;
}

/** A labelled column of destinations in the dropdown. */
export interface MarketingMenuGroup {
  label: string;
  items: readonly MarketingMenuItem[];
}

/**
 * The header's dropdown: a heading, labelled columns of destinations and an
 * optional feature beside them (a photograph, a sentence and a link).
 */
export interface MarketingMenu {
  label: string;
  heading?: string;
  groups: readonly MarketingMenuGroup[];
  feature?: {
    /** A photograph that fills its frame. */
    photograph: ReactNode;
    description: string;
    /** A link element whose text names where it goes. */
    link: ReactElement<{ className?: string; children?: ReactNode }>;
  };
}

/**
 * `brand` starts in the primary colour so the header reads as part of a
 * brand-coloured page header beneath it, then turns into the light header
 * once the visitor scrolls. `default` is always light.
 */
export type MarketingNavigationTone = "default" | "brand";

/** Pixels scrolled before the header gains its shadow (and a brand-toned one turns light). */
const SCROLL_THRESHOLD = 8;

function useHasScrolled(): boolean {
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    const updateScrollState = () =>
      setHasScrolled(window.scrollY > SCROLL_THRESHOLD);

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });

    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  return hasScrolled;
}

export function MarketingNavigation({
  brand,
  menu,
  navigationLinks,
  primaryAction,
  secondaryAction,
  phoneLink,
  tone = "default",
}: {
  brand: ReactElement;
  menu: MarketingMenu;
  /** Plain links after the dropdown; mark the current page with `aria-current="page"`. */
  navigationLinks: readonly { label: string; link: ReactElement }[];
  /** The main call to action, such as a link to register. */
  primaryAction: ActionLinkElement;
  /** An optional quieter action beside it, such as a link to sign in. */
  secondaryAction?: ActionLinkElement;
  /**
   * An optional `tel:` link whose text is the number. It sits before the
   * actions with the Nigerian flag and a phone icon from tablets up. On
   * phones it is left out of the bar and shown in the menu instead.
   */
  phoneLink?: ReactElement<{ className?: string; children?: ReactNode }>;
  tone?: MarketingNavigationTone;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const hasScrolled = useHasScrolled();
  const isInverse = tone === "brand" && !hasScrolled;
  const barTone = isInverse ? "inverse" : "default";

  return (
    <header
      data-inverse={isInverse ? "" : undefined}
      className={cn(
        "group/header sticky top-0 z-40 transition-[background-color,box-shadow] duration-200 motion-reduce:transition-none",
        isInverse
          ? "bg-primary text-primary-foreground"
          : "bg-card text-foreground",
        !isInverse &&
          (hasScrolled
            ? "shadow-header"
            : "shadow-[0_1px_0_hsl(var(--border))]")
      )}
    >
      <a
        href="#main-content"
        className="sr-only fixed left-5 top-5 z-50 rounded-md bg-primary px-5 py-3 text-primary-foreground focus:not-sr-only"
      >
        Skip to content
      </a>
      {/* The header is the dropdown's positioned ancestor, so the panel spans the screen. */}
      {/* The bar spans the whole screen width, with the page margins at the
          edges, so the logo and the actions sit at the screen's sides. */}
      <MarketingContainer className="flex h-[var(--site-header-height)] max-w-none items-center gap-6 md:px-8 xl:px-12">
        {brand}
        <NavigationMenu
          aria-label="Main navigation"
          className="hidden flex-none lg:ml-6 lg:flex"
          delayDuration={150}
          viewportPlacement="screen"
        >
          <NavigationMenuList className="gap-1 space-x-0">
            <NavigationMenuItem>
              <NavigationMenuTrigger tone={barTone}>
                {menu.label}
              </NavigationMenuTrigger>
              <NavigationMenuContent switchMotion="none" className="md:w-full">
                <MarketingContainer className="max-w-none py-8 md:px-8 xl:px-12">
                  {menu.heading && (
                    <p className="text-lg font-semibold tracking-[-0.01em] text-foreground">
                      {menu.heading}
                    </p>
                  )}
                  <div
                    className={cn(
                      "grid gap-x-6",
                      menu.heading && "mt-10",
                      menu.feature
                        ? FEATURE_COLUMNS[menu.groups.length]
                        : GROUP_COLUMNS[menu.groups.length]
                    )}
                  >
                    {menu.groups.map((group) => (
                      <div key={group.label}>
                        <p className="px-3 text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                          {group.label}
                        </p>
                        <ul className="mt-3 flex flex-col gap-1">
                          {group.items.map((item) => (
                            <li key={item.title}>
                              <NavigationMenuLink
                                asChild
                                className="group/item flex items-start gap-3 rounded-[8px] px-3 py-3 text-foreground transition-colors duration-150 hover:bg-secondary focus:bg-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none"
                              >
                                {cloneElement(item.link, {
                                  children: (
                                    <>
                                      <MenuItemPicture item={item} />
                                      <span className="flex flex-col">
                                        <span className="block text-[15px] font-semibold leading-snug text-foreground">
                                          {item.title}
                                        </span>
                                        <span className="mt-1 block text-[13px] leading-relaxed text-muted-foreground">
                                          {item.description}
                                        </span>
                                      </span>
                                    </>
                                  ),
                                })}
                              </NavigationMenuLink>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                    {menu.feature && (
                      <div>
                        <div
                          aria-hidden="true"
                          className="relative aspect-[4/3] overflow-hidden rounded-xl bg-muted"
                        >
                          {menu.feature.photograph}
                        </div>
                        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                          {menu.feature.description}
                        </p>
                        <div className="mt-2">
                          <NavigationMenuLink
                            asChild
                            className="group/action inline-flex min-h-11 items-center gap-2 rounded-sm text-[15px] font-semibold text-foreground underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                          >
                            {cloneElement(menu.feature.link, {
                              children: (
                                <>
                                  {menu.feature.link.props.children}
                                  <ArrowRightIcon
                                    aria-hidden="true"
                                    className="size-4 text-accent transition-transform duration-200 group-hover/action:translate-x-0.5 motion-reduce:transition-none"
                                  />
                                </>
                              ),
                            })}
                          </NavigationMenuLink>
                        </div>
                      </div>
                    )}
                  </div>
                </MarketingContainer>
              </NavigationMenuContent>
            </NavigationMenuItem>
            {navigationLinks.map((navigationLink) => (
              <NavigationMenuItem key={navigationLink.label}>
                <NavigationMenuLink
                  asChild
                  className={navigationMenuTriggerStyle({ tone: barTone })}
                >
                  {navigationLink.link}
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>
        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          {phoneLink &&
            cloneElement(phoneLink, {
              className: cn(
                "hidden min-h-11 min-w-11 md:inline-flex items-center justify-center gap-2 rounded-full px-0 text-[15px] font-semibold tracking-[-0.01em] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none md:px-2",
                isInverse ? "hover:bg-white/10" : "hover:bg-secondary",
                phoneLink.props.className
              ),
              children: (
                <>
                  <NigeriaFlagIcon
                    aria-hidden="true"
                    className="h-auto w-5 shrink-0"
                  />
                  <PhoneIcon aria-hidden="true" className="size-[18px]" />
                  <span className="sr-only md:not-sr-only">
                    {phoneLink.props.children}
                  </span>
                </>
              ),
            })}
          {secondaryAction && (
            <ActionLink
              variant={isInverse ? "inverseOutline" : "outline"}
              size="large"
              shape="pill"
              className="hidden sm:inline-flex"
            >
              {secondaryAction}
            </ActionLink>
          )}
          <ActionLink
            variant={isInverse ? "inverse" : "default"}
            shape="pill"
            className="hidden sm:inline-flex"
          >
            {primaryAction}
          </ActionLink>
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <SheetTrigger asChild>
              <ActionButton
                type="button"
                variant={isInverse ? "inverseOutline" : "outline"}
                size="largeIcon"
                shape="pill"
                className="lg:hidden"
                aria-label="Open navigation"
              >
                <MenuIcon aria-hidden="true" />
              </ActionButton>
            </SheetTrigger>
            <SheetContent className="flex w-[min(100%,420px)] flex-col gap-8 overflow-y-auto bg-card px-6 py-10 text-foreground">
              <SheetHeader className="text-left">
                <SheetTitle className="text-card-title font-bold">
                  Menu
                </SheetTitle>
                <SheetDescription className="sr-only">
                  Choose a page or a solution.
                </SheetDescription>
              </SheetHeader>
              <nav aria-label="Mobile navigation" className="flex flex-col">
                <h2 className="pb-2 text-sm font-semibold text-muted-foreground">
                  {menu.label}
                </h2>
                {menu.groups.map((group) => (
                  <div key={group.label} className="pb-4">
                    <h3 className="pt-2 text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">
                      {group.label}
                    </h3>
                    <ul className="flex flex-col">
                      {group.items.map((item) => (
                        <li key={item.title}>
                          {cloneElement(item.link, {
                            className:
                              "group/item flex items-start gap-4 rounded-lg px-3 py-3 -mx-3 transition-colors duration-150 hover:bg-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                            children: (
                              <>
                                <MenuItemPicture item={item} />
                                <span className="flex flex-col">
                                  <span className="block text-[15px] font-semibold leading-snug text-foreground">
                                    {item.title}
                                  </span>
                                  <span className="mt-1 block text-[13px] leading-relaxed text-muted-foreground">
                                    {item.description}
                                  </span>
                                </span>
                              </>
                            ),
                            onClickCapture: () => setMenuOpen(false),
                          } as { className: string; children: ReactNode })}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
                <ul className="flex flex-col pt-2">
                  {navigationLinks.map((navigationLink) => (
                    <li key={navigationLink.label}>
                      {cloneElement(
                        navigationLink.link as ReactElement<{
                          className?: string;
                        }>,
                        {
                          className:
                            "flex min-h-12 items-center rounded-lg px-3 -mx-3 text-base font-medium transition-colors duration-150 hover:bg-secondary focus:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                          onClickCapture: () => setMenuOpen(false),
                        } as { className: string }
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="mt-auto flex shrink-0 flex-col gap-3">
                {phoneLink &&
                  cloneElement(phoneLink, {
                    className: cn(
                      "flex min-h-12 items-center justify-center gap-2 rounded-full text-base font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      phoneLink.props.className
                    ),
                    children: (
                      <>
                        <NigeriaFlagIcon
                          aria-hidden="true"
                          className="h-auto w-5 shrink-0"
                        />
                        <PhoneIcon aria-hidden="true" className="size-[18px]" />
                        {phoneLink.props.children}
                      </>
                    ),
                  })}
                <ActionLink
                  size="extraLarge"
                  shape="pill"
                  onClick={() => setMenuOpen(false)}
                >
                  {primaryAction}
                </ActionLink>
                {secondaryAction && (
                  <ActionLink
                    variant="outline"
                    size="extraLarge"
                    shape="pill"
                    onClick={() => setMenuOpen(false)}
                  >
                    {secondaryAction}
                  </ActionLink>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </MarketingContainer>
    </header>
  );
}
