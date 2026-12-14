import Image from "next/image";
import Link from "next/link";
import { MarketingProductStack } from "@okrenahealth/ui/components/marketing-product-stack";
import {
  MarketingContainer,
  MarketingSection,
} from "@okrenahealth/ui/components/marketing-section";
import { MarketingSectionHeading } from "@okrenahealth/ui/components/marketing-section-heading";
import { HOMEPAGE_PRODUCT_SUITE_CONTENT } from "~/features/homepage/config/homepage-content";
import { SITE_ROUTES } from "~/config/routes";
import { createContactDestination } from "~/shared/contact/utilities/create-contact-destination";
import { PRODUCT_ILLUSTRATIONS_BY_NAME } from "~/shared/products/config/product-illustrations";
import { PRODUCT_PHOTOGRAPHS_BY_NAME } from "~/shared/products/config/product-photographs";
import { PRODUCTS } from "~/shared/products/config/products";
import { createProductAnchor } from "~/shared/products/utilities/create-product-anchor";
import type { Product } from "~/shared/products/types/product";

/** Products that have their own page; the others lead to the contact page. */
const PRODUCT_PAGES_BY_NAME: Partial<Record<Product["name"], string>> = {
  HealthSchedule: SITE_ROUTES.healthSchedule,
  DentaFlow: SITE_ROUTES.dentaFlow,
};

const HEADING_IDENTIFIER = `${HOMEPAGE_PRODUCT_SUITE_CONTENT.identifier}-heading`;

const ORDERED_PRODUCTS = HOMEPAGE_PRODUCT_SUITE_CONTENT.productOrder.flatMap(
  (productName): Product[] =>
    PRODUCTS.filter((product) => product.name === productName)
);

/**
 * The products as cards that stack while the visitor scrolls on laptops, each
 * with its photograph, summary, key features and a link that opens the
 * enquiry form with the product already chosen. Keeps the `#products`
 * anchor that the hero's "Explore Products" link targets.
 */
export default function ProductSuite() {
  return (
    <MarketingSection
      id={HOMEPAGE_PRODUCT_SUITE_CONTENT.identifier}
      aria-labelledby={HEADING_IDENTIFIER}
      className="py-12 md:py-20"
    >
      <MarketingContainer>
        <MarketingSectionHeading
          alignment="split"
          headingIdentifier={HEADING_IDENTIFIER}
          heading={HOMEPAGE_PRODUCT_SUITE_CONTENT.heading}
          introduction={HOMEPAGE_PRODUCT_SUITE_CONTENT.introduction}
        />
        <MarketingProductStack
          label={HOMEPAGE_PRODUCT_SUITE_CONTENT.listLabel}
          className="mt-10 md:mt-16"
          products={ORDERED_PRODUCTS.map((product) => ({
            name: product.name,
            identifier: createProductAnchor(product.name),
            summary: product.cardSummary,
            features: product.keyFeatures,
            image: PRODUCT_PHOTOGRAPHS_BY_NAME[product.name] ? (
              <Image
                src={PRODUCT_PHOTOGRAPHS_BY_NAME[product.name]}
                alt=""
                fill
                sizes="(min-width: 1024px) 480px, 100vw"
              />
            ) : (
              // Until a licensed photograph arrives, the product's
              // illustration stands in, centred on the card's cream panel.
              <div className="absolute inset-0 grid place-items-center">
                <div className="w-2/5 max-w-[200px] [&>svg]:size-full">
                  {PRODUCT_ILLUSTRATIONS_BY_NAME[product.name]}
                </div>
              </div>
            ),
            exploreLink: (
              <Link
                href={
                  PRODUCT_PAGES_BY_NAME[product.name] ??
                  createContactDestination(product.name)
                }
              >
                Explore {product.name}
              </Link>
            ),
          }))}
        />
      </MarketingContainer>
    </MarketingSection>
  );
}
