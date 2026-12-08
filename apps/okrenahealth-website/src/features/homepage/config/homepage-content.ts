import { SOLUTION_GROUPS } from "~/shared/products/config/solution-groups";

/**
 * Copy for the rebuilt homepage (`docs/website-refactor-plan.md`). Section
 * headings, ledes and labels are drafts awaiting approval; the facts come
 * from approved content.
 */
/** The hero, worded as in the Figma design. */
export const HOMEPAGE_HERO_CONTENT = {
  identifier: "hero",
  heading: "A better way to deliver healthcare.",
  lede: "Okrena Health brings your everyday healthcare operations together, making it easier to manage patients, coordinate care and stay connected with technology that keeps working even when the internet doesn't. Together, we're building a healthier, more connected Africa.",
  /** Beside Join Waitlist, which the header shares. */
  exploreAction: {
    label: "Explore Products",
    destination: "/#products",
  },
  /**
   * The product screens from Figma, cut into separate cards and laid out as
   * floating layers. Positions are percentages of a 1200 × 640 stage; the
   * consultation screen sits in front.
   */
  productScreens: {
    stageAspectRatio: 1200 / 640,
    /** The consultation screen's middle, kept centred on phones. */
    focus: 0.345,
    label:
      "Okrena Health product screens: registering a patient, a consultation with triage observations, the day's appointments, vital signs and team management.",
    screens: [
      {
        source: "/images/hero/patient-registration.webp",
        width: 448,
        height: 1074,
        position: { left: 3.5, top: 18, width: 16, layer: 2 },
      },
      {
        source: "/images/hero/consultation-triage.webp",
        width: 874,
        height: 1074,
        position: { left: 17.5, top: 4, width: 34, layer: 5 },
      },
      {
        source: "/images/hero/appointments.webp",
        width: 1068,
        height: 509,
        position: { left: 49.5, top: 0, width: 38, layer: 3 },
      },
      {
        source: "/images/hero/vital-signs.webp",
        width: 498,
        height: 530,
        position: { left: 53.5, top: 30, width: 20, layer: 4 },
      },
      {
        source: "/images/hero/team-management.webp",
        width: 539,
        height: 530,
        position: { left: 75.5, top: 36, width: 21, layer: 3 },
      },
    ],
  },
} as const;

export const HOMEPAGE_BUILT_FOR_LABEL =
  "Built for the institutions that deliver care";

export const HOMEPAGE_BENEFITS_CONTENT = {
  identifier: "why-okrena-health",
  heading: "Why Okrena Health",
  introduction:
    "Four commitments shape every product we build and every institution we work with.",
} as const;

export const HOMEPAGE_PRODUCT_SUITE_CONTENT = {
  identifier: "products",
  heading: "Our product suite",
  introduction:
    "Six products, grouped by the work they support. Each one is built for its own kind of institution.",
  groupsLabel: "Product groups",
} as const;

/** Product groups by need; shared with the Solutions menu. */
export const HOMEPAGE_PRODUCT_GROUPS = SOLUTION_GROUPS;

export const HOMEPAGE_ECOSYSTEM_CONTENT = {
  identifier: "ecosystem",
  heading: "One connected ecosystem",
  introduction:
    "Together, the products form one ecosystem: a patient's journey across hospitals, laboratories, pharmacies and imaging centres becomes a single, coherent digital experience.",
  example:
    "A laboratory result processed in LabConnect flows automatically into HealthSchedule. A prescription verified in PharmaDesk creates a traceable dispensing record.",
  listLabel: "Products in the ecosystem",
} as const;

export const HOMEPAGE_APPROACH_CONTENT = {
  identifier: "how-we-work",
  heading: "How we work with you",
  introduction:
    "Four stages take your organisation from first conversation to a product your staff rely on every day.",
  action: "Start a conversation",
} as const;

export const HOMEPAGE_CONDITIONS_CONTENT = {
  identifier: "african-conditions",
  heading: "Built for African operating conditions",
  introduction:
    "Our platforms are designed from first principles for African operating conditions. These are foundations, not optional features.",
  carouselLabel: "Operating conditions our products are built for",
} as const;

/**
 * The operating conditions from the approved "African infrastructure first"
 * pillar and about copy. Titles and sentences are drafts awaiting approval.
 */
export const HOMEPAGE_CONDITIONS = [
  {
    title: "Works offline",
    description:
      "Offline-first architecture, so products keep working in low-connectivity environments.",
  },
  {
    title: "Low bandwidth",
    description:
      "Low-bandwidth optimisation is part of the design from the start, not added later.",
  },
  {
    title: "SMS and USSD fallback",
    description:
      "Short message service and unstructured supplementary service data fallback are built into the foundation.",
  },
  {
    title: "Multilingual",
    description:
      "Multilingual support, so teams can work in the languages they use every day.",
  },
  {
    title: "From one facility to a continent",
    description:
      "Products scale from a single-facility deployment to continent-wide rollout.",
  },
] as const;

export const HOMEPAGE_FAQ_CONTENT = {
  heading: "Frequently asked questions",
  introduction: "Answers to the questions institutions ask us most often.",
} as const;
