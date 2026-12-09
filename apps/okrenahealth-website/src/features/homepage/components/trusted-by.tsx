import Image from "next/image";
import { MarketingLogoWall } from "@okrenahealth/ui/components/marketing-logo-wall";
import {
  MarketingContainer,
  MarketingSection,
} from "@okrenahealth/ui/components/marketing-section";
import { APPROVED_ORGANIZATIONS } from "~/features/homepage/config/approved-organizations";
import { HOMEPAGE_TRUSTED_BY_CONTENT } from "~/features/homepage/config/homepage-content";
import type { ApprovedOrganization } from "~/features/homepage/types/approved-organization";

const HEADING_IDENTIFIER = "trusted-by-heading";

/**
 * The organisations that work with Okrena Health, as a wall of logos under a
 * quiet heading. Shown only once at least one organisation has agreed to
 * appear: with an empty list the section is not rendered, so it is absent
 * from the page and from the accessibility tree.
 */
export default function TrustedBy({
  organizations = APPROVED_ORGANIZATIONS,
}: {
  organizations?: readonly ApprovedOrganization[];
}) {
  if (organizations.length === 0) {
    return null;
  }

  return (
    <MarketingSection
      aria-labelledby={HEADING_IDENTIFIER}
      className="py-12 md:py-16"
    >
      <MarketingContainer>
        <h2
          id={HEADING_IDENTIFIER}
          className="text-center text-label text-muted-foreground"
        >
          {HOMEPAGE_TRUSTED_BY_CONTENT.heading}
        </h2>
        <MarketingLogoWall
          label={HOMEPAGE_TRUSTED_BY_CONTENT.heading}
          className="mt-8"
          entries={organizations.map((organization) => ({
            name: organization.name,
            logo: (
              <Image
                src={organization.logoSource}
                alt={organization.name}
                width={organization.logoWidth}
                height={organization.logoHeight}
              />
            ),
          }))}
        />
      </MarketingContainer>
    </MarketingSection>
  );
}
