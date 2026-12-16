import type { MarketingLegalDocumentSection } from "@okrenahealth/ui/components/marketing-legal-document";

/**
 * The supplied Figma policy still contains bracketed legal and vendor details.
 * Keep those markers visible until the company confirms the final information.
 */
export const PRIVACY_POLICY_CONTENT = {
  title: "Privacy Policy",
  documentHeading: "Okrena Health Privacy Policy",
  effectiveDate: "15/12/2026",
  lastUpdated: "15/12/2026",
  metadataDescription:
    "Read how Okrena Health collects, uses, protects and retains personal data, and how to exercise your privacy rights.",
  introduction:
    "This policy explains what personal data Okrena Health collects, why, who sees it, how long we keep it and what rights you have. It follows the Nigeria Data Protection Act 2023 (NDPA) and the General Application and Implementation Directive 2025 (GAID).",
  keyPointsHeading: "In short:",
  keyPoints: [
    "Health records in our products belong to the healthcare facility and its patients. We process them only on the facility's instructions.",
    "We do not sell personal data. We do not use patient records for advertising.",
    "We collect only what we need, and staff see only what their role requires.",
    "You can ask to see, correct or delete your data, and you can complain to the Nigeria Data Protection Commission.",
  ],
  sections: [
    {
      identifier: "who-we-are",
      heading: "Who we are",
      content: [
        {
          type: "paragraph",
          content:
            "[Registered company name], trading as Okrena Health, RC 1851553, at 11 Adenubi Close, off Majekodunmi Street, off Allen Avenue, Ikeja, Lagos, Nigeria.",
        },
        {
          type: "paragraph",
          content: {
            leadIn: "Data Protection Officer:",
            text: "[name], [privacy@okrenahealth.com], +234 813 618 7042.",
          },
        },
        {
          type: "paragraph",
          content:
            "[We are registered with the Nigeria Data Protection Commission. Registration number: ...]",
        },
      ],
    },
    {
      identifier: "our-role-depends-on-the-data",
      heading: "Our role depends on the data",
      content: [
        {
          type: "paragraph",
          content:
            "A controller decides why and how personal data is used. A processor handles data on a controller's instructions.",
        },
        {
          type: "bullet-list",
          items: [
            {
              leadIn:
                "Patient records and other data a facility enters into HealthSchedule, LabConnect, PharmaDesk, DentaFlow or ImagingHub.",
              text: "The facility is the controller. We are its processor and act on its written instructions under a data processing agreement.",
            },
            {
              leadIn: "Facility staff logins and activity logs.",
              text: "The facility is the controller and we are its processor. We also use this data as a controller to keep the services secure.",
            },
            {
              leadIn:
                "Website, contact form, newsletter and question assistant data.",
              text: "Okrena Health is the controller.",
            },
            {
              leadIn: "My Okrena account and app data.",
              text: "Okrena Health is the controller for your account. The facility controls the clinical records it shares with you in the app.",
            },
            {
              leadIn: "OkrenaWallet data.",
              text: "Okrena Health and [name of licensed partner] are each a controller for their own legal duties.",
            },
            {
              leadIn: "MedSupply buyer and supplier data.",
              text: "Okrena Health is the controller.",
            },
            {
              leadIn: "Job applications.",
              text: "Okrena Health is the controller.",
            },
          ],
        },
        {
          type: "paragraph",
          content:
            "If you are a patient and your question is about a record held by a hospital, laboratory, pharmacy or clinic, contact that facility first. If you contact us, we will pass your request to the facility and help it respond.",
        },
      ],
    },
    {
      identifier: "what-we-collect",
      heading: "What we collect",
      content: [
        {
          type: "bullet-list",
          items: [
            {
              leadIn: "When you visit our website.",
              text: "Device and browser type, IP address, pages viewed, and cookie data (see section 13).",
            },
            {
              leadIn:
                "When you use a contact or sign-up form or subscribe to the newsletter.",
              text: "Name, work email, phone number, role, organisation, institution type, state, products of interest and your message.",
            },
            {
              leadIn: "When you message us on WhatsApp, phone or email.",
              text: "Your number or address and what you tell us.",
            },
            {
              leadIn: "When you use the website question assistant.",
              text: "The questions you type and the answers given. Please do not enter health or patient information.",
            },
            {
              leadIn: "When a facility sets up staff accounts.",
              text: "Name, role, professional registration details, work contact details, login records and activity logs.",
            },
            {
              leadIn: "When a facility uses our products.",
              text: "Patient identity and contact details, next of kin, appointment and visit records, clinical notes, vital signs, diagnoses, test requests and results, imaging reports, prescriptions and dispensing records, dental records, and HMO and billing details.",
            },
            {
              leadIn: "When you use My Okrena.",
              text: "Name, date of birth, sex, phone number, email, location if you allow it, bookings, the facilities you link to, and records those facilities share with you.",
            },
            {
              leadIn: "When you use OkrenaWallet.",
              text: "The identity details financial rules require, collected and checked by [name of licensed partner], and your wallet transactions and balance.",
            },
            {
              leadIn: "When you buy or sell on MedSupply.",
              text: "Business details, licences, contact persons, orders, delivery addresses and payment records.",
            },
            {
              leadIn: "When you apply for a job.",
              text: "CV, qualifications, references and interview notes.",
            },
          ],
        },
        {
          type: "paragraph",
          content:
            "Health data is sensitive personal data under the NDPA. We treat it with the highest level of care.",
        },
        {
          type: "paragraph",
          content:
            "We get data from you directly, from the facility that cares for you, from your employer if you are staff of a facility, and from our payment and identity-check partners.",
        },
      ],
    },
    {
      identifier: "why-we-use-it-and-our-lawful-basis",
      heading: "Why we use it and our lawful basis",
      content: [
        {
          type: "bullet-list",
          items: [
            {
              leadIn: "To answer enquiries and arrange walkthroughs.",
              text: "Your consent, or steps taken at your request before a contract.",
            },
            {
              leadIn: "To send our newsletter and product news.",
              text: "Your consent. You can unsubscribe at any time.",
            },
            {
              leadIn:
                "To create and run accounts, provide the products and give support.",
              text: "Performance of a contract.",
            },
            {
              leadIn: "To process patient records for a facility.",
              text: "The facility's lawful basis. This is normally the provision of healthcare by professionals bound by confidentiality, the patient's explicit consent, or protection of the patient's vital interests in an emergency.",
            },
            {
              leadIn: "To show your records and bookings in My Okrena.",
              text: "Your explicit consent and performance of our contract with you.",
            },
            {
              leadIn: "To provide wallet payments and prevent fraud.",
              text: "Performance of a contract, and legal obligations on us and the licensed partner.",
            },
            {
              leadIn:
                "To process MedSupply orders and check sellers' and buyers' licences.",
              text: "Performance of a contract and legal obligation.",
            },
            {
              leadIn:
                "To keep the services secure, keep access logs and investigate misuse.",
              text: "Legal obligation, and our legitimate interest in protecting records.",
            },
            {
              leadIn:
                "To fix faults and improve the products, using data that does not identify patients.",
              text: "Legitimate interest.",
            },
            {
              leadIn: "To keep tax, accounting and regulatory records.",
              text: "Legal obligation.",
            },
            {
              leadIn: "To assess job applications.",
              text: "Steps taken at your request before a contract.",
            },
          ],
        },
        {
          type: "paragraph",
          content:
            "Where we rely on consent, you can withdraw it at any time. Withdrawal does not affect what was done before.",
        },
      ],
    },
    {
      identifier: "what-we-do-not-do",
      heading: "What we do not do",
      bulletPoints: [
        "We do not sell or rent personal data.",
        "We do not use patient records for advertising or share them with advertisers.",
        "We do not give employers, insurers, family members or anyone else access to a patient's record unless the patient or the law allows it, or the facility instructs us on a lawful basis.",
        "We do not use patient records that identify a person to train artificial intelligence models.",
        "We do not make decisions about a patient's care by automated means alone.",
        "We do not use what you pay for with OkrenaWallet to market health products to you.",
      ],
    },
    {
      identifier: "patient-records-and-confidentiality",
      heading: "Patient records and confidentiality",
      content: [
        {
          type: "paragraph",
          content:
            "The National Health Act 2014 requires information about a patient's health, treatment and stay in a facility to be kept confidential. We support facilities in meeting that duty:",
        },
        {
          type: "bullet-list",
          items: [
            "Each staff member sees only what their role needs.",
            "Views and changes to patient records are logged.",
            "Our own staff access patient records only when a facility asks for support, or when needed to fix a fault or protect security, and that access is logged.",
            "Everyone at Okrena Health with access to systems is bound by a written duty of confidentiality.",
          ],
        },
        {
          type: "paragraph",
          content:
            "Records of patients who arrive unconscious or without identification are created by the facility to protect the patient's vital interests. The facility updates them once the patient is identified.",
        },
      ],
    },
    {
      identifier: "who-we-share-data-with",
      heading: "Who we share data with",
      content: [
        {
          type: "paragraph",
          content:
            "We share personal data only with the following, and only for the purpose stated.",
        },
        {
          type: "bullet-list",
          items: [
            {
              leadIn:
                "The healthcare facilities you attend or choose in My Okrena,",
              text: "to provide and coordinate your care.",
            },
            {
              leadIn:
                "Another facility, laboratory, imaging centre or pharmacy,",
              text: "when your facility refers you or sends a request or prescription.",
            },
            {
              leadIn: "Your HMO or health insurer,",
              text: "when your facility submits a claim or authorisation request for your cover.",
            },
            {
              leadIn: "Suppliers and delivery companies on MedSupply,",
              text: "to fulfil and deliver an order. They receive business and delivery details, not patient records.",
            },
            {
              leadIn: "Our service providers,",
              text: "to run the services: [cloud hosting provider], [email and SMS provider], [analytics provider], [question assistant provider] and [customer support tools]. They act on our instructions under written agreements.",
            },
            {
              leadIn:
                "[Name of licensed partner] and payment processors [names],",
              text: "to process payments and meet financial regulations.",
            },
            {
              leadIn: "Regulators, courts and law enforcement,",
              text: "where the law requires it and on a valid request. We check each request and disclose only what is required.",
            },
            {
              leadIn: "Professional advisers and auditors,",
              text: "under a duty of confidentiality.",
            },
            {
              leadIn: "A buyer or successor of our business,",
              text: "only with the same protections in this policy and with notice to you.",
            },
          ],
        },
        {
          type: "paragraph",
          content:
            "A current list of our service providers is available on request.",
        },
      ],
    },
    {
      identifier: "where-data-is-stored-and-transfers-outside-nigeria",
      heading: "Where data is stored and transfers outside Nigeria",
      paragraphs: [
        "Patient records are hosted in [country and provider]. Our website is hosted by [provider], which may process visitor data outside Nigeria.",
        "We transfer personal data outside Nigeria only where the NDPA allows it: to a country the Nigeria Data Protection Commission treats as giving adequate protection, under approved contractual safeguards, or with your informed consent. You can ask us for details of the safeguards used.",
      ],
    },
    {
      identifier: "how-we-protect-data",
      heading: "How we protect data",
      content: [
        {
          type: "bullet-list",
          items: [
            "Role-based access, so each user sees only what their role needs.",
            "Individual logins and activity logs for patient records.",
            "[Encryption of data in transit and at rest].",
            "[Encryption of data held on a device while a product is working offline].",
            "[Two-step login for staff and administrator accounts].",
            "[Regular backups, tested for recovery].",
            "Written confidentiality duties for our staff [and data protection training].",
            "[Security and privacy checks before we engage a service provider].",
            "[A data privacy impact assessment for each product that handles health data].",
          ],
        },
        {
          type: "paragraph",
          content:
            "No system is perfectly secure. You can help by using a strong password, keeping it private and locking your device.",
        },
      ],
    },
    {
      identifier: "how-long-we-keep-data",
      heading: "How long we keep data",
      content: [
        {
          type: "bullet-list",
          items: [
            {
              leadIn: "Patient records held for a facility.",
              text: "For as long as the facility instructs, in line with the retention periods the law and its regulators set for medical records. After a facility's agreement ends, we return or delete the data as described in our terms.",
            },
            {
              leadIn: "Facility staff accounts.",
              text: "While the account is active, then [12 months].",
            },
            {
              leadIn: "Access and activity logs.",
              text: "[At least 6 years].",
            },
            {
              leadIn: "My Okrena account.",
              text: "Until you close it, then [90 days], unless the law requires longer. Records held by your facility are not deleted when you close the app account.",
            },
            {
              leadIn: "Wallet and payment records.",
              text: "As financial regulations require, normally [at least 5 years] after the transaction.",
            },
            {
              leadIn: "MedSupply orders and licence checks.",
              text: "[6 years] after the order, for tax, warranty and product recall purposes.",
            },
            {
              leadIn: "Enquiry, sign-up and newsletter data.",
              text: "Until you unsubscribe or ask us to delete it, or [24 months] after our last contact.",
            },
            {
              leadIn: "Question assistant conversations.",
              text: "[30 days].",
            },
            {
              leadIn: "Job applications.",
              text: "[12 months] after the role is filled, unless you agree to longer.",
            },
          ],
        },
        {
          type: "paragraph",
          content:
            "When a period ends, we delete the data or make it anonymous.",
        },
      ],
    },
    {
      identifier: "your-rights",
      heading: "Your rights",
      content: [
        {
          type: "paragraph",
          content: "Under the NDPA you have the right to:",
        },
        {
          type: "bullet-list",
          items: [
            "Be told how your data is used.",
            "Get a copy of your data.",
            "Have wrong or incomplete data corrected.",
            "Have your data deleted where there is no lawful reason to keep it.",
            "Restrict or object to our use of your data, including for direct marketing.",
            "Withdraw consent at any time.",
            "Receive your data in a commonly used electronic format, or have it sent to another provider.",
            "Not be subject to a decision made solely by automated means that has a legal or similarly significant effect on you.",
            "Complain to the Nigeria Data Protection Commission.",
          ],
        },
        {
          type: "paragraph",
          content: {
            leadIn: "How to use your rights.",
            text: "Email [privacy@okrenahealth.com] or write to our office. We will confirm your identity before we act. It is free. We reply within [30 days].",
          },
        },
        {
          type: "paragraph",
          content: {
            leadIn: "Limits.",
            text: "Facilities must keep medical records for periods set by law, so a facility may be unable to delete a clinical record on request. A facility may also correct a clinical record by adding a dated note instead of erasing the original entry. This protects patient safety and the integrity of the record.",
          },
        },
      ],
    },
    {
      identifier: "children-and-people-who-cannot-consent",
      heading: "Children and people who cannot consent",
      paragraphs: [
        "You must be 18 or over to open an account. A parent or legal guardian may manage a child's information in My Okrena, and we may ask for proof of that relationship.",
        "Facilities record information about children and about adults who cannot consent as part of providing their care. The facility is responsible for getting consent from a parent, guardian or other lawful representative where the law requires it.",
      ],
    },
    {
      identifier: "cookies",
      heading: "Cookies",
      content: [
        {
          type: "bullet-list",
          items: [
            {
              leadIn: "Strictly necessary cookies",
              text: "keep the site secure and remember your cookie choice. They are always on.",
            },
            {
              leadIn: "Analytics cookies",
              text: "from [tool name] count visits and show which pages are used. They stay off until you accept them.",
            },
            {
              leadIn: "Marketing cookies",
              text: "from [none / tool name] measure campaigns. They stay off until you accept them.",
            },
          ],
        },
        {
          type: "paragraph",
          content:
            "You can change your choice at any time through the cookie settings link in the footer, or in your browser. We do not use cookies inside our products to track patients for advertising.",
        },
      ],
    },
    {
      identifier: "automated-tools",
      heading: "Automated tools",
      paragraphs: [
        "The website question assistant uses [provider] to answer questions from our published information. Your questions are sent to that provider to produce an answer. Do not enter health or patient information.",
        "Our products show prompts, flags and suggestions to health professionals. A health professional always makes the decision. We will update this policy and carry out an impact assessment before introducing any feature that uses artificial intelligence on patient data.",
      ],
    },
    {
      identifier: "if-something-goes-wrong",
      heading: "If something goes wrong",
      content: [
        {
          type: "paragraph",
          content:
            "If a personal data breach is likely to put people's rights and freedoms at risk, we will:",
        },
        {
          type: "bullet-list",
          items: [
            "Notify the Nigeria Data Protection Commission within 72 hours of becoming aware of it.",
            "Tell the people affected without delay where the risk to them is high, with advice on how to protect themselves.",
            "Where the data belongs to a facility, tell that facility promptly so that it can meet its own duties.",
            "Investigate, fix the cause and record what happened.",
          ],
        },
        {
          type: "paragraph",
          content: {
            leadIn: "To report a suspected security problem, email",
            text: "[security@okrenahealth.com].",
          },
        },
      ],
    },
    {
      identifier: "marketing",
      heading: "Marketing",
      paragraphs: [
        "We send product news only to people who asked for it or who are business contacts with a relevant interest. Every message has an unsubscribe link. We never use patient records to send marketing.",
      ],
    },
    {
      identifier: "changes-to-this-policy",
      heading: "Changes to this policy",
      paragraphs: [
        "We will post any update here with a new date. For a material change we will tell you by email or in the product before it takes effect, and ask for consent again where the law requires it.",
      ],
    },
    {
      identifier: "contact-and-complaints",
      heading: "Contact and complaints",
      content: [
        {
          type: "paragraph",
          content:
            "Data Protection Officer, Okrena Health, 11 Adenubi Close, off Majekodunmi Street, off Allen Avenue, Ikeja, Lagos, Nigeria.",
        },
        {
          type: "paragraph",
          content: {
            leadIn: "Email:",
            text: "[privacy@okrenahealth.com] · Phone: +234 813 618 7042.",
          },
        },
        {
          type: "paragraph",
          content:
            "If you are not satisfied with our answer, you may complain to the Nigeria Data Protection Commission at ndpc.gov.ng.",
        },
      ],
    },
  ] satisfies readonly MarketingLegalDocumentSection[],
} as const;
