import { COMPANY_OFFICE_ADDRESS } from "~/config/company-office";

/**
 * Copy for the About us page, worded as in Figma. Company facts here
 * (registration number, founding date, address) come from the design and
 * need confirming by an accountable company owner before launch. The
 * OkrenaWallet line names no partner until the licensed partner is confirmed.
 */
export const ABOUT_PAGE_CONTENT = {
  title: "About us",
  metadataDescription:
    "Okrena Health is a Lagos-based health technology company building dependable digital tools for healthcare facilities across Africa.",
  heading: "Building the digital infrastructure of African healthcare",
  introductionParagraphs: [
    "Okrena Health is a Lagos-based health technology company building dependable digital tools for healthcare facilities across Africa.",
    "Founded as Healthalyst Africa, we became Okrena Health in November 2026. The name changed. The purpose did not.",
  ],
  whyWeExist: {
    identifier: "why-we-exist",
    heading: "Why we exist",
    paragraphs: [
      "Too much of healthcare still runs on paper files, phone calls and memory. Records get lost between departments. Test results travel by hand. Patients repeat their story at every desk, and staff spend hours on work that software should carry.",
      "Most health software was designed for other places. It assumes steady power, constant internet, booked appointments and insured patients. Care here looks different: walk-in patients, self-pay patients, shared devices and connections that drop.",
      "We build for care as it is delivered here, so that clinicians can spend their time on patients.",
    ],
    photographs: {
      reception: {
        source: "/images/about/reception.webp",
        alternative:
          "A front desk coordinator welcoming a patient at a clinic reception in Lagos.",
      },
      laboratory: {
        source: "/images/about/laboratory.webp",
        alternative:
          "A laboratory scientist analysing samples and logging results on a computer.",
      },
      consultation: {
        source: "/images/about/consultation.webp",
        alternative:
          "A doctor consulting warmly with a patient in a bright outpatient room.",
      },
    },
  },
  mission: {
    identifier: "our-mission",
    heading: "Our mission",
    statement:
      "A healthier, more connected Africa, where every facility has dependable digital tools and every patient's information is where their care team needs it.",
  },
  whatWeBuild: {
    identifier: "what-we-build",
    heading: "What we build",
    introduction:
      "Each product is built for one part of healthcare and can run alone. Together they share one patient record, so a referral, a test request or a prescription moves between departments without retyping.",
  },
  howWeWork: {
    identifier: "how-we-work",
    heading: "How we work with a facility",
    photograph: {
      source: "/images/about/onboarding.webp",
      alternative:
        "A specialist training hospital nurses and front desk staff on Okrena Health during onboarding.",
    },
    steps: [
      {
        title: "Learn.",
        description:
          "We study how your teams work before we configure anything.",
      },
      {
        title: "Configure.",
        description:
          "We set the product up around your services, departments and staff roles.",
      },
      {
        title: "Connect.",
        description: "We link it to the systems you already use.",
      },
      {
        title: "Train and support.",
        description: "We train your staff and stay with them from launch.",
      },
    ],
  },
  whatWeStandFor: {
    identifier: "what-we-stand-for",
    heading: "What we stand for",
  },
  whoWeAreNot: {
    identifier: "who-we-are-not",
    heading: "Who we are not",
    statement:
      "Okrena Health is a technology company. We are not a hospital, laboratory, pharmacy, health insurer or bank. We do not diagnose, treat or prescribe. Care is always provided by the licensed facilities and professionals who use our products. Money in an OkrenaWallet is held by our licensed financial partner, not by us.",
  },
  companyDetails: {
    identifier: "company-details",
    heading: "Company details",
    registration:
      "Healthalyst Africa Limited, trading as Okrena Health. Registered in Nigeria with the Corporate Affairs Commission (RC 1851553).",
    office:
      "11 Adenubi Close, off Majekodunmi Street, off Allen Avenue, Ikeja, Lagos, Nigeria",
    map: {
      embedSource: `https://maps.google.com/maps?q=${encodeURIComponent(
        COMPANY_OFFICE_ADDRESS.mapQuery
      )}&z=16&hl=en&output=embed`,
      title: "Map of the Okrena Health office in Ikeja, Lagos",
    },
  },
  closing: {
    identifier: "work-with-us",
    heading: "Work with us",
    description:
      "If you run a healthcare facility, contact us to arrange a walkthrough. We reply within two business days.",
  },
} as const;

/** What each product is for, as the "What we build" section words it. */
export const ABOUT_PRODUCT_SUMMARIES: readonly {
  productName: string;
  title: string;
  description: string;
}[] = [
  {
    productName: "HealthSchedule",
    title: "HealthSchedule, for hospitals and clinics.",
    description:
      "Patient records, appointments, queues and triage, clinical workflows and referrals, billing, payments and HMO management.",
  },
  {
    productName: "LabConnect",
    title: "LabConnect, for medical laboratories.",
    description:
      "Test requests, sample collection and tracking, quality control, result validation and reporting.",
  },
  {
    productName: "PharmaDesk",
    title: "PharmaDesk, for pharmacies.",
    description:
      "Stock control, prescription verification, dispensing, and batch and expiry tracking.",
  },
  {
    productName: "DentaFlow",
    title: "DentaFlow, for dental practices.",
    description:
      "Dental records, treatment planning, specialty templates and procedure workflows.",
  },
  {
    productName: "ImagingHub",
    title: "ImagingHub, for imaging and diagnostic centres.",
    description:
      "Imaging requests and referrals, exam scheduling, radiology reporting and results.",
  },
  {
    productName: "MedSupply",
    title: "MedSupply, for facilities and medical suppliers.",
    description:
      "Supplier discovery, procurement, order management and tracking.",
  },
  {
    productName: "OkrenaWallet",
    title: "OkrenaWallet, for patients and facilities.",
    description:
      "A healthcare wallet for paying for services at facilities that use Okrena. Wallet services are provided by our licensed financial partner.",
  },
  {
    productName: "My Okrena",
    title: "My Okrena, for patients and individuals.",
    description:
      "A mobile app for finding facilities, booking appointments and paying for care.",
  },
];

/** The principles in "What we stand for", with the icon each is shown by. */
export const ABOUT_PRINCIPLES: readonly {
  icon:
    | "patientSafety"
    | "privacy"
    | "honesty"
    | "localRealities"
    | "facility"
    | "legal";
  title: string;
  description: string;
}[] = [
  {
    icon: "patientSafety",
    title: "Patient safety first.",
    description:
      "Our software supports clinical judgement. It never replaces it. Practising doctors review our designs.",
  },
  {
    icon: "privacy",
    title: "Privacy by design.",
    description:
      "Health records are the most sensitive information a facility holds. Staff see only what their role needs, and access to patient records is logged.",
  },
  {
    icon: "honesty",
    title: "Honesty.",
    description:
      "We say plainly what each product does and what software cannot do.",
  },
  {
    icon: "localRealities",
    title: "Built for local realities.",
    description:
      "We design for low connectivity, shared devices, walk-in patients and self-pay care.",
  },
  {
    icon: "facility",
    title: "The facility stays in control.",
    description:
      "A facility's records belong to the facility and its patients. We do not sell personal data, and we do not use patient records for advertising.",
  },
  {
    icon: "legal",
    title: "Respect for the law.",
    description:
      "We work to the Nigeria Data Protection Act 2023, the National Health Act 2014 and the rules of the regulators our customers answer to.",
  },
];
