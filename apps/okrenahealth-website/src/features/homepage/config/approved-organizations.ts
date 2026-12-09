import type { ApprovedOrganization } from "~/features/homepage/types/approved-organization";

/**
 * Organisations whose logos appear on the homepage, after the hero. Add one
 * only once it has agreed to appear (the company owner's decision, recorded
 * in `docs/changes/59-landing-page-revamp/spec.md` under Concerns), with its
 * logo in `public/images/organizations/`. While the list is empty the
 * section is not rendered at all.
 */
export const APPROVED_ORGANIZATIONS: readonly ApprovedOrganization[] = [];
