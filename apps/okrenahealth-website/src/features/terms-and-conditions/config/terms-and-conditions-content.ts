import type { MarketingLegalDocumentSection } from "@okrenahealth/ui/components/marketing-legal-document";

export const TERMS_AND_CONDITIONS_CONTENT = {
  title: "Terms & Conditions",
  metadataDescription:
    "Read the terms for using the Okrena Health website, apps and products.",
  documentHeading: "Okrena Health Terms and Conditions",
  effectiveDate: "15/12/2026",
  lastUpdated: "15/12/2026",
  introduction:
    "These terms are the agreement between you and Okrena Health for using our website, apps and products. Please read them with our Privacy Policy. If anything is unclear, contact us before you use the service.",
  keyPointsHeading: "The points that matter most:",
  keyPoints: [
    "Okrena Health provides software. We are not a healthcare provider, and nothing we provide is medical advice.",
    "In an emergency, go to the nearest hospital or emergency unit. Do not rely on our website or apps.",
    "Licensed facilities and professionals remain responsible for the care they give.",
    "Okrena Health is not a bank. Money in an OkrenaWallet is held by our licensed financial partner.",
    "Nothing in these terms removes rights that the law gives you and that cannot be waived.",
  ],
  sections: [
    {
      identifier: "who-we-are",
      heading: "Who we are",
      paragraphs: [
        "Okrena Health is registered in Nigeria with the Corporate Affairs Commission (RC 1851553). Our office is at 11 Adenubi Close, off Majekodunmi Street, off Allen Avenue, Ikeja, Lagos, Nigeria.",
      ],
    },
    {
      identifier: "what-these-terms-cover",
      heading: "What these terms cover",
      content: [
        { type: "paragraph", content: "These terms cover the Services:" },
        {
          type: "bullet-list",
          items: [
            "Our website okrenahealth.com, its contact and sign-up forms, newsletter and question assistant.",
            "Our products for healthcare organisations: HealthSchedule, LabConnect, PharmaDesk, DentaFlow, ImagingHub and MedSupply.",
            "Our products for individuals: the My Okrena app and OkrenaWallet.",
          ],
        },
        { type: "paragraph", content: "In these terms:" },
        {
          type: "bullet-list",
          items: [
            {
              leadIn: "A Facility",
              text: "is a hospital, clinic, laboratory, pharmacy, dental practice, imaging centre, supplier or other organisation that uses our products.",
            },
            {
              leadIn: "An Authorised User",
              text: "is a staff member a Facility allows to use its account.",
            },
            {
              leadIn: "A Patient",
              text: "is a person who receives care from a Facility.",
            },
            {
              leadIn: "Facility Data",
              text: "is the information a Facility and its Authorised Users put into our products, including Patient records.",
            },
          ],
        },
        {
          type: "paragraph",
          content: {
            leadIn: "How you accept.",
            text: "You accept these terms when you create an account, tick the acceptance box or sign an order form. If you only browse our website, these terms apply to your use of the website.",
          },
        },
        {
          type: "paragraph",
          content: {
            leadIn: "Patients.",
            text: "If a Facility keeps your records in one of our products, you do not need to accept these terms to receive care. They apply to you only if you use our website or apps yourself. Your rights over your records are explained in our Privacy Policy.",
          },
        },
      ],
    },
    {
      identifier: "other-agreements",
      heading: "Other agreements",
      paragraphs: [
        "A Facility that subscribes to a product also signs a service agreement, an order form and a data processing agreement with us. Where those documents conflict with these terms, those documents apply to that Facility.",
        "OkrenaWallet and MedSupply have additional terms, shown before you first use them. Where the additional terms conflict with these terms, the additional terms apply to that product.",
      ],
    },
    {
      identifier: "who-can-use-the-services",
      heading: "Who can use the Services",
      bulletPoints: [
        "You must be at least 18 years old to create an account. A parent or legal guardian may use My Okrena for a child in their care.",
        "If you use the Services for an organisation, you confirm that you have authority to accept these terms for it.",
        "A Facility must hold every licence and registration the law requires for the services it provides, and must keep them current.",
        "Authorised Users who are health professionals must hold a current practising licence from their regulator.",
      ],
    },
    {
      identifier: "product-availability",
      heading: "Product availability",
      paragraphs: [
        "Our products are available to Facilities in Nigeria under a service agreement. My Okrena and OkrenaWallet are available to individuals in Nigeria.",
      ],
      bulletPoints: [
        "Some features depend on your plan, your device, your location or the Facility you use.",
        "Descriptions on our website are a general guide. The features a Facility receives are those in its order form.",
        "We label new features that are still being tested as beta. A beta feature may change or be withdrawn. A Facility should confirm that a beta feature works safely in its setting before relying on it for Patient care.",
      ],
    },
    {
      identifier: "accounts-and-security",
      heading: "Accounts and security",
      bulletPoints: [
        "Give accurate information and keep it up to date.",
        "Keep your password and login codes secret. Do not share accounts. Each Authorised User must have their own login.",
        "A Facility decides which staff get access and what each role can see. The Facility must remove access promptly when a staff member leaves or changes role.",
        "Tell us at once if you suspect that someone has used your account without permission.",
        "You are responsible for activity under your account, unless it results from our failure to keep our systems secure.",
      ],
    },
    {
      identifier: "no-medical-advice",
      heading:
        "No medical advice. Clinical responsibility stays with the professional",
      tableOfContentsLabel: "No medical advice",
      paragraphs: [
        "Okrena Health is a technology company. We are not a hospital, clinic, laboratory, pharmacy or health professional. We do not diagnose, treat, prescribe or dispense.",
      ],
      bulletPoints: [
        {
          leadIn: "What our products are.",
          text: "Our products are record-keeping, workflow, ordering and payment tools. They are not intended to diagnose, treat or monitor a disease by themselves.",
        },
        {
          leadIn: "Information only.",
          text: "Content on our website, in our apps and from the website question assistant is general information. It is not medical advice and does not replace a consultation with a qualified health professional.",
        },
        {
          leadIn: "Emergencies.",
          text: "The Services are not an emergency service and are not monitored for emergencies. If you or someone else may be in danger, go to the nearest hospital or emergency unit at once.",
        },
        {
          leadIn: "Clinical judgement.",
          text: "Reminders, flags, triage prompts, templates, calculations and stock alerts are aids. They can be incomplete or wrong. Health professionals must apply their own judgement and check information against the Patient in front of them before acting.",
        },
        {
          leadIn: "Responsibility for care.",
          text: "The Facility and its professionals are responsible for every clinical decision, diagnosis, prescription, dispensing act, test result, report and referral, and for getting the consent of Patients to care.",
        },
        {
          leadIn: "Results and reports.",
          text: "Laboratory results and imaging reports in our products are issued by the Facility that produced them. That Facility is responsible for their accuracy and for explaining them to the Patient.",
        },
        {
          leadIn: "Working offline.",
          text: "Where a product keeps working without internet, information entered offline reaches other users only after the device reconnects. Check that a record is up to date before relying on it.",
        },
        {
          leadIn: "Our duty.",
          text: "If we learn of a fault that could affect Patient safety, we will tell affected Facilities promptly and say what to do until it is fixed.",
        },
      ],
    },
    {
      identifier: "responsibilities-of-facilities",
      heading: "Responsibilities of Facilities",
      paragraphs: ["A Facility that uses our products agrees to:"],
      bulletPoints: [
        "Use them in line with the law, professional rules and the standards of its regulators.",
        "Enter accurate and complete information, and correct errors promptly.",
        "Give Patients the privacy information the law requires, and have a lawful basis for the Patient data it records.",
        "Keep Patient information confidential, as the National Health Act 2014 and professional rules require.",
        "Train its staff before they use a product with real Patients.",
        "Keep a tested fallback procedure, such as paper forms, so that care continues if power, devices, internet or our products fail.",
        "Secure the devices and networks its staff use.",
        "Report to us without delay any fault that could affect Patient safety, and stop using the affected feature until it is resolved.",
        "Respond to Patients' requests about their records, with our support where needed.",
      ],
    },
    {
      identifier: "patients-and-individuals-using-my-okrena",
      heading: "Patients and individuals using My Okrena",
      bulletPoints: [
        {
          leadIn: "Your care is with the Facility.",
          text: "When you book through My Okrena, your appointment and any care are provided by the Facility, not by us. The Facility's own fees, policies and cancellation rules apply.",
        },
        {
          leadIn: "Listings.",
          text: "Facilities appear in My Okrena because they use our products. A listing is not a recommendation or a guarantee of the quality of care. [We check each Facility's registration before it is listed.]",
        },
        {
          leadIn: "Your records.",
          text: "Records you see in the app are created and maintained by your Facility. If something is wrong, ask the Facility to correct it. We will pass your request on if you send it to us.",
        },
        {
          leadIn: "Results.",
          text: "A Facility may release some results only after a clinician has reviewed them. Speak to your clinician about what a result means for you.",
        },
        {
          leadIn: "Your device.",
          text: "Anyone who can unlock your phone may be able to see your health information. Use a screen lock and do not share your login.",
        },
        {
          leadIn: "Family access.",
          text: "Give another person access to your information only if you choose to. Nobody is entitled to demand it from you.",
        },
      ],
    },
    {
      identifier: "website-question-assistant",
      heading: "Website question assistant",
      paragraphs: [
        "Our website has an automated assistant that answers questions about Okrena Health from our published information.",
      ],
      bulletPoints: [
        "Its answers may be incomplete or wrong. Check anything important with our team.",
        "It does not give medical advice and cannot help in an emergency.",
        "Do not enter Patient information, health details or other confidential information into it.",
        "Its answers do not change these terms or any agreement with us.",
      ],
    },
    {
      identifier: "okrenawallet",
      heading: "OkrenaWallet",
      content: [
        {
          type: "bullet-list",
          items: [
            {
              leadIn: "Who provides it.",
              text: "Wallet and payment services are provided by [name of licensed partner], which holds a [licence type] licence from the Central Bank of Nigeria. Okrena Health provides the app and the technology. Okrena Health is not a bank.",
            },
            {
              leadIn: "Where your money is.",
              text: "Money in your wallet is held by [name of licensed partner], not by us.",
            },
            {
              leadIn: "Identity checks.",
              text: "You must complete the identity checks the law requires before you can use a wallet. Limits on your wallet depend on the checks you have completed.",
            },
            {
              leadIn: "What it is for.",
              text: "You can use your wallet to pay for healthcare services and products at Facilities that accept it.",
            },
            {
              leadIn: "Fees and limits.",
              text: "Any fee is shown before you confirm a transaction. [Wallet balances do not earn interest.]",
            },
            {
              leadIn: "Check before you pay.",
              text: "Confirm the Facility and the amount before you approve a payment.",
            },
            {
              leadIn: "Unauthorised or mistaken payments.",
              text: "Report these at once in the app or to [wallet support contact]. We and the licensed partner will investigate and respond within the times set by Central Bank of Nigeria rules.",
            },
            {
              leadIn: "Refunds and withdrawals.",
              text: "A refund from a Facility is returned to your wallet. [You can withdraw your balance to your bank account at any time, subject to the wallet terms.]",
            },
            {
              leadIn: "Complaints.",
              text: "Contact us first. If you are not satisfied, you may complain to the licensed partner and then to the Consumer Protection Department of the Central Bank of Nigeria.",
            },
          ],
        },
        {
          type: "paragraph",
          content: "The wallet terms shown when you open a wallet also apply.",
        },
      ],
    },
    {
      identifier: "medsupply",
      heading: "MedSupply",
      paragraphs: [
        "MedSupply is where Facilities order medical equipment and supplies.",
      ],
      bulletPoints: [
        {
          leadIn: "Who the seller is.",
          text: "Each listing and invoice shows the seller. Where a supplier is the seller, the contract of sale is between the buyer and that supplier. Where Okrena Health is the seller, we are responsible to the buyer for the goods as the law provides.",
        },
        {
          leadIn: "Licences and registration.",
          text: "Sellers must hold the licences the law requires. Regulated products must carry the registration or approval required by NAFDAC and any other regulator.",
        },
        {
          leadIn: "Restricted products.",
          text: "Some products may be sold only to buyers licensed to hold or use them. We may ask for proof before an order is accepted.",
        },
        {
          leadIn: "Orders.",
          text: "An order is accepted when the seller confirms it. Prices, delivery charges and expected delivery times are shown before you pay.",
        },
        {
          leadIn: "On delivery.",
          text: "Inspect goods when they arrive. Report damage, shortage, wrong items or short expiry dates within [3] business days.",
        },
        {
          leadIn: "Returns and refunds.",
          text: "You have the return and refund rights the law gives you for goods that are defective, unsafe or not as described. The MedSupply terms explain how to return goods.",
        },
        {
          leadIn: "Safe use.",
          text: "Buyers must check that a product is suitable for its intended use and follow the manufacturer's instructions.",
        },
        {
          leadIn: "Safety problems.",
          text: "Report a suspected unsafe, counterfeit or expired product to us at once and stop using it. We will tell affected buyers about a recall we become aware of.",
        },
      ],
    },
    {
      identifier: "fees-and-payment",
      heading: "Fees and payment",
      bulletPoints: [
        "Using our website is free. Fees for a product are set out in the Facility's order form or shown to you before you pay.",
        "Fees exclude VAT and other taxes unless we say otherwise.",
        "Payments are handled by licensed payment providers. We do not store full card details.",
        "If a Facility does not pay an undisputed invoice on time, we may suspend its access after written notice and a reasonable time to pay. Section 22 protects the Facility's access to its records during any suspension.",
      ],
    },
    {
      identifier: "acceptable-use",
      heading: "Acceptable use",
      paragraphs: ["You must not:"],
      bulletPoints: [
        "Look at, copy or share a Patient record unless you need to for that Patient's care or another lawful purpose.",
        "Use the Services to break the law, defraud anyone, or create false medical records, reports, prescriptions or sick notes.",
        "Upload malicious code, try to get around security controls, or test our systems for weaknesses without our written consent.",
        "Copy, resell, reverse engineer or build a competing product from the Services, except where the law allows it.",
        "Collect data from the Services by automated means without our written consent.",
        "Use the Services to send unsolicited marketing.",
        "Pretend to be another person or misstate your qualifications.",
      ],
    },
    {
      identifier: "ownership-and-data",
      heading: "Ownership and data",
      bulletPoints: [
        {
          leadIn: "Our rights.",
          text: "We own the Services, including the software, design, text, logos and the names Okrena, Okrena Health and our product names. We give you a limited, non-exclusive, non-transferable right to use the Services under these terms.",
        },
        {
          leadIn: "Facility Data.",
          text: "A Facility keeps all rights in its Facility Data. The Facility gives us permission to host and process Facility Data only to provide and support the Services, to keep them secure, and to meet legal duties.",
        },
        {
          leadIn: "No sale of personal data.",
          text: "We do not sell personal data. We do not use Patient records for advertising.",
        },
        {
          leadIn: "Statistics.",
          text: "We may produce statistics about how the Services are used, such as feature usage and system performance. We will not use data that identifies a Patient for this, and we will not try to re-identify anyone.",
        },
        {
          leadIn: "Feedback.",
          text: "If you send us ideas for improving the Services, we may use them without payment or obligation to you.",
        },
      ],
    },
    {
      identifier: "privacy-and-data-protection",
      heading: "Privacy and data protection",
      paragraphs: [
        "Our Privacy Policy explains how we handle personal data. For Patient records and other Facility Data, the Facility is the data controller and we act as its data processor under the Nigeria Data Protection Act 2023. Our data processing agreement with each Facility sets out both parties' duties.",
      ],
    },
    {
      identifier: "confidentiality",
      heading: "Confidentiality",
      paragraphs: [
        "Each party must keep the other's confidential information secret and use it only for the purposes of the Services. This does not apply to information that is public, already known, independently developed, or that the law requires a party to disclose.",
      ],
    },
    {
      identifier: "third-party-services",
      heading: "Third-party services",
      paragraphs: [
        "The Services may link to or work with services run by others, such as payment providers, messaging services, HMOs and suppliers. Those services are governed by their own terms and privacy policies. We are not responsible for services we do not control, but we choose our own service providers with care and remain responsible for the providers we use to process personal data.",
      ],
    },
    {
      identifier: "availability-and-support",
      heading: "Availability and support",
      paragraphs: [
        "We work to keep the Services available and secure. We do not promise that they will be uninterrupted or free of faults. Power, internet, device and third-party failures are outside our control.",
      ],
      bulletPoints: [
        "We may carry out maintenance and will try to give notice of planned downtime.",
        "Service levels and support hours for a Facility are those in its service agreement.",
        "We may change or withdraw features. We will give reasonable notice of a change that materially reduces a product a Facility has paid for.",
      ],
    },
    {
      identifier: "promises-and-limits",
      heading: "Our promises and their limits",
      showInTableOfContents: false,
      paragraphs: [
        "We will provide the Services with reasonable skill and care, and in line with the law.",
        'Beyond that, and to the extent the law allows, the Services are provided "as available". We do not promise that they will meet every need of yours, or that information entered by Facilities, suppliers or other users is accurate.',
        "If you are a consumer, you have rights under the Federal Competition and Consumer Protection Act 2018 and other laws. Nothing in these terms limits those rights.",
      ],
    },
    {
      identifier: "liability",
      heading: "Liability",
      showInTableOfContents: false,
      content: [
        {
          type: "paragraph",
          content: {
            leadIn: "What we never exclude.",
            text: "Nothing in these terms excludes or limits liability for death or personal injury caused by negligence, for fraud, for gross negligence or wilful misconduct, or for anything else the law does not allow to be excluded or limited.",
          },
        },
        {
          type: "paragraph",
          content: {
            leadIn: "What we are responsible for.",
            text: "We are responsible for loss caused by our breach of these terms or our negligence, including a fault in our software that we should have prevented, within the limits below.",
          },
        },
        {
          type: "paragraph",
          content: { leadIn: "What we are not responsible for:" },
        },
        {
          type: "bullet-list",
          items: [
            "Clinical decisions and the acts or omissions of Facilities, health professionals, suppliers or other users, except to the extent that our own fault caused the loss.",
            "Loss caused by a failure to follow these terms, our written instructions or a fallback procedure, or by events outside our reasonable control.",
            "Where you use the Services for a business: loss of profit, revenue, goodwill or anticipated savings, and indirect or consequential loss.",
          ],
        },
        {
          type: "paragraph",
          content: {
            leadIn: "Limit for business users.",
            text: "Our total liability to a business in any 12 months is limited to [the fees paid for the affected product in the 12 months before the claim arose]. For a breach of our confidentiality or data protection duties, the limit is [a higher amount to be agreed].",
          },
        },
        {
          type: "paragraph",
          content: {
            leadIn: "Consumers.",
            text: "These limits do not reduce the rights and remedies the law gives consumers.",
          },
        },
        {
          type: "paragraph",
          content:
            "A Facility's service agreement may set different limits. Those limits then apply to that Facility.",
        },
      ],
    },
    {
      identifier: "suspension-ending-and-data",
      heading: "Suspension, ending and your data",
      showInTableOfContents: false,
      bulletPoints: [
        {
          leadIn: "You may stop",
          text: "using the Services at any time. A Facility's notice period and minimum term are those in its service agreement.",
        },
        {
          leadIn: "We may suspend",
          text: "an account, with notice where practical, if it puts Patients, other users or the Services at risk, if we reasonably suspect unlawful use or a serious breach of these terms, or if the law requires it. We will restore access when the cause is resolved.",
        },
        {
          leadIn: "We may end",
          text: "an agreement on written notice if the other party commits a serious breach and does not fix it within [30] days of being asked.",
        },
        {
          leadIn: "Access to records comes first.",
          text: "During any suspension, including for non-payment, we will keep the Facility's read-only access to its Patient records wherever we lawfully and safely can.",
        },
        {
          leadIn: "Getting data back.",
          text: "For [90] days after an agreement ends, a Facility can export its Facility Data in a commonly used format. After that we delete or anonymise it, unless the law requires us to keep it.",
        },
        {
          leadIn: "Wallet balances.",
          text: "If your wallet is closed, your remaining balance is returned to you as the wallet terms describe.",
        },
      ],
    },
    {
      identifier: "claims-by-third-parties",
      heading: "Claims by third parties",
      showInTableOfContents: false,
      content: [
        {
          type: "bullet-list",
          items: [
            {
              leadIn: "Our cover for you.",
              text: "We will compensate a Facility for loss arising from a third-party claim that our software infringes intellectual property rights, or that is caused by our breach of data protection law.",
            },
            {
              leadIn: "A Facility's cover for us.",
              text: "A Facility will compensate us for loss arising from a third-party claim caused by the Facility's breach of the law or these terms, or by the care it provided.",
            },
          ],
        },
        {
          type: "paragraph",
          content:
            "Neither applies to the extent the party claiming caused the loss. Each party must tell the other promptly about a claim and take reasonable steps to reduce the loss.",
        },
      ],
    },
    {
      identifier: "changes-to-these-terms",
      heading: "Changes to these terms",
      showInTableOfContents: false,
      paragraphs: [
        "We may update these terms as our products and the law change. We will post the new version with its date. For a material change we will give at least 30 days' notice by email or in the product. If you keep using the Services after the change takes effect, you accept the new terms. If you do not accept them, you may stop using the Services and withdraw any wallet balance.",
      ],
    },
    {
      identifier: "complaints-and-disputes",
      heading: "Complaints and disputes",
      showInTableOfContents: false,
      content: [
        {
          type: "bullet-list",
          items: [
            {
              leadIn: "Talk to us first.",
              text: "Send your complaint to info@okrenahealth.com. We will acknowledge it within two business days and aim to resolve it within [15] business days.",
            },
            {
              leadIn: "Mediation.",
              text: "If a dispute with a business is not resolved within 30 days, either party may refer it to mediation at [the Lagos Multi-Door Courthouse] before starting court proceedings. Consumers may choose mediation but do not have to.",
            },
            {
              leadIn: "Courts.",
              text: "These terms are governed by the laws of the Federal Republic of Nigeria. The courts of [Lagos State], Nigeria have jurisdiction.",
            },
            {
              leadIn: "Your other options.",
              text: "Consumers may complain to the Federal Competition and Consumer Protection Commission. Wallet complaints may go to the Central Bank of Nigeria. Anyone may complain to the Nigeria Data Protection Commission about how personal data is handled. A complaint about care should go to the Facility and, where needed, its regulator.",
            },
          ],
        },
        {
          type: "paragraph",
          content:
            "Nothing in this section stops either party from seeking urgent court orders to prevent harm.",
        },
      ],
    },
    {
      identifier: "general",
      heading: "General",
      showInTableOfContents: false,
      bulletPoints: [
        {
          leadIn: "Events outside our control.",
          text: "Neither party is liable for delay caused by events beyond its reasonable control, such as power grid failure, network outage, flood, fire, strike or government action.",
        },
        {
          leadIn: "Transfer.",
          text: "You may not transfer your rights under these terms without our written consent. We may transfer ours to a company in our group or to a buyer of our business, on notice to you and with the same protection for your data.",
        },
        {
          leadIn: "If part is invalid.",
          text: "If a court finds part of these terms unenforceable, the rest still applies.",
        },
        {
          leadIn: "No waiver.",
          text: "If we do not enforce a right at once, we may still enforce it later.",
        },
        {
          leadIn: "Notices.",
          text: "We will send notices to the email address on your account. Send notices to us at the address in section 27.",
        },
        {
          leadIn: "Language.",
          text: "These terms are written in English. If we provide a translation, the English version applies if they differ.",
        },
      ],
    },
    {
      identifier: "contact-us",
      heading: "Contact us",
      showInTableOfContents: false,
      paragraphs: [
        "Okrena Health",
        "11 Adenubi Close, off Majekodunmi Street, off Allen Avenue, Ikeja, Lagos, Nigeria",
        "Email: info@okrenahealth.com · Phone and WhatsApp: +234 813 618 7042",
      ],
    },
  ] satisfies readonly MarketingLegalDocumentSection[],
} as const;
