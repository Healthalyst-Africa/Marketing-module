import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  EmailIcon,
  FacilityIcon,
  HonestyIcon,
  LegalIcon,
  LocalRealitiesIcon,
  LocationIcon,
  PatientSafetyIcon,
  PhoneIcon,
  PrivacyIcon,
} from "@okrenahealth/icons";
import { MarketingClosingBand } from "@okrenahealth/ui/components/marketing-closing-band";
import { MarketingContentSection } from "@okrenahealth/ui/components/marketing-content-section";
import { MarketingFeatureGrid } from "@okrenahealth/ui/components/marketing-feature-grid";
import { MarketingFigure } from "@okrenahealth/ui/components/marketing-figure";
import { MarketingMapEmbed } from "@okrenahealth/ui/components/marketing-map-embed";
import { MarketingPageHeader } from "@okrenahealth/ui/components/marketing-page-header";
import { MarketingPhotoCollage } from "@okrenahealth/ui/components/marketing-photo-collage";
import { MarketingRecordList } from "@okrenahealth/ui/components/marketing-record-list";
import { MarketingReveal } from "@okrenahealth/ui/components/marketing-reveal";
import {
  MarketingContainer,
  MarketingSection,
} from "@okrenahealth/ui/components/marketing-section";
import { MarketingSectionHeading } from "@okrenahealth/ui/components/marketing-section-heading";
import { MarketingSequence } from "@okrenahealth/ui/components/marketing-sequence";
import { MarketingStatistics } from "@okrenahealth/ui/components/marketing-statistics";
import { AfricaDotsIllustration } from "@okrenahealth/ui/illustrations/africa-dots-illustration";
import { BrandGlowIllustration } from "@okrenahealth/ui/illustrations/brand-glow-illustration";
import { ContourPatternIllustration } from "@okrenahealth/ui/illustrations/contour-pattern-illustration";
import { RadiantArcsGradient } from "@okrenahealth/ui/illustrations/radiant-arcs-gradient";
import {
  ABOUT_PAGE_CONTENT,
  ABOUT_PRINCIPLES,
  ABOUT_PRODUCT_SUMMARIES,
} from "~/features/about/config/about-page-content";
import {
  COMPANY_PHONE_DESTINATION,
  COMPANY_PHONE_NUMBER,
} from "~/config/company-phone";
import { CONTACT_DETAILS } from "~/features/contact-enquiry/config/contact-page-content";
import {
  HERO_ARCS_CENTRE_BELOW_BOTTOM,
  HERO_ARCS_STOPS,
} from "~/features/homepage/config/hero-arcs";
import { HOMEPAGE_STATISTICS_CONTENT } from "~/features/homepage/config/homepage-content";
import { WAITLIST_ACTION } from "~/features/site-navigation/config/site-navigation";
import { ProductHubDiagram } from "~/shared/products/components/product-hub-diagram";
import { PRODUCT_ILLUSTRATIONS_BY_NAME } from "~/shared/products/config/product-illustrations";

const PRINCIPLE_ICONS: Record<
  (typeof ABOUT_PRINCIPLES)[number]["icon"],
  ReactNode
> = {
  patientSafety: <PatientSafetyIcon />,
  privacy: <PrivacyIcon />,
  honesty: <HonestyIcon />,
  localRealities: <LocalRealitiesIcon />,
  facility: <FacilityIcon />,
  legal: <LegalIcon />,
};

/** The emerald rings behind the mission and the closing call. */
function EmeraldArcs() {
  return (
    <RadiantArcsGradient
      stops={HERO_ARCS_STOPS}
      centreBelowBottom={HERO_ARCS_CENTRE_BELOW_BOTTOM}
    />
  );
}

/**
 * The About us page, as in Figma: the company's purpose over the product
 * ecosystem, the waitlist figures, why it exists, its mission, what it
 * builds, how it works with a facility, what it stands for and is not, its
 * company details and a closing call to join the waitlist.
 */
