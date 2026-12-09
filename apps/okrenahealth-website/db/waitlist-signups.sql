-- Waitlist storage for the Okrena Health marketing website.
--
-- Run once against the database named in DATABASE_URL, either through the
-- Neon SQL editor or with:
--
--   psql "$DATABASE_URL" -f db/waitlist-signups.sql
--
-- The application never runs these statements itself. It only inserts rows,
-- so the schema is applied and reviewed by a person.
--
-- Personal data under the Nigeria Data Protection Act 2023: names, email
-- addresses, phone numbers and organisation details, to tell people when
-- Okrena Health is available. No health data. Rows are kept until a year
-- after launch, or until the person asks to be removed.

CREATE TABLE IF NOT EXISTS waitlist_signups (
  signup_id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  source text NOT NULL,
  full_name text,
  email_address text NOT NULL,
  organization_name text,
  organization_type text,
  phone_number text,
  products_of_interest text[] NOT NULL DEFAULT '{}',
  wants_product_updates boolean NOT NULL DEFAULT false,
  updates_consented_at timestamptz,
  signed_up_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT waitlist_signups_source_allowed
    CHECK (source IN ('waitlist-form', 'footer-newsletter')),
  -- The full form needs a name and organisation; the footer field only an
  -- email address, with updates ticked.
  CONSTRAINT waitlist_signups_form_fields_present
    CHECK (
      source = 'footer-newsletter'
      OR (
        full_name IS NOT NULL
        AND organization_name IS NOT NULL
        AND organization_type IS NOT NULL
      )
    ),
  CONSTRAINT waitlist_signups_full_name_length
    CHECK (full_name IS NULL OR char_length(full_name) BETWEEN 2 AND 120),
  CONSTRAINT waitlist_signups_email_address_length
    CHECK (char_length(email_address) BETWEEN 3 AND 254),
  CONSTRAINT waitlist_signups_organization_name_length
    CHECK (
      organization_name IS NULL
      OR char_length(organization_name) BETWEEN 2 AND 160
    ),
  CONSTRAINT waitlist_signups_organization_type_length
    CHECK (
      organization_type IS NULL
      OR char_length(organization_type) BETWEEN 1 AND 80
    ),
  CONSTRAINT waitlist_signups_phone_number_length
    CHECK (phone_number IS NULL OR char_length(phone_number) BETWEEN 7 AND 20),
  CONSTRAINT waitlist_signups_products_of_interest_count
    CHECK (cardinality(products_of_interest) <= 12),
  CONSTRAINT waitlist_signups_consent_recorded
    CHECK (wants_product_updates = (updates_consented_at IS NOT NULL))
);

-- One entry per email address, whatever its letter case.
CREATE UNIQUE INDEX IF NOT EXISTS waitlist_signups_email_address_unique
  ON waitlist_signups (lower(email_address));

-- Newest sign-ups first when an operator reviews the table.
CREATE INDEX IF NOT EXISTS waitlist_signups_signed_up_at_index
  ON waitlist_signups (signed_up_at DESC);
