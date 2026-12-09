import {
  cloneElement,
  type CSSProperties,
  type ReactElement,
  type ReactNode,
} from "react";
import { ArrowRightIcon, CapabilityIcon } from "@okrenahealth/icons";
import { ActionLink } from "@okrenahealth/ui/components/action-link";
import { cn } from "@okrenahealth/ui/lib/utilities";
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
}: {
  product: MarketingProduct;
  featuresLabel: string;
}) {
  return (
    <article className="grid overflow-hidden rounded-card-large border border-border bg-card shadow-raised lg:min-h-[26rem] lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
      <div className="relative aspect-[4/3] bg-accent-subtle sm:aspect-[16/9] lg:aspect-auto [&>img]:absolute [&>img]:inset-0 [&>img]:size-full [&>img]:object-cover">
        {product.image}
      </div>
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
        <ul className="mt-3 grid gap-2.5">
          {product.features.map((feature) => (
            <li
              key={feature}
              className="flex items-start gap-3 text-body text-copy"
            >
              <span
                aria-hidden="true"
                className="mt-[0.2em] grid size-5 shrink-0 place-content-center rounded-full bg-success text-white"
              >
                <CapabilityIcon className="size-3" strokeWidth={3} />
              </span>
              {feature}
            </li>
          ))}
        </ul>
        <div className="mt-8 lg:mt-auto lg:pt-8">
          <ActionLink variant="outline">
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
    </article>
  );
}

/**
 * Products as a stack of cards. From laptops up, each card holds below the
 * site header while the next slides over it, 16 px lower, so the stack grows
 * as the visitor scrolls (CSS sticky positioning, no script). On phones and
 * tablets, and under reduced motion, the cards are a plain list.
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
    <ol aria-label={label} className={cn("grid gap-6 lg:gap-10", className)}>
      {products.map((product, productIndex) => (
        <li
          key={product.name}
          id={product.identifier}
          style={
            {
              "--stack-offset": `${productIndex * STACK_STEP_IN_PIXELS}px`,
            } as CSSProperties
          }
          className="scroll-mt-[calc(var(--site-header-height,5rem)+1.5rem)] lg:sticky lg:top-[calc(var(--site-header-height,5rem)+1.5rem+var(--stack-offset))] motion-reduce:lg:static"
        >
          <MarketingProductCard
            product={product}
            featuresLabel={featuresLabel}
          />
        </li>
      ))}
    </ol>
  );
}
