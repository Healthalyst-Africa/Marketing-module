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
   * Screenshots of HealthSchedule with sample data, laid out as floating
   * layers, and its vital-signs form drawn in code, filling itself in at the
   * front left. Positions are percentages of a 1200 × 460 stage.
   */
  productScreens: {
    stageAspectRatio: 1200 / 460,
    /**
     * Kept centred on phones: a little left of the overview's middle, so the
     * live form shows beside it.
     */
    focus: 0.44,
    label:
      "HealthSchedule screens: the day's overview, a vital-signs queue, recording vital signs with a triage band, and bookable calendars.",
    screens: [
      {
        /** Drawn in code and filled in live, with sample values. */
        form: {
          title: "Vital signs",
          fields: [
            { label: "Temperature (°C)", value: "36.8" },
            { label: "Pulse (per minute)", value: "84" },
            { label: "Breathing rate (per minute)", value: "18" },
            { label: "Blood pressure, upper (mmHg)", value: "124" },
            { label: "Blood pressure, lower (mmHg)", value: "78" },
            { label: "Oxygen saturation (%)", value: "98" },
            {
              label: "Consciousness",
              value: "Alert",
              kind: "menu",
              placeholder: "Choose",
            },
            {
              label: "Pain score",
              value: "2",
              kind: "menu",
              placeholder: "Choose 0 to 10",
            },
            { label: "Blood glucose (mmol/L)", value: "5.6" },
            { label: "Weight (kg)", value: "68" },
            { label: "Height (cm)", value: "172" },
          ],
          optionsLabel: "Triage band",
          options: [
            {
              label: "Emergency",
              description:
                "Seen first. Goes to the front of the doctor's queue.",
            },
            { label: "Urgent", description: "Seen before routine patients." },
            { label: "Routine", description: "Seen in order of arrival." },
          ],
          chosenOptionIndex: 2,
        },
        width: 1401,
        height: 682,
        position: { left: 1, top: 44, width: 31, layer: 6 },
      },
      {
        source: "/images/hero-screens/overview.webp",
        width: 1568,
        height: 616,
        position: { left: 22.5, top: 19.5, width: 55, layer: 5 },
      },
      {
        source: "/images/hero-screens/queues.webp",
        width: 1090,
        height: 391,
        position: { left: 63.5, top: 3, width: 35, layer: 3 },
      },
      {
        source: "/images/hero-screens/calendars.webp",
        width: 1494,
        height: 400,
        position: { left: 58, top: 69.5, width: 37, layer: 4 },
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
