import type { ReactNode } from "react";
import { DentalIllustration } from "@okrenahealth/ui/illustrations/dental-illustration";
import { HealthcareWalletIllustration } from "@okrenahealth/ui/illustrations/healthcare-wallet-illustration";
import { HospitalIllustration } from "@okrenahealth/ui/illustrations/hospital-illustration";
import { ImagingIllustration } from "@okrenahealth/ui/illustrations/imaging-illustration";
import { LaboratoryIllustration } from "@okrenahealth/ui/illustrations/laboratory-illustration";
import { MedicalSupplyIllustration } from "@okrenahealth/ui/illustrations/medical-supply-illustration";
import { PatientAppIllustration } from "@okrenahealth/ui/illustrations/patient-app-illustration";
import { PharmacyIllustration } from "@okrenahealth/ui/illustrations/pharmacy-illustration";

/** The illustration of the institution each product serves, keyed by product name. */
export const PRODUCT_ILLUSTRATIONS_BY_NAME: Readonly<
  Record<string, ReactNode>
> = {
  HealthSchedule: <HospitalIllustration />,
  LabConnect: <LaboratoryIllustration />,
  PharmaDesk: <PharmacyIllustration />,
  DentaFlow: <DentalIllustration />,
  ImagingHub: <ImagingIllustration />,
  MedSupply: <MedicalSupplyIllustration />,
  OkrenaWallet: <HealthcareWalletIllustration />,
  "My Okrena": <PatientAppIllustration />,
};
