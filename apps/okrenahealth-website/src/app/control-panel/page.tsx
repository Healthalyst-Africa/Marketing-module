import type { Metadata } from "next";
import Link from "next/link";
import { DesignControlPanel } from "@okrenahealth/ui/components/design-control-panel";
import { OkrenaHealthLogo } from "~/components/ui/okrena-health-brand";
import { SharedPartsPreview } from "~/features/control-panel/components/shared-parts-preview";
import { DESIGN_COLOUR_GROUPS } from "~/config/design-palettes";
import {
  DESIGN_CORNERS,
  DESIGN_SHADOWS,
  DESIGN_TYPE_STEPS,
} from "~/config/design-system-preview";

export const metadata: Metadata = {
  title: "Design system",
  description: "The Okrena Health website's design system, for review.",
  alternates: { canonical: "/control-panel" },
  robots: { index: false, follow: false },
};

export default function ControlPanelPage() {
  return (
    <DesignControlPanel
      title="Okrena Health design system"
      description="Every colour, type step, corner, shadow, button and logo version the website uses, then the shared parts its pages are built from, so each can be reviewed before a page uses it. Values are measured from the Figma prototype until the Figma file confirms them."
      websiteLink={<Link href="/">View website</Link>}
      colourGroups={DESIGN_COLOUR_GROUPS}
      typeSteps={DESIGN_TYPE_STEPS}
      corners={DESIGN_CORNERS}
      shadows={DESIGN_SHADOWS}
      brandFieldClassName="bg-hero-field text-primary-foreground"
      logos={[
        {
          name: "Full logo on light",
          logo: <OkrenaHealthLogo size="large" />,
          surfaceClassName: "bg-card",
        },
        {
          name: "Full logo on brand green",
          logo: <OkrenaHealthLogo size="large" tone="inverse" />,
          surfaceClassName: "bg-primary",
        },
        {
          name: "Header size",
          logo: <OkrenaHealthLogo />,
          surfaceClassName: "bg-page",
        },
        {
          name: "Mark alone",
          logo: <OkrenaHealthLogo variant="mark" size="hub" />,
          surfaceClassName: "bg-panel",
        },
      ]}
    >
      <SharedPartsPreview />
    </DesignControlPanel>
  );
}
