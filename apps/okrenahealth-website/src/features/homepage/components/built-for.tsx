"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MarketingAudienceGrid } from "@okrenahealth/ui/components/marketing-audience-grid";
import { MarketingContentSection } from "@okrenahealth/ui/components/marketing-content-section";
import { ClinicIllustration } from "@okrenahealth/ui/illustrations/clinic-illustration";
import { DentalIllustration } from "@okrenahealth/ui/illustrations/dental-illustration";
import { HospitalIllustration } from "@okrenahealth/ui/illustrations/hospital-illustration";
import { ImagingIllustration } from "@okrenahealth/ui/illustrations/imaging-illustration";
import { LaboratoryIllustration } from "@okrenahealth/ui/illustrations/laboratory-illustration";
import { MedicalSupplyIllustration } from "@okrenahealth/ui/illustrations/medical-supply-illustration";
import { PatientsIllustration } from "@okrenahealth/ui/illustrations/patients-illustration";
import { PharmacyIllustration } from "@okrenahealth/ui/illustrations/pharmacy-illustration";
import { PrimaryHealthCentreIllustration } from "@okrenahealth/ui/illustrations/primary-health-centre-illustration";
import { SpecialistClinicIllustration } from "@okrenahealth/ui/illustrations/specialist-clinic-illustration";
import {
  HOMEPAGE_AUDIENCES,
  HOMEPAGE_AUDIENCES_CONTENT,
} from "~/features/homepage/config/homepage-content";
import { createProductAnchor } from "~/shared/products/utilities/create-product-anchor";
import { scrollToSamePageSection } from "~/shared/navigation/utilities/scroll-to-same-page-section";
import { SITE_ROUTES } from "~/config/routes";

/** The illustration on each audience's card, keyed by its label. */
const AUDIENCE_ILLUSTRATIONS: Record<
  (typeof HOMEPAGE_AUDIENCES)[number]["label"],
  ReactNode
> = {
  Hospitals: <HospitalIllustration />,
  Clinics: <ClinicIllustration />,
  "Specialist Clinics": <SpecialistClinicIllustration />,
  Pharmacy: <PharmacyIllustration />,
  "Medical Labs": <LaboratoryIllustration />,
  "Diagnostic & Imaging Centres": <ImagingIllustration />,
  "Dental Practices": <DentalIllustration />,
  "Patients & Individuals": <PatientsIllustration />,
  "Medical Suppliers": <MedicalSupplyIllustration />,
  "Primary Health Centres": <PrimaryHealthCentreIllustration />,
};

/** Who the products serve, each card opening its product in the product suite. */
export default function BuiltFor() {
  const currentPath = usePathname();

  return (
    <MarketingContentSection
      identifier={HOMEPAGE_AUDIENCES_CONTENT.identifier}
      alignment="center"
      heading={HOMEPAGE_AUDIENCES_CONTENT.heading}
      introduction={<p>{HOMEPAGE_AUDIENCES_CONTENT.introduction}</p>}
    >
      <MarketingAudienceGrid
        audiences={HOMEPAGE_AUDIENCES.map((audience) => ({
          label: audience.label,
          tint: audience.tint,
          illustration: AUDIENCE_ILLUSTRATIONS[audience.label],
          link: (
            <Link
              href={`${SITE_ROUTES.home}#${createProductAnchor(audience.product)}`}
              aria-label={`${audience.label}: see ${audience.product}`}
              onClick={(clickEvent) =>
                scrollToSamePageSection(
                  clickEvent,
                  `${SITE_ROUTES.home}#${createProductAnchor(audience.product)}`,
                  currentPath
                )
              }
            />
          ),
        }))}
      />
    </MarketingContentSection>
  );
}
