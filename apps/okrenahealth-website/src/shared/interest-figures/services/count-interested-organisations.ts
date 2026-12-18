import { neon } from "@neondatabase/serverless";
import { INTEREST_FIGURE_GROUPS } from "~/shared/interest-figures/config/interest-figures";

/*
 * One read across both forms' tables. Each organisation is counted once
 * per figure by its email address, whatever its case, so a waitlist
 * sign-up that also sent an enquiry counts once. Footer sign-ups have no
 * organisation type and are not counted. Only totals leave the database.
 */
const COUNT_STATEMENT = `
  WITH organisations AS (
    SELECT lower(email_address) AS email_address,
           organization_type AS organisation_type,
           TRUE AS from_waitlist
    FROM waitlist_signups
    WHERE organization_type IS NOT NULL
    UNION ALL
    SELECT lower(email_address), institution_type, FALSE
    FROM contact_enquiries
  ),
  groups AS (
    SELECT group_index::int AS group_index, waitlist_types, contact_types
    FROM jsonb_to_recordset($1::jsonb)
      AS group_types(group_index int, waitlist_types text[], contact_types text[])
  )
  SELECT groups.group_index,
         count(DISTINCT organisations.email_address)::int AS organisation_count
  FROM groups
  LEFT JOIN organisations
    ON (organisations.from_waitlist
        AND organisations.organisation_type = ANY (groups.waitlist_types))
    OR (NOT organisations.from_waitlist
        AND organisations.organisation_type = ANY (groups.contact_types))
  GROUP BY groups.group_index
  ORDER BY groups.group_index
`;

/**
 * Counts the organisations behind each headline figure, in the order of
 * `INTEREST_FIGURE_GROUPS`. Returns null when the database is not
 * configured or cannot be read, so the page can leave the figures out
 * instead of showing wrong ones. Reads `DATABASE_URL` on the server only.
 */
export async function countInterestedOrganisations(): Promise<
  readonly number[] | null
> {
  const connectionString = process.env["DATABASE_URL"]?.trim();

  if (!connectionString) {
    return null;
  }

  const groupTypes = INTEREST_FIGURE_GROUPS.map((group, groupIndex) => ({
    group_index: groupIndex,
    waitlist_types: group.waitlistTypes,
    contact_types: group.contactTypes,
  }));

  try {
    const executeQuery = neon(connectionString);
    const countRows = await executeQuery.query(COUNT_STATEMENT, [
      JSON.stringify(groupTypes),
    ]);
    const counts = INTEREST_FIGURE_GROUPS.map(() => 0);

    for (const countRow of countRows) {
      const groupIndex = Number(countRow["group_index"]);
      const organisationCount = Number(countRow["organisation_count"]);

      if (
        Number.isInteger(groupIndex) &&
        groupIndex >= 0 &&
        groupIndex < counts.length &&
        Number.isFinite(organisationCount)
      ) {
        counts[groupIndex] = organisationCount;
      }
    }

    return counts;
  } catch (error: unknown) {
    console.error(
      "Interest figures could not be read:",
      error instanceof Error ? error.message : "unknown error"
    );
    return null;
  }
}
