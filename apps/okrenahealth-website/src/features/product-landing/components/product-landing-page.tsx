import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ActionLink } from "@okrenahealth/ui/components/action-link";
import { MarketingAudienceGrid } from "@okrenahealth/ui/components/marketing-audience-grid";
import { MarketingBentoGrid } from "@okrenahealth/ui/components/marketing-bento-grid";
import { MarketingBreadcrumb } from "@okrenahealth/ui/components/marketing-breadcrumb";
import { MarketingClosingBand } from "@okrenahealth/ui/components/marketing-closing-band";
import { MarketingContentSection } from "@okrenahealth/ui/components/marketing-content-section";
import { MarketingFeatureGrid } from "@okrenahealth/ui/components/marketing-feature-grid";
import { MarketingReveal } from "@okrenahealth/ui/components/marketing-reveal";
import { MarketingScreenTour } from "@okrenahealth/ui/components/marketing-screen-tour";
import { MarketingProductHero } from "@okrenahealth/ui/components/marketing-product-hero";
import {
  MarketingContainer,
  MarketingSection,
} from "@okrenahealth/ui/components/marketing-section";
import { MarketingSectionHeading } from "@okrenahealth/ui/components/marketing-section-heading";
import {
  AppointmentCalendarBenefitIcon,
  BranchesBenefitIcon,
  ClinicalPlanBenefitIcon,
  DentalBenefitIcon,
  PatientCardBenefitIcon,
  PatientRecordsBenefitIcon,
  QueueBenefitIcon,
  SchedulingBenefitIcon,
} from "@okrenahealth/ui/illustrations/benefit-icons";
import {
  ClinicsAudienceIcon,
  DentalPracticesAudienceIcon,
  DiagnosticImagingAudienceIcon,
  HospitalsAudienceIcon,
  MedicalLaboratoriesAudienceIcon,
  MedicalSuppliersAudienceIcon,
  PatientsAudienceIcon,
  PharmacyAudienceIcon,
  PrimaryHealthCentresAudienceIcon,
  SpecialistClinicsAudienceIcon,
} from "@okrenahealth/ui/illustrations/audience-icons";
import { SITE_ROUTES } from "~/config/routes";
import {
  HOMEPAGE_AUDIENCES,
  HOMEPAGE_CLOSING_CONTENT,
} from "~/features/homepage/config/homepage-content";
import Ecosystem from "~/features/homepage/components/ecosystem";
import type {
  ProductLandingBenefitIcon,
  ProductLandingFeatures,
  ProductLandingContent,
  ProductLandingPicture,
} from "~/features/product-landing/types/product-landing-content";
import WaitlistSection from "~/features/waitlist/components/waitlist-section";
import { SamePageSectionLink } from "~/shared/navigation/components/same-page-section-link";
import { createProductDestination } from "~/shared/products/utilities/create-product-destination";

const WAITLIST_DESTINATION = (pagePath: string) => `${pagePath}#waitlist`;

const BENEFIT_ICONS: Record<ProductLandingBenefitIcon, ReactNode> = {
  patientRecords: <PatientRecordsBenefitIcon />,
  scheduling: <SchedulingBenefitIcon />,
  queue: <QueueBenefitIcon />,
  branches: <BranchesBenefitIcon />,
  patientCard: <PatientCardBenefitIcon />,
  appointmentCalendar: <AppointmentCalendarBenefitIcon />,
  clinicalPlan: <ClinicalPlanBenefitIcon />,
  dental: <DentalBenefitIcon />,
};

/** Figma's icon on each audience's card, keyed by its label. */
const AUDIENCE_ICONS: Record<
  (typeof HOMEPAGE_AUDIENCES)[number]["label"],
  ReactNode
> = {
  Hospitals: <HospitalsAudienceIcon />,
  Clinics: <ClinicsAudienceIcon />,
  "Specialist Clinics": <SpecialistClinicsAudienceIcon />,
  Pharmacy: <PharmacyAudienceIcon />,
  "Medical Labs": <MedicalLaboratoriesAudienceIcon />,
  "Diagnostic & Imaging Centres": <DiagnosticImagingAudienceIcon />,
  "Dental Practices": <DentalPracticesAudienceIcon />,
  "Patients & Individuals": <PatientsAudienceIcon />,
  "Medical Suppliers": <MedicalSuppliersAudienceIcon />,
  "Primary Health Centres": <PrimaryHealthCentresAudienceIcon />,
};

