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

/** The four icons the benefits row can use. */
export type ProductLandingBenefitIcon =
  "patientRecords" | "scheduling" | "queue" | "branches";

export interface ProductLandingBenefit {
  icon: ProductLandingBenefitIcon;
  title: string;
  description: string;
}

/** One row of the page: a heading, a paragraph, four points and a picture. */
export interface ProductLandingFeature {
  identifier: string;
  heading: string;
  description: string;
  points: readonly string[];
  picture: ProductLandingPicture;
}

/** Everything a product's own page says, in the order the page shows it. */
export interface ProductLandingContent {
  productName: string;
  /** Matches the product's name in the product catalogue. */
  metadataTitle: string;
  metadataDescription: string;
  hero: {
    identifier: string;
    /** One entry for each line of the heading, as the design breaks it. */
    headingLines: readonly string[];
    lede: string;
    exploreLabel: string;
    note: { lead: string; detail: string };
    backgroundPhotograph: string;
    screens: ProductLandingPicture;
  };
  benefits: {
    identifier: string;
    heading: string;
    introduction: string;
    items: readonly ProductLandingBenefit[];
  };
  features: {
    identifier: string;
    items: readonly ProductLandingFeature[];
  };
  audiences: {
    identifier: string;
    heading: string;
    introduction: string;
  };
}
