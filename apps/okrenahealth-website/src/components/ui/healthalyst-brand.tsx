import Link from "next/link";
import {
  BrandWordmark,
  type BrandWordmarkProperties,
} from "@okrenahealth/ui/components/brand-wordmark";

export const COMPANY_NAME = "Okrena Health";

/** The Okrena Health text wordmark; there is no logo image yet. */
export function LogoMark({
  size,
  layout,
}: Pick<BrandWordmarkProperties, "size" | "layout">) {
  return <BrandWordmark name={COMPANY_NAME} size={size} layout={layout} />;
}

export function LogoLink() {
  return (
    <Link
      href="/"
      aria-label={`${COMPANY_NAME} home`}
      className="rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
    >
      <LogoMark />
    </Link>
  );
}