/**
 * A picture of the product screen. With a tour it is quietly used, as on the
 * homepage: highlights move over its rows and a pointer presses its buttons.
 * It rises into place the first time it scrolls into view. The picture is
 * described once, as an image, and the tour is hidden from assistive
 * technology.
 */
function ProductPicture({
  picture,
  priority = false,
  startDelayInMilliseconds = 300,
  sizes = "(min-width: 1280px) 610px, (min-width: 1024px) 50vw, 100vw",
}: {
  picture: ProductLandingPicture;
  priority?: boolean;
  startDelayInMilliseconds?: number;
  sizes?: string;
}) {
  const image = (
    <Image
      src={picture.source}
      alt={picture.tour ? "" : picture.alternativeText}
      width={picture.width}
      height={picture.height}
      priority={priority}
      quality={90}
      sizes={sizes}
      className="h-auto w-full"
    />
  );

  return (
    <MarketingReveal>
      <div
        role={picture.tour ? "img" : undefined}
        aria-label={picture.tour ? picture.alternativeText : undefined}
        className="transition-[opacity,transform] duration-700 ease-out group-data-[revealed=false]/reveal:translate-y-6 group-data-[revealed=false]/reveal:opacity-0 motion-reduce:transition-none motion-reduce:group-data-[revealed=false]/reveal:translate-y-0 motion-reduce:group-data-[revealed=false]/reveal:opacity-100"
      >
        {picture.tour ? (
          <MarketingScreenTour
            picture={image}
            stops={picture.tour.stops}
            hasPointer={picture.tour.hasPointer}
            pace="quick"
            startDelayInMilliseconds={startDelayInMilliseconds}
          />
        ) : (
          image
        )}
      </div>
    </MarketingReveal>
  );
}

/** The parts of the product as a bento grid of cards under one heading. */
function FeatureBento({ features }: { features: ProductLandingFeatures }) {
  const headingIdentifier = `${features.identifier}-heading`;

  return (
    <MarketingSection
      id={features.identifier}
      aria-labelledby={headingIdentifier}
      className="bg-background"
    >
      <MarketingContainer className="max-w-[1320px]">
        <MarketingSectionHeading
          alignment="split"
          introductionSize="body"
          headingIdentifier={headingIdentifier}
          heading={features.heading}
          introduction={features.introduction}
          introductionWidth={
            features.hasNarrowIntroduction ? "narrow" : "default"
          }
          className="mb-section-heading"
        />
        <MarketingBentoGrid
          label={features.heading}
          descriptionSize={features.descriptionSize}
          rows={features.rows.map((row) => ({
            proportions: row.proportions,
            height: row.height,
            cards: row.cards.map((card, cardIndex) => ({
              identifier: card.identifier,
              title: card.title,
              description: card.description,
              tone: card.tone,
              arrangement: card.arrangement,
              mediaPlacement: card.placement,
              textWidth: card.textWidth,
              backdrop: card.backdropSource ? (
                <Image
                  src={card.backdropSource}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 715px, 100vw"
                  quality={85}
                  className="object-cover"
                />
              ) : undefined,
              media: card.picture ? (
                <ProductPicture
                  picture={card.picture}
                  startDelayInMilliseconds={300 + cardIndex * 700}
                  sizes="(min-width: 1280px) 460px, (min-width: 1024px) 40vw, 100vw"
                />
              ) : undefined,
            })),
          }))}
        />
      </MarketingContainer>
    </MarketingSection>
  );
}

/**
 * A product's own page, as in the Figma design: the hero, why it helps, one
 * row for each part of the product, who it serves, the whole ecosystem, the
 * waitlist and the closing call. The content comes in as one object so other
 * products can use the same page.
 */
