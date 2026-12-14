"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { scrollToSamePageSection } from "~/shared/navigation/utilities/scroll-to-same-page-section";
import { createProductDestination } from "~/shared/products/utilities/create-product-destination";

/**
 * A link to a product: its own page when it has one, otherwise its card on
 * the homepage. On the homepage itself a card link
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
  const destination = createProductDestination(productName);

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
