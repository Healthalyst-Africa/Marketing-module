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
   * HealthSchedule at work, as a bento grid on twelve columns and two rows:
   * two screenshots with sample data, and the registration and vital-signs
   * forms drawn in code, filling themselves in with invented sample values.
   */
  productScreens: {
    aspectRatio: 1200 / 700,
    rowCount: 2,
    /**
     * Kept centred on phones, where the grid is cropped: the registration
     * form shows whole, with the vital signs beside it.
     */
    focus: 0.74,
    label:
      "HealthSchedule at work: the day's overview, a patient being registered at the front desk, vital signs recorded with a triage band, and the vital-signs queue.",
    tiles: [
      {
        kind: "screenshot",
        column: "1 / 8",
        row: "1 / 2",
        label: "Overview",
        toneClassName: "bg-mint/35",
        source: "/images/hero-bento/overview.webp",
        width: 1455,
        height: 674,
        /** Wider than its window, so it shows at a legible size, cropped. */
        widthInWindow: 120,
      },
      {
        kind: "form",
        column: "8 / 13",
        row: "1 / 3",
        label: "Front desk",
        toneClassName: "bg-cream-light",
        form: {
          title: "Register a patient",
          isTitleProminent: true,
          description:
            "Possible duplicates appear as you type. Pick the existing patient rather than registering the same person twice.",
          referenceWidth: 560,
          startDelayInMilliseconds: 0,
          sections: [
            {
              heading: "Patient",
              columns: 2,
              fields: [
                { label: "First name", value: "Amina", isRequired: true },
                { label: "Last name", value: "Okafor", isRequired: true },
                { label: "Middle name", value: "Ifeoma" },
                {
                  label: "Sex",
                  value: "Female",
                  kind: "menu",
                  placeholder: "Choose",
                  isRequired: true,
                },
                {
                  label: "Date of birth",
                  value: "14/03/1991",
                  placeholder: "dd/mm/yyyy",
                  isRequired: true,
                },
                { label: "Folder number", value: "F-1042" },
              ],
            },
            {
              heading: "Contact",
              columns: 2,
              fields: [
                {
                  label: "Phone number",
                  value: "0803 123 4567",
                  isRequired: true,
                },
                { label: "Email", value: "" },
                {
                  label: "Address",
                  value: "Plot 12, Garki II, Abuja",
                  isFullWidth: true,
                },
              ],
            },
          ],
          actions: {
            cancelLabel: "Cancel",
            submitLabel: "Register and check in",
            confirmation: "Amina Okafor is registered and checked in",
          },
        },
      },
      {
        kind: "screenshot",
        column: "1 / 4",
        row: "2 / 3",
        label: "Queues",
        toneClassName: "bg-cream-light",
        source: "/images/hero-bento/queue.webp",
        width: 749,
        height: 389,
        widthInWindow: 150,
      },
      {
        kind: "form",
        column: "4 / 8",
        row: "2 / 3",
        label: "Triage",
        toneClassName: "bg-mint/35",
        form: {
          title: "Vital signs",
          referenceWidth: 600,
          startDelayInMilliseconds: 2400,
          sections: [
            {
              columns: 2,
              fields: [
                { label: "Temperature (°C)", value: "36.8" },
                { label: "Pulse (per minute)", value: "84" },
                { label: "Blood pressure, upper (mmHg)", value: "124" },
                { label: "Blood pressure, lower (mmHg)", value: "78" },
                { label: "Breathing rate (per minute)", value: "18" },
                { label: "Oxygen saturation (%)", value: "98" },
              ],
            },
          ],
          choice: {
            label: "Triage band",
            options: [
              { label: "Emergency", description: "Seen first." },
              { label: "Urgent", description: "Seen before routine." },
              { label: "Routine", description: "Seen in order of arrival." },
            ],
            chosenOptionIndex: 2,
          },
        },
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
