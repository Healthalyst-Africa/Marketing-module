import { SITE_ROUTES } from "~/config/routes";
import { PRODUCT_PAGES_BY_NAME } from "~/shared/products/config/product-pages";
import { createProductAnchor } from "~/shared/products/utilities/create-product-anchor";

/**
 * Where a link to a product goes: its own page when it has one, otherwise
 * its card on the homepage.
 */
export function createProductDestination(productName: string): string {
  return (
    PRODUCT_PAGES_BY_NAME[productName] ??
    `${SITE_ROUTES.home}#${createProductAnchor(productName)}`
  );
}
