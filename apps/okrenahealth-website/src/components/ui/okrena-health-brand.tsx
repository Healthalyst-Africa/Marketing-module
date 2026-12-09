import Image from "next/image";
import Link from "next/link";
import {
  BrandLockup,
  type BrandLockupProperties,
} from "@okrenahealth/ui/components/brand-lockup";

export const COMPANY_NAME = "Okrena Health";

/**
 * The designer's logo files in `public/brand`. The full logo is the mark
 * followed by "krenahealth": the mark is the "O". Use the files as they are;
 * never redraw them in code.
 */
const LOGO_FILE = {
  source: "/brand/okrena-health-logo.svg",
  width: 396,
  height: 120,
} as const;
const MARK_FILE = {
  source: "/brand/okrena-health-mark.svg",
  width: 133,
  height: 120,
} as const;

/** The mark alone, for the centre of the hub diagrams. */
export function OkrenaHealthMark() {
  return (
    <Image
      src={MARK_FILE.source}
      width={MARK_FILE.width}
      height={MARK_FILE.height}
      alt=""
      unoptimized
    />
  );
}

/**
 * The Okrena Health logo, announced once as "Okrena Health". `lockup` is the
 * full logo, for the header, footer and holding page; `mark` is the mark
 * alone, for the centre of the hub diagram and small spaces. The files are
 * for light surfaces only: a white version is still to come from the designer.
 */
export function OkrenaHealthLogo({
  variant = "lockup",
  size,
  className,
}: {
  variant?: "lockup" | "mark";
  className?: string;
} & Pick<BrandLockupProperties, "size">) {
  const file = variant === "lockup" ? LOGO_FILE : MARK_FILE;
  return (
    <BrandLockup
      mark={
        <Image
          src={file.source}
          width={file.width}
          height={file.height}
          alt=""
          unoptimized
          priority={variant === "lockup"}
        />
      }
      markPlacement={variant === "lockup" ? "artwork" : "beside"}
      accessibleName={COMPANY_NAME}
      size={size}
      className={className}
    />
  );
}

/** The logo as a link home, for the site header. */
export function LogoLink() {
  return (
    <Link
      href="/"
      aria-label={`${COMPANY_NAME} home`}
      className="rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
    >
      <OkrenaHealthLogo />
    </Link>
  );
}
