import type { ComponentType, SVGProps } from "react";
import { SITE_ROUTES } from "~/config/routes";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  XSocialIcon,
} from "@okrenahealth/icons";
import type {
  NavigationLink,
  SiteLink,
} from "~/features/site-navigation/types/site-navigation";

/**
 * Routes whose site header starts in the brand colour. None at present: the
 * contact page's green opening is a card below the white site header.
 */
export const BRAND_HEADER_ROUTES: readonly string[] = [];

/** Header links shown after the Solutions menu, as in the Figma design. */
export const NAVIGATION_LINKS: NavigationLink[] = [
  { label: "About", destination: SITE_ROUTES.about },
  { label: "Contact us", destination: SITE_ROUTES.contact },
];

/** The header's main action: the waitlist section on the homepage. */
export const WAITLIST_ACTION = {
  label: "Join Waitlist",
  destination: `${SITE_ROUTES.home}#waitlist`,
} as const;

/** The header's Solutions menu, listing products by the institution they serve. */
export const SOLUTIONS_MENU_CONTENT = {
  label: "Solutions",
  heading: "Find the right product for your institution",
  featureDescription:
    "Not sure which product fits your institution? Our team will help you choose.",
  featureAction: "Talk to our team",
  featurePhotograph: "/images/clinician-tablet.webp",
} as const;

/**
 * Menu entries for the products that serve patients, which have no
 * institution to name. Drafted; awaiting approval.
 */
export const PATIENT_MENU_ENTRIES: Record<
  string,
  { title: string; description: string }
> = {
  OkrenaWallet: {
    title: "Patient payments",
    description: "OkrenaWallet for paying for healthcare services",
  },
  "My Okrena": {
    title: "Patients",
    description: "My Okrena for finding care and booking appointments",
  },
};

/** The footer's wording, as in Figma. */
export const FOOTER_CONTENT = {
  description:
    "Connecting people, technology and healthcare to create a healthier, more empowered Africa.",
  /** Shown faintly across the bottom edge. */
  wordmark: "Okrena Health",
  copyrightHolder: "Okrena Health",
  newsletter: {
    heading: "Subscribe for Our Newsletter",
    emailLabel: "Email address for the newsletter",
    placeholder: "Enter email",
    submitLabel: "Subscribe",
    submittingLabel: "Subscribing",
    successMessage:
      "You're subscribed. We'll send you product news and launch updates.",
    invalidEmailMessage: "Enter an email address like name@example.com.",
    failureMessage:
      "We couldn't subscribe you just now. Please check your connection and try again.",
  },
} as const;

/**
 * Footer destinations. A link without a destination has no published page yet
 * and is shown disabled. Figma's Pricing and Help Center are left out until
 * those pages exist.
 */
export const FOOTER_COMPANY_LINKS: readonly SiteLink[] = [
  { label: "About", destination: SITE_ROUTES.about },
  { label: "Contact", destination: SITE_ROUTES.contact },
];

export const FOOTER_LEGAL_LINKS: readonly SiteLink[] = [
  {
    label: "Terms & Conditions",
    destination: SITE_ROUTES.termsAndConditions,
  },
  { label: "Privacy policy", destination: SITE_ROUTES.privacyPolicy },
];

/**
 * Footer social platforms; set a destination when each official profile is
 * ready. Each platform's own brand colour shows on hover and focus.
 */
export const FOOTER_SOCIAL_LINKS: readonly {
  label: string;
  iconComponent: ComponentType<SVGProps<SVGSVGElement>>;
  destination?: string;
  brandHoverClassName: string;
}[] = [
  {
    label: "LinkedIn",
    iconComponent: LinkedInIcon,
    brandHoverClassName:
      "hover:border-[#0A66C2] hover:text-[#0A66C2] focus-visible:text-[#0A66C2]",
  },
  {
    label: "Instagram",
    iconComponent: InstagramIcon,
    destination: "https://www.instagram.com/okrenahealth/",
    brandHoverClassName:
      "hover:border-[#E4405F] hover:text-[#E4405F] focus-visible:text-[#E4405F]",
  },
  {
    label: "Facebook",
    iconComponent: FacebookIcon,
    destination: "https://www.facebook.com/share/14zZCFfFH3v/",
    brandHoverClassName:
      "hover:border-[#1877F2] hover:text-[#1877F2] focus-visible:text-[#1877F2]",
  },
  {
    label: "X",
    iconComponent: XSocialIcon,
    brandHoverClassName:
      "hover:border-[#000000] hover:text-[#000000] focus-visible:text-[#000000]",
  },
];
