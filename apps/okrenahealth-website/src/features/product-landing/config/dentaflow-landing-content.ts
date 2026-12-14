import type { ProductLandingContent } from "~/features/product-landing/types/product-landing-content";

const IMAGE_DIRECTORY = "/images/dentalflow";

/**
 * The DentaFlow page, worded as in the Figma design, which spells the name
 * "DentalFlow" in places; the site uses the product catalogue's "DentaFlow"
 * everywhere. The screens in the pictures use made-up names and figures; no
 * real patient appears here.
 */
export const DENTAFLOW_LANDING_CONTENT: ProductLandingContent = {
  productName: "DentaFlow",
  metadataTitle: "DentaFlow",
  metadataDescription:
    "DentaFlow brings dental records, appointments, treatment plans, dental charting and billing into one connected workspace for dental practices, dentists and specialist dental care teams.",
  hero: {
    identifier: "dentaflow-hero",
    headingLines: ["Better practice.", "Brighter smiles."],
    lede: "Bring dental records, appointments, treatment plans and clinical workflows together in one connected workspace, giving your team more time to focus on every patient's smile.",
    exploreLabel: "Explore Features",
    note: {
      lead: "Built for dental practices, dentists and specialist dental care teams.",
    },
    backgroundPhotograph: `${IMAGE_DIRECTORY}/hero-photo.webp`,
    screens: {
      source: `${IMAGE_DIRECTORY}/hero.webp`,
      width: 2148,
      height: 1547,
      alternativeText:
        "The DentaFlow practice desk showing eighteen visits today, seven procedures and twenty-four active treatment plans, the chair queue for the day, a treatment plan summary and the upcoming dental appointments.",
      tour: {
        hasPointer: true,
        stops: [
          { kind: "target", left: 29.9, top: 24.8, width: 20.1, height: 11.8 },
          { kind: "row", left: 29.9, top: 45.5, width: 62.6, height: 9.3 },
          { kind: "row", left: 29.9, top: 54.8, width: 62.6, height: 9.3 },
          { kind: "target", left: 6.6, top: 43.1, width: 19.5, height: 5.6 },
          { kind: "target", left: 77.7, top: 16.6, width: 14.9, height: 4.7 },
          { kind: "target", left: 6.1, top: 73.4, width: 35.5, height: 20.2 },
        ],
      },
    },
  },
  benefits: {
    identifier: "dentaflow-benefits",
    heading: "A better experience for every part of your dental practice",
    introduction:
      "From the first appointment to the final treatment follow-up, DentaFlow brings the people, information and workflows behind everyday dental care together.",
    items: [
      {
        icon: "patientCard",
        title: "Every patient's dental story",
        description:
          "Keep dental histories, previous treatments and patient information organised in one place.",
      },
      {
        icon: "appointmentCalendar",
        title: "A smoother appointment experience",
        description:
          "Coordinate appointments and practitioner schedules around the needs of your patients and dental team.",
      },
      {
        icon: "clinicalPlan",
        title: "Clearer treatment plans",
        description:
          "Organise proposed treatments, procedures and follow-up visits for a more coordinated care experience.",
      },
      {
        icon: "dental",
        title: "Built around dental workflows",
        description:
          "Bring specialty treatment templates and everyday dental procedures into a workspace tailored to your practice.",
      },
    ],
  },
  features: {
    identifier: "dentaflow-features",
    descriptionSize: "label",
    heading: "Better tools for every stage of dental care.",
    introduction:
      "From examining a single tooth to managing complex treatment plans, DentaFlow brings the clinical and operational tools your dental practice needs into one connected workspace.",
    rows: [
      {
        proportions: "wide-and-narrow",
        height: "tall",
        cards: [
          {
            identifier: "dental-charting",
            title: "Interactive Dental Charting",
            description:
              "Visualise each patient's oral health, document tooth conditions and track treatments directly on a digital dental chart.",
            tone: "forest",
            arrangement: "below",
            placement: "bleed",
            backdropSource: `${IMAGE_DIRECTORY}/arcs-wide.webp`,
            picture: {
              source: `${IMAGE_DIRECTORY}/chart.webp`,
              width: 2085,
              height: 647,
              alternativeText:
                "A dental chart of an adult's thirty-two teeth, with tooth sixteen selected and its condition, existing restoration and proposed treatment listed beside it.",
              tour: {
                hasPointer: true,
                stops: [
                  {
                    kind: "target",
                    left: 10.4,
                    top: 28,
                    width: 5.5,
                    height: 21,
                  },
                  { kind: "row", left: 66.5, top: 46.5, width: 31, height: 12 },
                  { kind: "row", left: 66.5, top: 59.5, width: 31, height: 12 },
                  {
                    kind: "target",
                    left: 52.8,
                    top: 55.5,
                    width: 3.6,
                    height: 13,
                  },
                ],
              },
            },
          },
          {
            identifier: "treatment-planning",
            title: "Dental Treatment Planning",
            description:
              "Create personalised treatment plans, organise procedures into stages and track progress from consultation to completion.",
            tone: "cream",
            arrangement: "below",
            picture: {
              source: `${IMAGE_DIRECTORY}/plan.webp`,
              width: 1365,
              height: 643,
              alternativeText:
                "A treatment plan in three stages: a composite filling that is completed, a root canal that is planned and a crown that is pending, with the estimated total.",
              tour: {
                hasPointer: true,
                stops: [
                  {
                    kind: "row",
                    left: 0.5,
                    top: 15.9,
                    width: 99,
                    height: 22.4,
                  },
                  {
                    kind: "row",
                    left: 0.5,
                    top: 38.3,
                    width: 99,
                    height: 22.9,
                  },
                  {
                    kind: "row",
                    left: 0.5,
                    top: 61.2,
                    width: 99,
                    height: 22.4,
                  },
                  {
                    kind: "target",
                    left: 0.5,
                    top: 83.6,
                    width: 99,
                    height: 16.4,
                  },
                ],
              },
            },
          },
        ],
      },
      {
        proportions: "wide-and-two-narrow",
        height: "short",
        cards: [
          {
            identifier: "chair-management",
            title: "Dental Chair Management",
            description:
              "Coordinate chair availability, practitioner schedules and procedure durations to make better use of your treatment rooms.",
            tone: "panel",
            arrangement: "beside",
            picture: {
              source: `${IMAGE_DIRECTORY}/chairs.webp`,
              width: 1015,
              height: 742,
              alternativeText:
                "The treatment room schedule showing three dental chairs, each with its dentist, booked procedures and open slots.",
              tour: {
                hasPointer: true,
                stops: [
                  {
                    kind: "row",
                    left: 6.2,
                    top: 23.3,
                    width: 42.6,
                    height: 13.4,
                  },
                  {
                    kind: "target",
                    left: 50.6,
                    top: 23.3,
                    width: 42.9,
                    height: 13.4,
                  },
                  {
                    kind: "row",
                    left: 6.2,
                    top: 49.6,
                    width: 42.6,
                    height: 13.4,
                  },
                  {
                    kind: "row",
                    left: 50.6,
                    top: 49.6,
                    width: 42.9,
                    height: 13.4,
                  },
                  {
                    kind: "target",
                    left: 50.6,
                    top: 75.5,
                    width: 42.9,
                    height: 13.4,
                  },
                ],
              },
            },
          },
          {
            identifier: "periodontal-charting",
            title: "Periodontal Charting",
            description:
              "Record pocket depths, gum recession and bleeding to monitor periodontal health over time.",
            tone: "cream",
            arrangement: "text",
          },
          {
            identifier: "dental-imaging",
            title: "Dental Imaging",
            description:
              "Keep dental X-rays, intraoral photographs and clinical images connected to the patient's treatment records.",
            tone: "panel",
            arrangement: "text",
          },
        ],
      },
      {
        proportions: "wider-and-narrow",
        height: "short",
        cards: [
          {
            identifier: "estimates-and-billing",
            title: "Treatment Estimates & Billing",
            description:
              "Prepare itemised treatment estimates, manage procedure-based charges and track payments across multiple treatment visits.",
            tone: "panel",
            arrangement: "beside",
            placement: "bleed",
            picture: {
              source: `${IMAGE_DIRECTORY}/estimate.webp`,
              width: 1370,
              height: 675,
              alternativeText:
                "A treatment estimate listing three procedures with their teeth and costs, and the total estimate, the amount paid and the balance due.",
              tour: {
                hasPointer: true,
                stops: [
                  {
                    kind: "row",
                    left: 3.5,
                    top: 30.5,
                    width: 93.5,
                    height: 14.5,
                  },
                  {
                    kind: "row",
                    left: 3.5,
                    top: 45.4,
                    width: 93.5,
                    height: 14.9,
                  },
                  {
                    kind: "row",
                    left: 3.5,
                    top: 60.3,
                    width: 93.5,
                    height: 14.9,
                  },
                  {
                    kind: "target",
                    left: 36.5,
                    top: 80,
                    width: 30,
                    height: 19,
                  },
                ],
              },
            },
          },
          {
            identifier: "recall-and-preventive-care",
            title: "Recall & Preventive Care",
            description:
              "Keep patients on track with routine dental examinations, cleaning appointments and post-treatment follow-ups.",
            tone: "forest",
            arrangement: "text",
            backdropSource: `${IMAGE_DIRECTORY}/arcs-narrow.webp`,
          },
        ],
      },
    ],
  },
  audiences: {
    identifier: "dentaflow-audiences",
    heading: "Better tools for the people behind every smile.",
    introduction:
      "From independent dental practices to specialist dental care teams, DentaFlow brings everyday practice management and treatment workflows into one connected workspace.",
  },
};
