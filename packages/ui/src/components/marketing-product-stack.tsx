import {
  cloneElement,
  type CSSProperties,
  type ReactElement,
  type ReactNode,
} from "react";
import { ArrowRightIcon } from "@okrenahealth/icons";
import { ActionLink } from "@okrenahealth/ui/components/action-link";
import { MarketingCheckList } from "@okrenahealth/ui/components/marketing-check-list";
import { cn } from "@okrenahealth/ui/lib/utilities";
import { StackHeightTracker } from "@okrenahealth/ui/components/marketing-product-stack/stack-height-tracker";
import { CrossPatternIllustration } from "@okrenahealth/ui/illustrations/cross-pattern-illustration";

/** One product as a card: photo, name, summary, features and a link. */
export interface MarketingProduct {
  name: string;
  /** The card's `id`, so links can open this card directly. */
  identifier?: string;
  summary: string;
  /** Three to five short features, each a phrase. */
  features: readonly string[];
  /**
   * A photograph of the product in use, such as a Next.js `Image` with
   * `fill`. It covers the card's media half and is cropped to fit, so keep
   * the subject near the centre. Give it alternative text that adds to the
   * card, or empty text if it only sets the scene.
   */
  image: ReactNode;
  /**
   * Where "Explore" goes, such as a Next.js `Link` whose text names the
   * product ("Explore DentalFlow"). An arrow is added after the text.
   */
  exploreLink: ReactElement<{ children?: ReactNode }>;
}

/** How far each card sits below the one before while the stack holds. */
const STACK_STEP_IN_PIXELS = 16;

function MarketingProductCard({
  product,
  featuresLabel,
  isLast,
}: {
  product: MarketingProduct;
  featuresLabel: string;
  /** The last card keeps the full shadow, which then belongs to the stack. */
  isLast: boolean;
}) {
  return (
    <article
      className={cn(
        "grid overflow-hidden rounded-card-large border border-border bg-card shadow-raised lg:min-h-[26rem] lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] motion-reduce:shadow-raised",
        // While stacked, full shadows on every card would pile up into a
        // dark halo; only the top card casts one.
        isLast ? "shadow-raised" : "shadow-stacked"
      )}
    >
      <div className="relative isolate flex flex-col overflow-hidden bg-secondary p-6 sm:p-8 lg:p-10">
        {/* The closing band's faint crosses, in the brand green, behind the text. */}
        <CrossPatternIllustration className="-z-10 text-primary" />
        <h3 className="font-sans text-card-title font-semibold tracking-[-0.01em] text-ink">
          {product.name}
        </h3>
        <p className="mt-3 max-w-[60ch] text-body text-muted-foreground">
          {product.summary}
        </p>
        <h4 className="mt-6 text-body font-semibold text-ink">
          {featuresLabel}
        </h4>
        <MarketingCheckList
          items={product.features}
          size="small"
          className="mt-3"
        />
        <div className="mt-8 lg:mt-auto lg:pt-8">
          <ActionLink variant="default" className="w-full sm:w-auto">
            {cloneElement(product.exploreLink, {
              children: (
                <>
                  {product.exploreLink.props.children}
                  <ArrowRightIcon aria-hidden="true" />
                </>
              ),
            })}
          </ActionLink>
        </div>
      </div>
      {/*
        The photograph follows the text, so on phones the name, features and
        Explore button come first. From laptops up it moves to the left.
      */}
      <div className="relative aspect-[4/3] bg-accent-subtle sm:aspect-[16/9] lg:order-first lg:aspect-auto [&>img]:absolute [&>img]:inset-0 [&>img]:size-full [&>img]:object-cover">
        {product.image}
      </div>
    </article>
  );
}

/**
 * Products as a stack of cards. Each card holds while the next slides over
 * it, so the stack grows as the visitor scrolls (CSS sticky positioning).
 * A card that fits the screen holds below the site header, 16 px lower than
 * the one before. A taller card, as on phones, scrolls until its bottom is
 * in view and holds there, so nothing on it is covered before it is read;
 * a small script measures each card for this. Under reduced motion the
 * cards are a plain list.
 *
 * Set `--site-header-height` on an ancestor to the header's height; it
 * defaults to 5rem. No ancestor may clip overflow, or sticky stops working.
 */
export function MarketingProductStack({
  products,
  featuresLabel = "Key Features:",
  label,
  className,
}: {
  products: readonly MarketingProduct[];
  /** The heading above each card's features. */
  featuresLabel?: string;
  /** Names the list for assistive technology, such as "Products". */
  label: string;
  className?: string;
}) {
  return (
    <StackHeightTracker
      label={label}
      className={cn("grid gap-6 lg:gap-10", className)}
    >
      {products.map((product, productIndex) => (
        <li
          key={product.name}
          id={product.identifier}
          style={
            {
              "--stack-offset": `${productIndex * STACK_STEP_IN_PIXELS}px`,
            } as CSSProperties
          }
          // Below the header, or bottom-aligned when the card is taller than
          // the screen. Until the card is measured it does not hold.
          className="sticky top-[min(calc(var(--site-header-height,5rem)+1.5rem+var(--stack-offset)),calc(100svh-var(--card-height,200svh)-1rem))] scroll-mt-[calc(var(--site-header-height,5rem)+1.5rem)] motion-reduce:static"
        >
          <MarketingProductCard
            product={product}
            featuresLabel={featuresLabel}
            isLast={productIndex === products.length - 1}
          />
        </li>
      ))}
    </StackHeightTracker>
  );
}
