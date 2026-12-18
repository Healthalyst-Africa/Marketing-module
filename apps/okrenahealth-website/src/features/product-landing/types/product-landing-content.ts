import type { WaitlistProductName } from "~/features/waitlist/config/waitlist-fields";

/** One place the quiet tour of a screen visits, in percent of the picture. */
export interface ProductLandingTourStop {
  kind: "row" | "target";
  left: number;
  top: number;
  width: number;
  height: number;
}

/** The highlights, and optionally a pointer, that move over a screen. */
export interface ProductLandingTour {
  stops: readonly ProductLandingTourStop[];
  hasPointer?: boolean;
}

/** A picture of the product with the text that describes it to people who cannot see it. */
export interface ProductLandingPicture {
  source: string;
  width: number;
  height: number;
  alternativeText: string;
  /** Without a tour, the picture stays still. */
  tour?: ProductLandingTour;
}

/** The icons the benefits row can use. */
export type ProductLandingBenefitIcon =
  | "patientRecords"
  | "scheduling"
  | "queue"
  | "branches"
  | "patientCard"
  | "appointmentCalendar"
  | "clinicalPlan"
  | "dental";

export interface ProductLandingBenefit {
  icon: ProductLandingBenefitIcon;
  title: string;
  description: string;
}

/** One card of a bento grid: words, and usually a picture of the product. */
export interface ProductLandingBentoCard {
  identifier: string;
  title: string;
  description: string;
  tone: "forest" | "cream" | "panel" | "peach" | "sand" | "mint" | "sage";
  arrangement: "text" | "below" | "beside";
  placement?: "inset" | "bleed";
  textWidth?: "narrow" | "medium" | "wide";
  picture?: ProductLandingPicture;
  /** A patterned photograph behind the card. */
  backdropSource?: string;
}

export interface ProductLandingBentoRow {
  proportions: "wide-and-narrow" | "wide-and-two-narrow" | "wider-and-narrow";
  height: "tall" | "short";
  cards: readonly ProductLandingBentoCard[];
}

/** The parts of a product as a bento grid of cards under a heading. */
export interface ProductLandingFeatures {
  identifier: string;
  heading: string;
  introduction: string;
  /** The size of the cards' descriptions: 16 px (`label`) or 18 px (`body`). */
  descriptionSize: "body" | "label";
  /** Holds the introduction to 472 px, where the design does. */
  hasNarrowIntroduction?: boolean;
  rows: readonly ProductLandingBentoRow[];
}

/** Everything a product's own page says, in the order the page shows it. */
export interface ProductLandingContent {
  /**
   * Matches the product's name in the product catalogue and on the waitlist
   * form, where it starts ticked.
   */
  productName: WaitlistProductName;
  metadataTitle: string;
  metadataDescription: string;
  hero: {
    identifier: string;
    /** One entry for each line of the heading, as the design breaks it. */
    headingLines: readonly string[];
    lede: string;
    exploreLabel: string;
    note: { lead: string; detail?: string };
    backgroundPhotograph: string;
    screens: ProductLandingPicture;
  };
  benefits: {
    identifier: string;
    heading: string;
    introduction: string;
    items: readonly ProductLandingBenefit[];
  };
  features: ProductLandingFeatures;
  audiences: {
    identifier: string;
    heading: string;
    introduction: string;
  };
}
