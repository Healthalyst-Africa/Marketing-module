import {
  cloneElement,
  type CSSProperties,
  type ReactElement,
  type ReactNode,
} from "react";
import { ArrowRightIcon, CapabilityIcon } from "@okrenahealth/icons";
import { ActionLink } from "@okrenahealth/ui/components/action-link";
import { cn } from "@okrenahealth/ui/lib/utilities";

/** One product as a card: illustration, name, summary, features and a link. */
export interface MarketingProduct {
  name: string;
  summary: string;
  /** Three to five short features, each a phrase. */
  features: readonly string[];
  /** An illustration from `@okrenahealth/ui/illustrations`. */
  illustration: ReactNode;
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
      <div
        aria-hidden="true"
        className="flex items-center justify-center bg-accent-subtle p-8 sm:p-10 [&>svg]:size-36 sm:[&>svg]:size-44 lg:[&>svg]:size-52"
      >
        {product.illustration}
      </div>
      <div className="flex flex-col bg-secondary p-6 sm:p-8 lg:p-10">
        <h3 className="font-serif text-card-title font-normal text-ink">
          {product.name}
        </h3>
        <p className="mt-3 max-w-[60ch] text-body text-muted-foreground">
          {product.summary}
        </p>
        <h4 className="mt-6 text-label font-semibold text-ink">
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
  featuresLabel = "Key features",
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
          style={
            {
              "--stack-offset": `${productIndex * STACK_STEP_IN_PIXELS}px`,
            } as CSSProperties
          }
          className="lg:sticky lg:top-[calc(var(--site-header-height,5rem)+1.5rem+var(--stack-offset))] motion-reduce:lg:static"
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
