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
    items: [
      {
        identifier: "patient-records",
        heading: "Every patient. One organised record.",
        description:
          "Find returning patients instantly with sound-alike search, prevent duplicate folders as you type, and keep demographics, NIN, paper folder numbers, allergies, and visit timelines together in one structured profile.",
        points: [
          "Live duplicate detection and sound-alike name search at registration",
          "Support for legacy paper folder numbers, NIN, and age-only registration",
          "Prominent life-threatening allergy alerts and restricted-record privacy controls",
          "Unified patient tabs for notes, problems, tests, consents, documents, and bills",
        ],
        picture: {
          source: `${IMAGE_DIRECTORY}/patient-records.webp`,
          width: 1950,
          height: 1588,
          alternativeText:
            "A patient search for the letters jos showing four sound-alike matches with a check-in button each, above a patient record with a life-threatening allergy alert.",
          tour: {
            hasPointer: true,
            stops: [
              {
                kind: "target",
                left: 6.8,
                top: 17.6,
                width: 86.5,
                height: 6.8,
              },
              { kind: "row", left: 6.9, top: 26.9, width: 86.2, height: 9.6 },
              { kind: "row", left: 6.9, top: 36.5, width: 86.2, height: 9.6 },
              { kind: "target", left: 81.2, top: 38.7, width: 10, height: 5.1 },
              {
                kind: "target",
                left: 6.3,
                top: 74.9,
                width: 87.4,
                height: 6.5,
              },
            ],
          },
        },
      },
      {
        identifier: "appointments",
        heading: "Make every appointment count.",
        description:
          "Coordinate outpatient appointments, manage clinician availability and time off, and give front-desk teams an immediate view of who has arrived, who is running late, and which bookings need moving.",
        points: [
          "Day-at-a-glance schedule with booked, arrived, missed, and cancelled totals",
          "Assign a specific clinician or route flexibly to Anyone free by department",
          "Configurable appointment types, calendar templates, and public holiday blocks",
          "Automated patient appointment reminders with opt-out preference tracking",
        ],
        picture: {
          source: `${IMAGE_DIRECTORY}/appointments.webp`,
          width: 1950,
          height: 1601,
          alternativeText:
            "The day's appointments with twenty-eight booked and nineteen arrived, and a form for booking a follow-up review with a clinician and a time.",
          tour: {
            hasPointer: true,
            stops: [
              { kind: "row", left: 3.8, top: 26.9, width: 91.4, height: 10.4 },
              { kind: "row", left: 3.8, top: 37.3, width: 91.4, height: 10.4 },
              { kind: "row", left: 3.8, top: 47.7, width: 91.4, height: 10.4 },
              {
                kind: "target",
                left: 6.3,
                top: 71.7,
                width: 42.9,
                height: 9.6,
              },
              { kind: "target", left: 14, top: 83.9, width: 6.9, height: 4.7 },
              {
                kind: "target",
                left: 77.4,
                top: 83.5,
                width: 16.3,
                height: 5.4,
              },
            ],
          },
        },
      },
      {
        identifier: "queues-and-triage",
        heading: "Keep every waiting room calm and moving.",
        description:
          "See every patient currently in the building, measure wait times against facility targets, and record structured vital signs with clear Emergency, Urgent, and Routine triage bands so critical patients are seen first.",
        points: [
          "Live In the building now queue tracking check-in, vitals, and doctor stages",
          "Real-time wait-time alerts when patients wait longer than your target threshold",
          "Structured nursing triage capturing BP, pulse, temperature, SpO2, glucose, and pain",
          "One-click check-in for both booked appointments and walk-in patients",
        ],
        picture: {
          source: `${IMAGE_DIRECTORY}/queue-and-triage.webp`,
          width: 1974,
          height: 1530,
          alternativeText:
            "A live queue of three patients marked Emergency, Urgent and Routine with their waiting times, above a vital signs form with temperature, pulse, blood pressure and oxygen level.",
          tour: {
            hasPointer: true,
            stops: [
              { kind: "row", left: 8.4, top: 12.5, width: 85.4, height: 15.1 },
              { kind: "row", left: 8.4, top: 30, width: 85.4, height: 15.5 },
              { kind: "target", left: 65.2, top: 38, width: 26.5, height: 4.9 },
              { kind: "target", left: 72.8, top: 70.8, width: 21, height: 9.2 },
              {
                kind: "target",
                left: 6.2,
                top: 82.4,
                width: 28.4,
                height: 6.1,
              },
            ],
          },
        },
      },
      {
        identifier: "consultations",
        heading: "Give clinicians clarity the moment a patient enters.",
        description:
          "Doctors call the next waiting patient from a focused consultation workspace where triage vitals, allergies, previous notes, diagnoses, and structured templates sit side by side, backed by logged access for sensitive records.",
        points: [
          "Dedicated doctor queue with one-click Call next patient workflow",
          "Complete triage vitals summary and allergy warnings pinned above the clinical note",
          "Customisable specialty note templates, coded diagnoses, and longitudinal timelines",
          "Automatic audit logging whenever restricted or sensitive patient records are opened",
        ],
        picture: {
          source: `${IMAGE_DIRECTORY}/consultation.webp`,
          width: 1908,
          height: 1241,
          alternativeText:
            "The consultation screen with a call next patient button, the waiting list, the patient's vital signs and allergy warning, a clinical note and a notice that access to the record is logged.",
          tour: {
            hasPointer: true,
            stops: [
              { kind: "target", left: 5.2, top: 20.8, width: 27.2, height: 7 },
              {
                kind: "target",
                left: 5.2,
                top: 30.2,
                width: 27.2,
                height: 13.4,
              },
              {
                kind: "target",
                left: 36.9,
                top: 28.3,
                width: 57.2,
                height: 23.9,
              },
              {
                kind: "target",
                left: 36.9,
                top: 55.1,
                width: 57.2,
                height: 30.8,
              },
              {
                kind: "target",
                left: 3.1,
                top: 75.8,
                width: 93.7,
                height: 15.5,
              },
            ],
          },
        },
      },
      {
        identifier: "orders-and-results",
        heading: "Connect every order to diagnostics and pharmacy.",
        description:
          "Order laboratory tests, radiology scans, and prescriptions directly inside the consultation. Results return to the clinician's Results to review inbox automatically, eliminating lost request slips and manual transcription.",
        points: [
          "Direct test ordering linked to your facility's configured Tests and scans catalogue",
          "Central Results to review queue flagging abnormal or urgent findings immediately",
          "Seamless electronic referrals across departments, LabConnect, ImagingHub, and PharmaDesk",
          "Full patient visibility of completed diagnostic reports inside the timeline",
        ],
        picture: {
          source: `${IMAGE_DIRECTORY}/orders-and-results.webp`,
          width: 1974,
          height: 1338,
          alternativeText:
            "Clinical orders routed to the laboratory, imaging and pharmacy desks, with a results to review panel showing blood test values and a mark reviewed button.",
          tour: {
            hasPointer: true,
            stops: [
              { kind: "row", left: 8.4, top: 14.3, width: 85.4, height: 13.6 },
              { kind: "row", left: 8.4, top: 30.2, width: 85.4, height: 13.6 },
              { kind: "row", left: 8.4, top: 46, width: 85.4, height: 13.6 },
              {
                kind: "target",
                left: 65.2,
                top: 67.6,
                width: 28.6,
                height: 11,
              },
              {
                kind: "target",
                left: 77.1,
                top: 81.3,
                width: 16.7,
                height: 5.5,
              },
            ],
          },
        },
      },
      {
        identifier: "billing-and-branches",
        heading: "Run one clinic or a multi-branch hospital network.",
        description:
          "Standardise service pricing, handle self-pay and HMO billing cleanly at the cashier desk, and govern staff roles, clinical licences, and branch permissions from a single organisation control centre.",
        points: [
          "Transparent cashier queue linked to consultations, tests, and configured service prices",
          "Multi-branch switching across main hospitals and annex clinics with per-branch departments",
          "Granular role-based access for Owners, Administrators, Front desk, Nurses, Doctors, and Records",
          "Built-in staff licence tracking and branch-scoped access reviews",
        ],
        picture: {
          source: `${IMAGE_DIRECTORY}/billing-and-branches.webp`,
          width: 1974,
          height: 1500,
          alternativeText:
            "A hospital's branches and team members with their roles and branch access, above a cashier screen showing a paid visit with its itemised charges and total.",
          tour: {
            hasPointer: true,
            stops: [
              {
                kind: "target",
                left: 6.2,
                top: 12.8,
                width: 41.9,
                height: 11.2,
              },
              {
                kind: "target",
                left: 49.7,
                top: 12.8,
                width: 41.9,
                height: 11.2,
              },
              { kind: "row", left: 6.4, top: 26.6, width: 85.1, height: 9.7 },
              { kind: "row", left: 6.4, top: 36.3, width: 85.1, height: 9.7 },
              { kind: "row", left: 6.4, top: 55.7, width: 85.1, height: 9.5 },
              { kind: "row", left: 6.2, top: 84.6, width: 87.5, height: 3.6 },
            ],
          },
        },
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
