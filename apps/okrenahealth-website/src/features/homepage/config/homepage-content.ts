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
   * HealthSchedule's screens as floating cards: four close-up screenshots
   * with sample data, and the vital-signs and registration forms drawn in
   * code, filling themselves in with invented sample values. Positions are
   * percentages of a 1200 × 551 stage; `aspectRatio` is each card's shape.
   * Three columns, 288, 600 and 288 wide, with the same 12 px gap between
   * every card, across and down; the side columns are centred in height.
   */
  productScreens: {
    aspectRatio: 1200 / 551,
    /** Kept centred on phones: the overview's middle. */
    focus: 0.5,
    label:
      "HealthSchedule at work: the day's overview, a patient being registered at the front desk, vital signs recorded with a triage band, the vital-signs queue, bills waiting to be paid, and bookable calendars.",
    screens: [
      {
        kind: "screenshot",
        source: "/images/hero-close-ups/cashier.webp",
        width: 1412,
        height: 602,
        widthInCard: 160,
        position: { left: 0, top: 20, width: 24, layer: 1 },
        /** Stops in percent of the picture; the bills are read in turn. */
        tour: {
          startDelayInMilliseconds: 3600,
          stops: [
            { kind: "row", left: 3.3, top: 34.2, width: 93.4, height: 19.2 },
            { kind: "row", left: 3.3, top: 53.4, width: 93.4, height: 19.2 },
            { kind: "row", left: 3.3, top: 72.6, width: 93.4, height: 19.2 },
          ],
        },
      },
      {
        kind: "screenshot",
        source: "/images/hero-close-ups/overview-with-sidebar.webp",
        width: 1568,
        height: 548,
        /** Over 100 shows the picture larger than its card, cropped. */
        widthInCard: 100,
        position: { left: 25, top: 0, width: 50, layer: 1 },
        /** A pointer finds its way: two of the day's tasks, the sidebar, a search. */
        tour: {
          hasPointer: true,
          startDelayInMilliseconds: 1200,
          stops: [
            {
              kind: "target",
              left: 22.4,
              top: 49.3,
              width: 24.1,
              height: 21.7,
            },
            { kind: "target", left: 47.5, top: 49.3, width: 24, height: 21.7 },
            { kind: "target", left: 1.5, top: 62.4, width: 16.3, height: 8.4 },
            { kind: "target", left: 72.6, top: 73.7, width: 24, height: 21.7 },
          ],
        },
      },
      {
        kind: "form",
        aspectRatio: 0.74,
        position: { left: 76, top: 2.2, width: 24, layer: 1 },
        form: {
          title: "Register a patient",
          isTitleProminent: true,
          description:
            "Possible duplicates appear as you type. Pick the existing patient rather than registering the same person twice.",
          referenceWidth: 480,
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
        source: "/images/hero-close-ups/queue-with-triage.webp",
        width: 1007,
        height: 390,
        widthInCard: 110,
        position: { left: 0, top: 57.8, width: 24, layer: 1 },
        tour: {
          startDelayInMilliseconds: 5200,
          stops: [
            { kind: "row", left: 0.3, top: 40, width: 99.4, height: 29.7 },
            { kind: "row", left: 0.3, top: 69.7, width: 99.4, height: 29.7 },
          ],
        },
      },
      {
        kind: "screenshot",
        source: "/images/hero-close-ups/calendars.webp",
        width: 1413,
        height: 412,
        widthInCard: 150,
        position: { left: 76, top: 75, width: 24, layer: 1 },
        tour: {
          startDelayInMilliseconds: 6800,
          stops: [
            { kind: "row", left: 0, top: 15.5, width: 100, height: 28.2 },
            { kind: "row", left: 0, top: 43.7, width: 100, height: 28.2 },
            { kind: "row", left: 0, top: 71.8, width: 100, height: 28.2 },
          ],
        },
      },
      {
        kind: "form",
        /** The product's own width: three columns, every field. */
        aspectRatio: 1.82,
        position: { left: 25, top: 40.2, width: 50, layer: 1 },
        form: {
          title: "Vital signs",
          referenceWidth: 990,
          startDelayInMilliseconds: 2400,
          sections: [
            {
              columns: 3,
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
            },
          ],
          choice: {
            label: "Triage band",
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
        },
      },
    ],
  },
} as const;

/**
 * The logo wall after the hero, shown only with approved organisations. The
 * heading is a draft: it claims no more than that these organisations work
 * with the company, which their agreement confirms.
 */
export const HOMEPAGE_TRUSTED_BY_CONTENT = {
  heading: "Healthcare organisations working with Okrena Health",
} as const;

export const HOMEPAGE_AUDIENCES_CONTENT = {
  identifier: "audiences",
  heading: "Healthcare looks different for everyone. We've built for that.",
  introduction:
    "From independent practices to large healthcare organisations, we're building solutions around the unique needs of the people who keep healthcare moving.",
} as const;

/**
 * The people and organisations the products serve, worded and tinted as in
 * Figma, each paired with the product its card opens.
 */
export const HOMEPAGE_AUDIENCES = [
  { label: "Hospitals", tint: "blue", product: "HealthSchedule" },
  { label: "Clinics", tint: "green", product: "HealthSchedule" },
  { label: "Specialist Clinics", tint: "violet", product: "HealthSchedule" },
  { label: "Pharmacy", tint: "teal", product: "PharmaDesk" },
  { label: "Medical Labs", tint: "amber", product: "LabConnect" },
  {
    label: "Diagnostic & Imaging Centres",
    tint: "indigo",
    product: "ImagingHub",
  },
  { label: "Dental Practices", tint: "rose", product: "DentaFlow" },
  { label: "Patients & Individuals", tint: "slate", product: "My Okrena" },
  { label: "Medical Suppliers", tint: "orange", product: "MedSupply" },
  { label: "Primary Health Centres", tint: "lime", product: "HealthSchedule" },
] as const;

/**
 * The product cards, worded as in the Figma design. Figma also has a
 * payments product; it is left out until it is approved, and the
 * introduction leaves payments out with it.
 */
export const HOMEPAGE_PRODUCT_SUITE_CONTENT = {
  identifier: "products",
  heading: "Better tools for every part of healthcare.",
  introduction:
    "From managing patients and delivering diagnostics to sourcing medical supplies, our solutions work together to make healthcare simpler and more connected.",
  listLabel: "Products",
  /** The cards in the Figma design's order. */
  productOrder: [
    "HealthSchedule",
    "DentaFlow",
    "PharmaDesk",
    "ImagingHub",
    "LabConnect",
    "MedSupply",
    "OkrenaWallet",
    "My Okrena",
  ],
} as const;

export const HOMEPAGE_ECOSYSTEM_CONTENT = {
  identifier: "ecosystem",
  heading: "Eight Solutions, One System.",
  introduction:
    "Healthcare doesn't happen in isolation, and neither should the technology behind it. We're bringing clinical care, diagnostics, pharmacy, medical procurement and healthcare payments together in one connected ecosystem.",
  listLabel: "Okrena Health solutions",
  /** The ring's order, clockwise from the top, as in Figma. */
  productOrder: [
    "HealthSchedule",
    "PharmaDesk",
    "MedSupply",
    "ImagingHub",
    "LabConnect",
    "DentaFlow",
    "OkrenaWallet",
    "My Okrena",
  ],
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

/**
 * The figures under the hero, as in Figma. UNCONFIRMED: these are adoption
 * claims. An accountable company owner must confirm each against the
 * waitlist before this reaches the live site, or the row must come out.
 */
export const HOMEPAGE_STATISTICS_CONTENT = {
  label: "Okrena Health's waitlist so far",
  statistics: [
    { value: "120+", description: "Hospitals & clinics on the waitlist" },
    { value: "85+", description: "Pharmacies registered" },
    {
      value: "60+",
      description: "Laboratories and diagnostic centres interested",
    },
    { value: "45+", description: "Dental practices on the waitlist" },
  ],
} as const;

/** The closing band, worded as in Figma. */
export const HOMEPAGE_CLOSING_CONTENT = {
  /** Kept as `contact` so existing links to `/#contact` still land here. */
  identifier: "contact",
  heading: "For the people who dedicate their lives to care.",
  description:
    "We're building better tools to empower healthcare professionals working towards a healthier, more connected Africa.",
} as const;