export default function ProductLandingPage({
  content,
  pagePath,
}: {
  content: ProductLandingContent;
  pagePath: string;
}) {
  const { hero, benefits, features, audiences } = content;
  const waitlistDestination = WAITLIST_DESTINATION(pagePath);
  const benefitsHeadingIdentifier = `${benefits.identifier}-heading`;

  return (
    <>
      <MarketingProductHero
        identifier={hero.identifier}
        background={
          <Image
            src={hero.backgroundPhotograph}
            alt=""
            fill
            priority
            sizes="100vw"
            quality={90}
            className="object-cover"
          />
        }
        breadcrumb={
          <MarketingBreadcrumb
            tone="inverse"
            items={[
              { label: "Home", link: <Link href={SITE_ROUTES.home} /> },
              {
                label: "Solutions",
                link: <Link href={`${SITE_ROUTES.home}#products`} />,
              },
              { label: content.productName },
            ]}
          />
        }
        heading={hero.headingLines.map((line) => (
          <span key={line} className="block lg:whitespace-nowrap">
            {line}
          </span>
        ))}
        lede={<p>{hero.lede}</p>}
        actions={
          <>
            <ActionLink
              variant="accent"
              size="large"
              className="w-full sm:w-auto"
            >
              <SamePageSectionLink href={waitlistDestination}>
                Join Waitlist
              </SamePageSectionLink>
            </ActionLink>
            <ActionLink
              variant="inverseText"
              size="large"
              className="w-full sm:w-auto"
            >
              <SamePageSectionLink href={`${pagePath}#${features.identifier}`}>
                {hero.exploreLabel}
              </SamePageSectionLink>
            </ActionLink>
          </>
        }
        note={
          <p>
            <strong className="font-bold">{hero.note.lead}</strong>
            {hero.note.detail !== undefined && (
              <>
                <span aria-hidden="true"> · </span>
                <span className="sr-only">. </span>
                {hero.note.detail}
              </>
            )}
          </p>
        }
        media={<ProductPicture picture={hero.screens} priority />}
      />

      <MarketingReveal appearance="rise">
        <MarketingSection
          id={benefits.identifier}
          aria-labelledby={benefitsHeadingIdentifier}
          className="bg-accent-subtle"
        >
          <MarketingContainer className="max-w-[1320px]">
            <MarketingSectionHeading
              alignment="split"
              introductionSize="body"
              headingIdentifier={benefitsHeadingIdentifier}
              heading={benefits.heading}
              introduction={benefits.introduction}
              className="mb-section-heading"
            />
            <MarketingFeatureGrid
              columns={4}
              descriptionSize="label"
              features={benefits.items.map((benefit) => ({
                title: benefit.title,
                description: benefit.description,
                illustration: BENEFIT_ICONS[benefit.icon],
              }))}
            />
          </MarketingContainer>
        </MarketingSection>
      </MarketingReveal>

      <MarketingReveal appearance="rise">
        <FeatureBento features={features} />
      </MarketingReveal>

      <MarketingReveal appearance="rise">
        <MarketingContentSection
          identifier={audiences.identifier}
          alignment="center"
          tone="page"
          heading={audiences.heading}
          introduction={<p>{audiences.introduction}</p>}
        >
          <MarketingAudienceGrid
            audiences={HOMEPAGE_AUDIENCES.map((audience) => {
              const isServed = audience.product === content.productName;
              return {
                label: audience.label,
                tint: audience.tint,
                illustration: AUDIENCE_ICONS[audience.label],
                dimmed: !isServed,
                hint: isServed ? undefined : `Served by ${audience.product}`,
                link: (
                  <Link
                    href={createProductDestination(audience.product)}
                    aria-label={
                      isServed
                        ? `${audience.label}: see ${audience.product}`
                        : `${audience.label}: served by ${audience.product}`
                    }
                  />
                ),
              };
            })}
          />
        </MarketingContentSection>
      </MarketingReveal>

      <Ecosystem highlightedProductName={content.productName} />
      <MarketingReveal appearance="rise">
        <WaitlistSection />
      </MarketingReveal>

      <MarketingReveal appearance="rise">
        <MarketingClosingBand
          identifier={HOMEPAGE_CLOSING_CONTENT.identifier}
          tone="mint"
          heading={HOMEPAGE_CLOSING_CONTENT.heading}
          description={HOMEPAGE_CLOSING_CONTENT.description}
          action={
            <SamePageSectionLink href={waitlistDestination}>
              Join Waitlist
            </SamePageSectionLink>
          }
        />
      </MarketingReveal>
    </>
  );
}
