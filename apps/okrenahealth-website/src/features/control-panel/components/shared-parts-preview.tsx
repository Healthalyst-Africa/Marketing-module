import Image from "next/image";
import Link from "next/link";
import {
  ConfigurationIcon,
  InteroperabilityIcon,
  LowBandwidthIcon,
  MultilingualIcon,
  OfflineIcon,
  SecurityIcon,
} from "@okrenahealth/icons";
import { ActionButton } from "@okrenahealth/ui/components/action-button";
import { DesignPreviewSection } from "@okrenahealth/ui/components/design-control-panel";
import { DynamicFormFields } from "@okrenahealth/ui/components/dynamic-form-fields";
import { MarketingAudienceGrid } from "@okrenahealth/ui/components/marketing-audience-grid";
import { MarketingDarkPanel } from "@okrenahealth/ui/components/marketing-dark-panel";
import { MarketingFeatureGrid } from "@okrenahealth/ui/components/marketing-feature-grid";
import { MarketingLogoWall } from "@okrenahealth/ui/components/marketing-logo-wall";
import { MarketingProductStack } from "@okrenahealth/ui/components/marketing-product-stack";
import { MarketingSectionHeading } from "@okrenahealth/ui/components/marketing-section-heading";
import { MarketingSurfaceCard } from "@okrenahealth/ui/components/marketing-surface-card";
import { CareNetworkIllustration } from "@okrenahealth/ui/illustrations/care-network-illustration";
import { DentalIllustration } from "@okrenahealth/ui/illustrations/dental-illustration";
import { FacilityScaleIllustration } from "@okrenahealth/ui/illustrations/facility-scale-illustration";
import { HospitalIllustration } from "@okrenahealth/ui/illustrations/hospital-illustration";
import { ImagingIllustration } from "@okrenahealth/ui/illustrations/imaging-illustration";
import { LaboratoryIllustration } from "@okrenahealth/ui/illustrations/laboratory-illustration";
import { MedicalSupplyIllustration } from "@okrenahealth/ui/illustrations/medical-supply-illustration";
import { PharmacyIllustration } from "@okrenahealth/ui/illustrations/pharmacy-illustration";
import type { FormFieldGroup } from "@okrenahealth/ui/types/form-definition";
import { PRODUCTS } from "~/shared/products/config/products";

const SAMPLE_FEATURES = [
  {
    title: "Works offline",
    description:
      "Keeps working through outages and catches up when the connection returns.",
    icon: <OfflineIcon />,
  },
  {
    title: "Light on data",
    description: "Built for slow and costly connections, not office broadband.",
    icon: <LowBandwidthIcon />,
  },
  {
    title: "Speaks your language",
    description:
      "Screens and messages in the languages your staff and patients use.",
    icon: <MultilingualIcon />,
  },
  {
    title: "Secure by default",
    description:
      "Access by role, encryption throughout and a record of every change.",
    icon: <SecurityIcon />,
  },
  {
    title: "Connects your teams",
    description:
      "Records move between departments and facilities without retyping.",
    icon: <InteroperabilityIcon />,
  },
  {
    title: "Fits your workflow",
    description: "Set up around how your facility already works.",
    icon: <ConfigurationIcon />,
  },
] as const;

const SAMPLE_AUDIENCES = [
  { label: "Hospitals", illustration: <HospitalIllustration />, tint: "blue" },
  {
    label: "Clinics",
    illustration: <FacilityScaleIllustration />,
    tint: "green",
  },
  { label: "Pharmacies", illustration: <PharmacyIllustration />, tint: "teal" },
  {
    label: "Laboratories",
    illustration: <LaboratoryIllustration />,
    tint: "amber",
  },
  {
    label: "Imaging centres",
    illustration: <ImagingIllustration />,
    tint: "indigo",
  },
  {
    label: "Dental practices",
    illustration: <DentalIllustration />,
    tint: "rose",
  },
  {
    label: "Care networks",
    illustration: <CareNetworkIllustration />,
    tint: "slate",
  },
  {
    label: "Medical suppliers",
    illustration: <MedicalSupplyIllustration />,
    tint: "orange",
  },
  {
    label: "Specialist clinics",
    illustration: <HospitalIllustration />,
    tint: "violet",
  },
  {
    label: "Primary health centres",
    illustration: <FacilityScaleIllustration />,
    tint: "lime",
    link: <Link href="/contact" />,
  },
] as const;

/** Sample photographs from the current site, until Figma's are exported. */
const SAMPLE_PRODUCT_PHOTOGRAPHS: Readonly<Record<string, string>> = {
  HealthSchedule: "/images/hero-hospital.webp",
  LabConnect: "/images/hero-laboratory.webp",
  PharmaDesk: "/images/hero-pharmacy.webp",
};

