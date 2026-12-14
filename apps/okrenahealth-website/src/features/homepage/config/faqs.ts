import type { FAQ } from "~/features/homepage/types/faq";

export const FAQS: FAQ[] = [
  {
    question: "What kinds of institutions does Okrena Health work with?",
    answer:
      "We work with the full spectrum of healthcare providers: hospitals and clinics, diagnostic laboratories, pharmacies, dental practices, radiology and imaging centres, and medical equipment suppliers and institutions. Each has a dedicated product built for their specific workflows, and patients are served through My Okrena and OkrenaWallet.",
  },
  {
    question:
      "Is Okrena Health a patient-facing platform or a consumer application?",
    answer:
      "Mainly neither. Okrena Health is a health technology company that builds and deploys the digital infrastructure healthcare institutions use to run their operations. For patients, My Okrena is a mobile app to find nearby healthcare facilities, book appointments and pay with OkrenaWallet, connected to the institutions we serve.",
  },
  {
    question: "Do your eight products work together as a connected system?",
    answer:
      "Yes. Interoperability is a core architectural principle, not a bolt-on feature. A patient record created in HealthSchedule is accessible in LabConnect and PharmaDesk. A radiology referral initiated in ImagingHub connects back to the originating clinician in HealthSchedule. A patient can book through My Okrena and pay with OkrenaWallet. The suite is modular but unified.",
  },
  {
    question: "How does the technology handle low-connectivity environments?",
    answer:
      "Every platform we build is engineered with an offline-first architecture. Core scheduling, record access, and dispensing functions operate with intermittent connectivity. Where internet access is unavailable, short message service and unstructured supplementary service data fallback protocols ensure continuity. We design for the continent's infrastructure reality.",
  },
  {
    question:
      "Can the platforms be customised for our institution's specific needs?",
    answer:
      "Yes. Our core platforms are production-ready and deployable, but we offer deep configuration and customisation layers for institutions with specific workflow requirements, existing legacy systems, branding standards, or regulatory compliance needs.",
  },
  {
    question: "How does an institution begin working with Okrena Health?",
    answer:
      "Submit an enquiry through our contact form. Our team will reach out to schedule a discovery consultation, a structured conversation to understand your institution's context, identify the right products, and outline an implementation approach. We work with institutions of all sizes and budgets.",
  },
];