export default function AboutPage() {
  const { whyWeExist, mission, whatWeBuild, howWeWork, companyDetails } =
    ABOUT_PAGE_CONTENT;

  return (
    <>
      <MarketingPageHeader
        tone="brand"
        shape="card"
        alignment="center"
        openingWidth="wide"
        decoration={
          <>
            <BrandGlowIllustration />
            <ContourPatternIllustration className="text-primary-foreground/40" />
            <AfricaDotsIllustration className="absolute left-1/2 top-[62%] size-[min(940px,130vw)] -translate-x-1/2 -translate-y-1/2 text-primary-foreground/[0.03]" />
          </>
        }
        heading={ABOUT_PAGE_CONTENT.heading}
        lede={ABOUT_PAGE_CONTENT.introductionParagraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      >
        <ProductHubDiagram
          nodeStyle="beside"
          className="lg:mx-auto lg:max-w-[1020px]"
        />
      </MarketingPageHeader>
      <MarketingReveal appearance="rise">
        <MarketingStatistics
          label={HOMEPAGE_STATISTICS_CONTENT.label}
          statistics={HOMEPAGE_STATISTICS_CONTENT.statistics}
        />
      </MarketingReveal>
      <MarketingReveal appearance="rise">
        <MarketingContentSection
          identifier={whyWeExist.identifier}
          heading={whyWeExist.heading}
          introduction={whyWeExist.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          mediaWidth="half"
          mediaPosition="start"
          media={
            <MarketingPhotoCollage
              topImage={
                <Image
                  src={whyWeExist.photographs.reception.source}
                  alt={whyWeExist.photographs.reception.alternative}
                  fill
                  sizes="(min-width: 1280px) 290px, (min-width: 1024px) 24vw, 45vw"
                  className="object-cover"
                />
              }
              bottomImage={
                <Image
                  src={whyWeExist.photographs.laboratory.source}
                  alt={whyWeExist.photographs.laboratory.alternative}
                  fill
                  sizes="(min-width: 1280px) 290px, (min-width: 1024px) 24vw, 45vw"
                  className="object-cover"
                />
              }
              tallImage={
                <Image
                  src={whyWeExist.photographs.consultation.source}
                  alt={whyWeExist.photographs.consultation.alternative}
                  fill
                  sizes="(min-width: 1280px) 290px, (min-width: 1024px) 24vw, 45vw"
                  className="object-cover"
                />
              }
            />
          }
        />
      </MarketingReveal>
      <MarketingReveal appearance="rise">
        <MarketingContentSection
          identifier={mission.identifier}
          tone="brand"
          alignment="center"
          decoration={<EmeraldArcs />}
          introductionSize="large"
          introductionWidth="medium"
          heading={mission.heading}
          introduction={<p>{mission.statement}</p>}
        />
      </MarketingReveal>
      <MarketingReveal appearance="rise">
        <MarketingSection
          id={whatWeBuild.identifier}
          aria-labelledby={`${whatWeBuild.identifier}-heading`}
          className="bg-accent-subtle py-12 md:py-20"
        >
          <MarketingContainer className="max-w-[1320px]">
            <MarketingSectionHeading
              alignment="split"
              headingIdentifier={`${whatWeBuild.identifier}-heading`}
              heading={whatWeBuild.heading}
              introduction={whatWeBuild.introduction}
              introductionSize="body"
              className="mb-12 lg:grid-cols-[minmax(0,1fr)_600px]"
            />
            <MarketingFeatureGrid
              columns={4}
              columnGap="compact"
              headingLevel={3}
              descriptionSize="label"
              illustrationSurface="soft"
              features={ABOUT_PRODUCT_SUMMARIES.map((summary) => ({
                title: summary.title,
                description: summary.description,
                illustration:
                  PRODUCT_ILLUSTRATIONS_BY_NAME[summary.productName],
              }))}
            />
          </MarketingContainer>
        </MarketingSection>
      </MarketingReveal>
      <MarketingReveal appearance="rise">
        <MarketingContentSection
          identifier={howWeWork.identifier}
          heading={howWeWork.heading}
          mediaWidth="half"
          mediaPosition="start"
          media={
            <MarketingFigure
              aspect="landscape"
              image={
                <Image
                  src={howWeWork.photograph.source}
                  alt={howWeWork.photograph.alternative}
                  fill
                  sizes="(min-width: 1280px) 600px, (min-width: 1024px) 45vw, calc(100vw - 40px)"
                  className="object-cover"
                />
              }
            />
          }
        >
          <MarketingSequence steps={howWeWork.steps} appearance="tiles" />
        </MarketingContentSection>
      </MarketingReveal>
      <MarketingReveal appearance="rise">
        <MarketingContentSection
          identifier={ABOUT_PAGE_CONTENT.whatWeStandFor.identifier}
          alignment="center"
          heading={ABOUT_PAGE_CONTENT.whatWeStandFor.heading}
        >
          <MarketingFeatureGrid
            alignment="center"
            descriptionSize="label"
            features={ABOUT_PRINCIPLES.map((principle) => ({
              title: principle.title,
              description: principle.description,
              icon: PRINCIPLE_ICONS[principle.icon],
            }))}
          />
        </MarketingContentSection>
      </MarketingReveal>
      <MarketingReveal appearance="rise">
        <MarketingContentSection
          identifier={ABOUT_PAGE_CONTENT.whoWeAreNot.identifier}
          tone="ink"
          alignment="center"
          introductionSize="large"
          introductionWidth="full"
          heading={ABOUT_PAGE_CONTENT.whoWeAreNot.heading}
          introduction={<p>{ABOUT_PAGE_CONTENT.whoWeAreNot.statement}</p>}
        />
      </MarketingReveal>
      <MarketingReveal appearance="rise">
        <MarketingContentSection
          identifier={companyDetails.identifier}
          heading={companyDetails.heading}
          media={
            <MarketingMapEmbed
              embedSource={companyDetails.map.embedSource}
              mapTitle={companyDetails.map.title}
              className="aspect-[5/4] w-full"
            />
          }
        >
          <MarketingRecordList
            termVisibility="hidden"
            descriptionSize="large"
            records={[
              {
                term: "Company",
                description: companyDetails.registration,
                icon: <FacilityIcon />,
              },
              {
                term: "Office",
                description: companyDetails.office,
                icon: <LocationIcon />,
              },
              {
                term: "Phone and WhatsApp",
                description: (
                  <a
                    href={COMPANY_PHONE_DESTINATION}
                    className="underline-offset-4 hover:underline"
                  >
                    {COMPANY_PHONE_NUMBER}
                  </a>
                ),
                icon: <PhoneIcon />,
              },
              ...(CONTACT_DETAILS.email
                ? [
                    {
                      term: "Email",
                      description: (
                        <a
                          href={`mailto:${CONTACT_DETAILS.email}`}
                          className="underline-offset-4 hover:underline"
                        >
                          {CONTACT_DETAILS.email}
                        </a>
                      ),
                      icon: <EmailIcon />,
                    },
                  ]
                : []),
            ]}
          />
        </MarketingContentSection>
      </MarketingReveal>
      <MarketingReveal appearance="rise">
        <MarketingClosingBand
          tone="mint"
          identifier={ABOUT_PAGE_CONTENT.closing.identifier}
          heading={ABOUT_PAGE_CONTENT.closing.heading}
          description={ABOUT_PAGE_CONTENT.closing.description}
          action={
            <Link href={WAITLIST_ACTION.destination}>
              {WAITLIST_ACTION.label}
            </Link>
          }
        />
      </MarketingReveal>
    </>
  );
}
