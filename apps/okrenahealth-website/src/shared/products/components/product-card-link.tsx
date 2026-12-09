"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE_ROUTES } from "~/config/routes";
import { scrollToSamePageSection } from "~/shared/navigation/utilities/scroll-to-same-page-section";
import { createProductAnchor } from "~/shared/products/utilities/create-product-anchor";

/**
 * A link to a product's card on the homepage. On the homepage itself it
 * scrolls to the card even from below the stacked cards, where the browser
 * alone would stop at the stack's end.
 */
export function ProductCardLink({
  productName,
  className,
  children,
}: {
  productName: string;
  className?: string;
  children?: ReactNode;
}) {
  const currentPath = usePathname();
  const destination = `${SITE_ROUTES.home}#${createProductAnchor(productName)}`;

  return (
    <Link
      href={destination}
      className={className}
      onClick={(clickEvent) =>
        scrollToSamePageSection(clickEvent, destination, currentPath)
      }
    >
      {children}
    </Link>
  );
}
