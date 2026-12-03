import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { SiteMaintenancePage } from "~/features/site-maintenance/components/site-maintenance-page";
import {
  isSiteUnderMaintenance,
  SITE_MAINTENANCE_CONTENT,
} from "~/features/site-maintenance/config/site-maintenance";

export const metadata: Metadata = {
  title: SITE_MAINTENANCE_CONTENT.metadataTitle,
  description: SITE_MAINTENANCE_CONTENT.metadataDescription,
  robots: { index: false, follow: false },
};

export default async function MaintenanceRoute() {
  // Read the maintenance switch on each request rather than at build time.
  await connection();
  if (!isSiteUnderMaintenance()) {
    notFound();
  }
  return <SiteMaintenancePage />;
}