const SAMPLE_PRODUCTS = PRODUCTS.slice(0, 3).map((product) => ({
  name: product.name,
  summary: product.supportingHeadline,
  features: product.capabilities.slice(0, 4),
  image: (
    <Image
      src={SAMPLE_PRODUCT_PHOTOGRAPHS[product.name] ?? ""}
      alt=""
      fill
      sizes="(min-width: 1024px) 480px, 100vw"
    />
  ),
  exploreLink: <Link href="/contact">Explore {product.name}</Link>,
}));

const SAMPLE_FORM_GROUPS: readonly FormFieldGroup[] = [
  {
    fields: [
      {
        kind: "checkboxGroup",
        name: "productsOfInterest",
        label: "Products of interest",
        description: "Choose any that apply.",
        columns: 2,
        options: PRODUCTS.map((product) => ({
          value: product.name,
          label: product.name,
        })),
      },
      {
        kind: "checkbox",
        name: "updatesConsent",
        label: "Send me occasional news about Okrena Health.",
        description: "You can unsubscribe at any time.",
      },
    ],
  },
];

/**
 * The shared parts the landing page is built from, with sample content, so
 * each can be reviewed before a section uses it. Nothing here sends anything.
 */
export function SharedPartsPreview() {
  return (
    <>
      <DesignPreviewSection
        title="Section headings"
        description="Young Serif at the section step. Centred over a section, or split with the introduction on the right."
      >
        <div className="grid gap-12">
          <MarketingSectionHeading
            headingLevel={3}
            heading="One system for every facility"
            introduction="Scheduling, laboratory, pharmacy and imaging, working together from the first appointment to the final result."
          />
          <MarketingSectionHeading
            headingLevel={3}
            alignment="split"
            heading="Built for how care works here"
            introduction="Offline-first, light on data and set up around your facility."
          />
        </div>
      </DesignPreviewSection>

      <DesignPreviewSection
        title="Cards"
        description="Raised, flat and panel surfaces. A linked card lifts on hover and keyboard focus."
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <MarketingSurfaceCard className="p-6">
            <p className="text-item-title text-ink">Raised</p>
          </MarketingSurfaceCard>
          <MarketingSurfaceCard surface="flat" className="p-6">
            <p className="text-item-title text-ink">Flat</p>
          </MarketingSurfaceCard>
          <MarketingSurfaceCard surface="panel" className="p-6">
            <p className="text-item-title text-ink">Panel</p>
          </MarketingSurfaceCard>
          <MarketingSurfaceCard
            corners="large"
            className="p-6"
            link={<Link href="/contact" />}
          >
            <span className="text-item-title text-ink">Linked card</span>
          </MarketingSurfaceCard>
        </div>
      </DesignPreviewSection>

      <DesignPreviewSection
        title="Dark panel"
        description="The brand-green panel that frames the product hub and the closing call to action."
      >
        <MarketingDarkPanel>
          <MarketingSectionHeading
            headingLevel={3}
            tone="inverse"
            heading="Be first to use Okrena Health"
            introduction="Join the waitlist and we will be in touch as products open in your region."
          />
          <div className="mt-8 flex justify-center">
            <ActionButton type="button" variant="accent" size="large">
              Join Waitlist
            </ActionButton>
          </div>
        </MarketingDarkPanel>
      </DesignPreviewSection>

      <DesignPreviewSection
        title="Feature grid"
        description="Ringed icons with a title and one sentence each: three columns on laptops, one on phones."
      >
        <MarketingFeatureGrid features={SAMPLE_FEATURES} />
      </DesignPreviewSection>

      <DesignPreviewSection
        title="Audience grid"
        description="One tinted card per kind of facility, each with its line illustration. The last card here is a link."
      >
        <MarketingAudienceGrid audiences={SAMPLE_AUDIENCES} />
      </DesignPreviewSection>

      <DesignPreviewSection
        title="Product stack"
        description="Product cards with a photograph on the left that stack as you scroll on laptops and sit one after another on phones and with reduced motion."
      >
        <MarketingProductStack
          label="Sample products"
          products={SAMPLE_PRODUCTS}
        />
      </DesignPreviewSection>

      <DesignPreviewSection
        title="Logo wall"
        description="Organisations that work with us, shown only with their permission. Hidden when there are none."
      >
        <MarketingLogoWall
          label="Sample organisations"
          entries={["One", "Two", "Three", "Four", "Five"].map((number) => ({
            name: `Sample organisation ${number}`,
            logo: (
              <span className="text-label text-muted-foreground">
                Organisation {number}
              </span>
            ),
          }))}
        />
      </DesignPreviewSection>

      <DesignPreviewSection
        title="Choices"
        description="A group of checkboxes with its legend, and a single checkbox for consent. Each row is at least 44 px tall."
      >
        <form className="grid max-w-xl" aria-label="Sample choices">
          <DynamicFormFields
            identifierPrefix="control-panel-choices"
            fieldGroups={SAMPLE_FORM_GROUPS}
            defaultValues={{ productsOfInterest: "LabConnect" }}
          />
        </form>
      </DesignPreviewSection>
    </>
  );
}
