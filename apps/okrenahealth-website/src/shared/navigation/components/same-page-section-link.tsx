"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps as ComponentProperties } from "react";
import { scrollToSamePageSection } from "~/shared/navigation/utilities/scroll-to-same-page-section";

/**
 * A link to a section, such as `/#waitlist`, that scrolls there on every
 * click, even when the address already ends in that section. Lets a server
 * component keep its links without becoming a client component itself.
 */
export function SamePageSectionLink({
  href,
  onClick,
  ...properties
}: Omit<ComponentProperties<typeof Link>, "href"> & { href: string }) {
  const currentPath = usePathname();

  return (
    <Link
      href={href}
      onClick={(clickEvent) => {
        onClick?.(clickEvent);
        scrollToSamePageSection(clickEvent, href, currentPath);
      }}
      {...properties}
    />
  );
}
