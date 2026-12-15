"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MarketingAudienceGrid } from "@okrenahealth/ui/components/marketing-audience-grid";
import { MarketingContentSection } from "@okrenahealth/ui/components/marketing-content-section";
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
import {
  HOMEPAGE_AUDIENCES,
  HOMEPAGE_AUDIENCES_CONTENT,
} from "~/features/homepage/config/homepage-content";
import { createProductDestination } from "~/shared/products/utilities/create-product-destination";
import { scrollToSamePageSection } from "~/shared/navigation/utilities/scroll-to-same-page-section";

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

/** Who the products serve, each card opening its product in the product suite. */
export default function BuiltFor() {
  const currentPath = usePathname();

  return (
    <MarketingContentSection
      identifier={HOMEPAGE_AUDIENCES_CONTENT.identifier}
      alignment="center"
      tone="page"
      heading={HOMEPAGE_AUDIENCES_CONTENT.heading}
      introduction={<p>{HOMEPAGE_AUDIENCES_CONTENT.introduction}</p>}
      revealContent
    >
      <MarketingAudienceGrid
        audiences={HOMEPAGE_AUDIENCES.map((audience) => ({
          label: audience.label,
          tint: audience.tint,
          illustration: AUDIENCE_ICONS[audience.label],
          link: (
            <Link
              href={createProductDestination(audience.product)}
              aria-label={`${audience.label}: see ${audience.product}`}
              onClick={(clickEvent) =>
                scrollToSamePageSection(
                  clickEvent,
                  createProductDestination(audience.product),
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
