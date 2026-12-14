import { SITE_ROUTES } from "~/config/routes";
import type { Product } from "~/shared/products/types/product";

/** Products that have their own page; the others lead to the contact page. */
export const PRODUCT_PAGES_BY_NAME: Partial<Record<Product["name"], string>> = {
  HealthSchedule: SITE_ROUTES.healthSchedule,
  DentaFlow: SITE_ROUTES.dentaFlow,
};
