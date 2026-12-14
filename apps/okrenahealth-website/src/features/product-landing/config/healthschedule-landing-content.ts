import type { ProductLandingContent } from "~/features/product-landing/types/product-landing-content";

const IMAGE_DIRECTORY = "/images/healthschedule";

/**
 * The HealthSchedule page, worded as in the Figma design. The screens in the
 * pictures use made-up names and figures; no real patient appears here.
 */
export const HEALTHSCHEDULE_LANDING_CONTENT: ProductLandingContent = {
  productName: "HealthSchedule",
  metadataTitle: "HealthSchedule",
  metadataDescription:
    "HealthSchedule brings patient registration, appointments, live waiting room queues, triage, consultations and multi-branch operations into one connected workspace for African hospitals and clinics.",
  hero: {
    identifier: "healthschedule-hero",
    headingLines: ["Less time managing.", "More time caring"],
    lede: "Bring patient registration, appointments, live waiting room queues, triage, clinical consultations, and multi-branch operations into one calm, connected workspace built for African hospitals and clinics.",
    exploreLabel: "Explore Features",
    note: {
      lead: "Designed for multi-department outpatient teams",
      detail: "Front desk, triage, doctors, and cashiers",
    },
    backgroundPhotograph: `${IMAGE_DIRECTORY}/hero-photo.webp`,
    screens: {
      source: `${IMAGE_DIRECTORY}/hero-screens.webp`,
      width: 2104,
      height: 1529,
      alternativeText:
        "The HealthSchedule front desk screen showing twelve patients waiting, the longest wait of eighteen minutes, the people in the building with their triage level, a check-in notice and the next appointments.",
      tour: {
        hasPointer: true,
        stops: [
          { kind: "target", left: 29.3, top: 25.1, width: 20.5, height: 12.6 },
          { kind: "row", left: 29.5, top: 47.2, width: 63.9, height: 9.5 },
          { kind: "row", left: 29.5, top: 56.7, width: 63.9, height: 9.5 },
          { kind: "target", left: 5.6, top: 42.8, width: 19.9, height: 5.7 },
          { kind: "target", left: 79.6, top: 16.1, width: 14, height: 4.9 },
          { kind: "target", left: 43.4, top: 71.1, width: 51.5, height: 23.1 },
        ],
      },
    },
  },
  benefits: {
    identifier: "healthschedule-benefits",
    heading: "A better experience for every part of your practice.",
    introduction:
      "From the moment a patient walks up to the front desk to the moment their follow-up is booked, HealthSchedule keeps receptionists, triage nurses, doctors, and cashiers working from the same live view.",
    items: [
      {
        icon: "patientRecords",
        title: "Complete patient context in seconds",
        description:
          "Replace scattered paper folders and duplicate registrations with searchable patient profiles covering visit history, allergies, consents, and billing.",
      },
      {
        icon: "scheduling",
        title: "Clearer schedules and fewer missed visits",
        description:
          "Coordinate clinician calendars, appointment types, and SMS or WhatsApp reminders so outpatient days run predictably across every department.",
      },
      {
        icon: "queue",
        title: "Transparent queues and structured triage",
        description:
          "Track every patient in the building from check-in through vital signs and doctor review, automatically prioritising emergency and urgent cases.",
      },
      {
        icon: "branches",
        title: "Designed for multi-branch care teams",
        description:
          "Manage departments, role-based access, sensitive-record audit logs, and direct handoffs to laboratory, imaging, and pharmacy teams.",
      },
    ],
  },
  features: {
    identifier: "healthschedule-features",
    descriptionSize: "body",
    hasNarrowIntroduction: true,
    heading: "Better tools for every part of healthcare.",
    introduction:
      "From managing patients and delivering diagnostics to sourcing medical supplies and making payments, our solutions work together to make healthcare simpler and more connected.",
    rows: [
      {
        proportions: "wide-and-narrow",
        height: "tall",
        cards: [
          {
            identifier: "patient-management",
            title: "Patient management",
            description:
              "Find patient information quickly, prevent duplicate records and keep every visit, medical history and clinical detail together.",
            tone: "forest",
            arrangement: "below",
            placement: "bleed",
            backdropSource: `${IMAGE_DIRECTORY}/arcs-wide.webp`,
            picture: {
              source: `${IMAGE_DIRECTORY}/patient-management.webp`,
              width: 2091,
              height: 729,
              alternativeText:
                "The patient search screen finding four sound-alike matches for a name, each with a folder number and a check in button.",
              tour: {
                hasPointer: true,
                stops: [
                  {
                    kind: "target",
                    left: 4.7,
                    top: 26.7,
                    width: 90.5,
                    height: 14.0,
                  },
                  {
                    kind: "row",
                    left: 4.6,
                    top: 46.5,
                    width: 91,
                    height: 20.6,
                  },
                  {
                    kind: "target",
                    left: 84.1,
                    top: 72,
                    width: 9.3,
                    height: 11.5,
                  },
                  {
                    kind: "row",
                    left: 4.6,
                    top: 67.5,
                    width: 91,
                    height: 20.6,
                  },
                ],
              },
            },
          },
          {
            identifier: "appointments-and-scheduling",
            title: "Appointments & Scheduling",
            description:
              "Coordinate appointments, manage clinician availability and keep patients informed about upcoming visits.",
            tone: "peach",
            arrangement: "below",
            placement: "bleed",
            picture: {
              source: `${IMAGE_DIRECTORY}/appointments-and-scheduling.webp`,
              width: 1371,
              height: 726,
              alternativeText:
                "The day's appointments with booked, arrived, missed and moved totals, and a form to book an appointment with a clinician and a time.",
              tour: {
                hasPointer: true,
                stops: [
                  {
                    kind: "target",
                    left: 25.2,
                    top: 20.7,
                    width: 22,
                    height: 16.5,
                  },
                  {
                    kind: "row",
                    left: 0.7,
                    top: 39.3,
                    width: 97.6,
                    height: 15.3,
                  },
                  {
                    kind: "target",
                    left: 3.5,
                    top: 71.9,
                    width: 46,
                    height: 15.7,
                  },
                  {
                    kind: "target",
                    left: 11.6,
                    top: 91.5,
                    width: 7.2,
                    height: 8.5,
                  },
                  {
                    kind: "target",
                    left: 79.4,
                    top: 91.3,
                    width: 17.3,
                    height: 8.7,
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
            identifier: "queue-and-triage",
            title: "Queue & Triage",
            description:
              "Track patient arrivals, manage waiting times and prioritise patients based on their care needs.",
            tone: "mint",
            arrangement: "beside",
            textWidth: "wide",
            picture: {
              source: `${IMAGE_DIRECTORY}/queue-and-triage.webp`,
              width: 834,
              height: 684,
              alternativeText:
                "The live queue of patients in the building with their stage, and a vital signs and triage panel with an emergency band.",
              tour: {
                hasPointer: true,
                stops: [
                  { kind: "row", left: 6.1, top: 12.3, width: 91, height: 22 },
                  {
                    kind: "target",
                    left: 66.5,
                    top: 20.6,
                    width: 27.7,
                    height: 4.4,
                  },
                  {
                    kind: "row",
                    left: 6.1,
                    top: 34.2,
                    width: 91,
                    height: 17.5,
                  },
                  {
                    kind: "target",
                    left: 3.6,
                    top: 82,
                    width: 30,
                    height: 6.1,
                  },
                ],
              },
            },
          },
          {
            identifier: "clinical-records",
            title: "Clinical Records",
            description:
              "Give clinicians the patient history, consultation notes and clinical information they need to make informed decisions.",
            tone: "sand",
            arrangement: "text",
          },
          {
            identifier: "orders-and-referrals",
            title: "Orders & Referrals",
            description:
              "Coordinate diagnostic requests, prescriptions and referrals across departments and external healthcare providers",
            tone: "mint",
            arrangement: "text",
          },
        ],
      },
      {
        proportions: "wider-and-narrow",
        height: "short",
        cards: [
          {
            identifier: "facility-management",
            title: "Facility Management",
            description:
              "Manage branches, departments, staff permissions and everyday operations from one connected system.",
            tone: "sage",
            arrangement: "beside",
            textWidth: "narrow",
            placement: "bleed",
            picture: {
              source: `${IMAGE_DIRECTORY}/facility-management.webp`,
              width: 1428,
              height: 738,
              alternativeText:
                "The branches and team screen with two branches and a list of staff, their roles and the branches they can reach.",
              tour: {
                hasPointer: true,
                stops: [
                  {
                    kind: "target",
                    left: 2.7,
                    top: 21.5,
                    width: 48.1,
                    height: 19.1,
                  },
                  {
                    kind: "target",
                    left: 52.5,
                    top: 21.5,
                    width: 44.5,
                    height: 19.1,
                  },
                  {
                    kind: "row",
                    left: 2.5,
                    top: 44.7,
                    width: 94.5,
                    height: 16.3,
                  },
                  {
                    kind: "row",
                    left: 2.5,
                    top: 61,
                    width: 94.5,
                    height: 16.3,
                  },
                  {
                    kind: "row",
                    left: 2.5,
                    top: 77.2,
                    width: 94.5,
                    height: 16.3,
                  },
                ],
              },
            },
          },
          {
            identifier: "reports-and-operations",
            title: "Reports & Operations",
            description:
              "Track patient activity, service performance and financial trends in one place, giving your team the insights needed to make better operational decisions.",
            tone: "forest",
            arrangement: "text",
            backdropSource: `${IMAGE_DIRECTORY}/arcs-narrow.webp`,
          },
        ],
      },
    ],
  },
  audiences: {
    identifier: "healthschedule-audiences",
    heading: "Different facilities. One better way to deliver care.",
    introduction:
      "From independent clinics to large hospitals and community health centres, HealthSchedule brings patient care, clinical workflows and everyday operations together, with tools that fit the way your facility works.",
  },
};
