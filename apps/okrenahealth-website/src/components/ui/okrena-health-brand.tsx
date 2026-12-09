import Link from "next/link";
import {
  BrandLockup,
  type BrandLockupProperties,
} from "@okrenahealth/ui/components/brand-lockup";

export const COMPANY_NAME = "Okrena Health";

/**
 * The Okrena Health mark from the company's Figma file: a thick ring (the
 * "O") crossed by a gold sweep, with a gold plus at its upper right.
 *
 * Placeholder: traced by hand from the Figma prototype until the designer's
 * SVG arrives (issue #59). Swapping it is a change to this function only.
 * The ring takes the surrounding text colour, so it reads on light and dark
 * surfaces; the gold is the theme accent.
 */
export function OkrenaHealthMark() {
  return (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="28" cy="38" r="19" stroke="currentColor" strokeWidth="10" />
      <path
        d="M0 53C24 61 44 43 51 20C37 38 20 49 0 53Z"
        fill="hsl(var(--accent))"
      />
      <path
        d="M50 2.5a1.5 1.5 0 0 1 1.5-1.5h3a1.5 1.5 0 0 1 1.5 1.5V8h5.5a1.5 1.5 0 0 1 1.5 1.5v3a1.5 1.5 0 0 1-1.5 1.5H56v5.5a1.5 1.5 0 0 1-1.5 1.5h-3a1.5 1.5 0 0 1-1.5-1.5V14h-5.5a1.5 1.5 0 0 1-1.5-1.5v-3A1.5 1.5 0 0 1 44.5 8H50Z"
        fill="hsl(var(--accent))"
      />
    </svg>
  );
}

/**
 * The Okrena Health logo. `lockup` is the full name with the mark as its "O",
 * for the header, footer and holding page; `mark` is the mark alone, for the centre
 * of the hub diagram and small spaces.
 */
export function OkrenaHealthLogo({
  variant = "lockup",
  size,
  tone,
  className,
}: {
  variant?: "lockup" | "mark";
  className?: string;
} & Pick<BrandLockupProperties, "size" | "tone">) {
  return (
    <BrandLockup
      mark={<OkrenaHealthMark />}
      // The mark draws the "O", so the text continues from the second letter.
      name={variant === "lockup" ? COMPANY_NAME.slice(1) : undefined}
      markPlacement={variant === "lockup" ? "initial" : "beside"}
      accessibleName={COMPANY_NAME}
      size={size}
      tone={tone}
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
