import type { ReactNode } from "react";
import {
  DentalIcon,
  HealthcareWalletIcon,
  ImagingIcon,
  LaboratoryIcon,
  PatientAppIcon,
  PharmacyIcon,
  SchedulingIcon,
  SupplyIcon,
} from "@okrenahealth/icons";

/** The icon for each product, keyed by product name. */
export const PRODUCT_ICONS_BY_NAME: Readonly<Record<string, ReactNode>> = {
  HealthSchedule: <SchedulingIcon />,
  LabConnect: <LaboratoryIcon />,
  PharmaDesk: <PharmacyIcon />,
  DentaFlow: <DentalIcon />,
  ImagingHub: <ImagingIcon />,
  MedSupply: <SupplyIcon />,
  OkrenaWallet: <HealthcareWalletIcon />,
  "My Okrena": <PatientAppIcon />,
};
