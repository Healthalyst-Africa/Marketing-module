# Landing page revamp plan

Status: Accepted · Specification: [spec.md](./spec.md) · Date: 2026-12-08

The homepage is rebuilt to the Figma design on a new design system, in eleven
pull requests into `dev`. The first two lay the design system down and show
it at `/control-panel`; the other nine build one section each, in Figma
order. Nothing reaches `main` until every section has merged, so the live
site never shows half of the new page.

## Decisions

- **One branch per pull request**, each cut from `origin/dev` after the
  previous one merges (`feat/landing-revamp-<n>-<part>`). The current branch
  `feat/landing-page-revamp` carries only the intent, specification and this
  plan, and merges first as the documentation pull request.
- **Release once.** `dev` shows the page as it grows, old and new sections
  side by side; the release pull request into `main` waits for pull request 11. Until then the header's and hero's Join Waitlist links point at
  `#waitlist`, which pull request 10 creates.
- **Rework, don't duplicate.** Existing shared parts that do the same job are
  reworked in place (`marketing-navigation`, `marketing-hub-diagram`,
  `marketing-closing-band`, `marketing-footer`, `marketing-icon-badge`).
  Parts the new page no longer uses are deleted in the pull request that
  stops using them, unless the About, Careers or Contact pages still need
  them.
- **The icon and illustration style stays (owner's decision, 2026-12-08).**
  Icons keep `MarketingIconBadge`: a thin ring with no fill around a Lucide
  glyph at 1.75 stroke. Illustrations keep the GitLab-style line artwork in
  `packages/ui/src/illustrations` (a soft disc, whole-shape fills, open
  outlines that stop short of closing). Where the Figma design shows tinted
  icon squares, the site uses these instead: audience cards carry their
  institution illustration. New artwork is drawn in the same style. Product
  cards are the exception: they show Figma's photographs (owner decision,
  2026-12-08).
- **Placeholder logo.** Until the Figma logo SVGs arrive (see Blocked
  inputs), the logo is a hand-built SVG traced from the prototype: one file
  to swap.
- **Sections leaving the homepage:** the FAQ with its question assistant,
  the testimonials, "principles" story and "how we work". The Figma design
  has none of them. The components stay while the About page uses them
  (`PrinciplesStory`, `Testimonials`, `ClosingCall`); `faq.tsx`, its
  configuration and `/api/faq-assistant` are removed in pull request 11 (see
  Risks).

## Blocked inputs

These do not block pull requests 1–3 but do block the sections named.

| Input                                                                               | Needed by | Owner           |
| ----------------------------------------------------------------------------------- | --------- | --------------- |
| Figma connector authorised (`/mcp`), to confirm values                              | 1         | Product owner   |
| Logo SVGs: lockup, mark, light and dark                                             | 1 (swap)  | Product owner   |
| Hero product screens exported from Figma                                            | 4         | Designer        |
| Photographs for OkrenaWallet and My Okrena: licensed, 1200 px or wider              | 6         | Designer        |
| Consent from the ten organisations, and their logo files                            | 5         | Company owner   |
| ~~Payments product name~~: decided 2026-12-09, **OkrenaWallet** (HealthPay retired) | 6, 9, 10  | Product owner   |
| "DentaFlow" (current site) or "DentalFlow" (Figma)                                  | 6, 9, 10  | Product owner   |
| Explore link destinations                                                           | 6         | Product owner   |
| Privacy notice updated; impact assessment decision                                  | 10        | Data protection |
| Footer newsletter: keep (stored as waitlist entry) or drop                          | 11        | Product owner   |

## Files that change

### 1. Design tokens, buttons and logo

| File                                                                                                                                | Change                                                                                                                   |
| ----------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `apps/okrenahealth-website/src/config/design-palettes.ts`                                                                           | One Okrena Health palette as semantic and `--brand-*` tokens; the five exploratory palettes are retired                  |
| `apps/okrenahealth-website/tailwind.config.ts`                                                                                      | Type scale, content width, margins, section spacing, radii, shadows, hero and mint gradients, new colour names           |
| `apps/okrenahealth-website/src/app/globals.css`                                                                                     | Body text 400 in the copy colour on the page surface; every transition removed under reduced motion                      |
| `apps/okrenahealth-website/src/app/layout.tsx`                                                                                      | Palette tokens without the palette cookie, script or provider                                                            |
| `packages/ui/src/primitives/button.tsx`                                                                                             | `accent` variant (gold on green), pill by default, 44 px default height, Inter 500 labels, `field` shape                 |
| `packages/ui/src/components/brand-lockup.tsx` (new)                                                                                 | A logo: mark plus live-text name, or the mark alone, announced once; replaces `brand-wordmark.tsx`                       |
| `apps/okrenahealth-website/src/components/ui/okrena-health-brand.tsx`                                                               | Replaces `healthalyst-brand.tsx`: the traced Figma mark and `OkrenaHealthLogo`; header, footer, holding page, hubs moved |
| `apps/okrenahealth-website/public/brand/`                                                                                           | Favicon, Apple icon and social image rendered from the new mark                                                          |
| `packages/ui/src/components/design-control-panel.tsx`, `apps/.../config/design-system-preview.ts`                                   | The design system preview: logo, colours, type, buttons, corners, depth, fields                                          |
| `packages/ui/src/components/palette-selector.tsx`, `theme-preference-provider.tsx`, `design-preview.tsx`, `lib/theme-preference.ts` | Deleted with the palette exploration                                                                                     |
| `DESIGN.md`                                                                                                                         | Rewritten to the specification, with the "Rules this replaces" table; inner-page records kept                            |
| `AGENTS.md`, `docs/website-assets.md`, `packages/ui/README.md`, `apps/okrenahealth-website/README.md`                               | Name the new palette, logo and kept icon style; drop the retired components                                              |

### 2. Shared parts

In `packages/ui/src/`, each shown with sample content on `/control-panel`.
Built as grids and stacks rather than one file per card, so each section
passes a list. The header, footer, closing band and hub change in their own
section pull requests (3, 11, 11 and 9), so existing pages change once.

| File                                                                                                       | Change                                                                                          |
| ---------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `components/marketing-section-heading.tsx` (new)                                                           | Section heading in Young Serif with optional lede; centred or split; default or inverse tone    |
| `components/marketing-surface-card.tsx` (new)                                                              | Raised, flat or panel card; as a link, the hover lift and focus ring                            |
| `components/marketing-dark-panel.tsx` (new)                                                                | Rounded forest panel with an optional decoration layer                                          |
| `components/marketing-feature-grid.tsx` (new)                                                              | Ringed icon (the kept `MarketingIconBadge`), title, description; three columns                  |
| `components/marketing-audience-grid.tsx` (new)                                                             | Tinted cards, each with a line illustration and label, optionally linked; five columns          |
| `components/marketing-product-stack.tsx` (new)                                                             | Product cards: photograph, panel, key features, Explore link; sticky stacking, a list on phones |
| `components/marketing-logo-wall.tsx` (new)                                                                 | Grid of named logos; renders nothing for an empty list                                          |
| `primitives/checkbox.tsx` (new, from the shadcn registry)                                                  | For the products-of-interest group and the updates box                                          |
| `types/form-definition.ts`, `components/dynamic-form-fields.tsx`                                           | `checkboxGroup` and `checkbox` field kinds, 44 px rows, linked guidance and errors              |
| `forms/form-field-validation.ts`, `components/marketing-contact.tsx`                                       | A required group fails with none ticked; every ticked value is submitted, separated by commas   |
| `components/design-control-panel.tsx`                                                                      | Takes further sections; `DesignPreviewSection` exported                                         |
| `apps/okrenahealth-website/src/features/control-panel/components/` (new)                                   | `shared-parts-preview.tsx`: every part above with sample content                                |
| `apps/okrenahealth-website/public/images/products/`, `shared/products/config/product-photographs.ts` (new) | Six product photographs from Figma, by product name; logged in `docs/website-assets.md`         |
| `DESIGN.md`, `packages/ui/README.md`                                                                       | List the new parts                                                                              |

### 3–11. Sections

| Pull request         | Files                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 3. Header            | `features/site-navigation/components/site-header.tsx`, `config/site-navigation.ts` (Solutions, About, Contact us, phone from `config/company-phone.ts`, Join Waitlist → `/#waitlist`); `packages/ui/src/components/marketing-navigation.tsx` (phone link, scroll shadow, links beside the logo); `src/app/globals.css` (`--site-header-height`, `scroll-padding-top`). The FAQ link and the Sign in and Get started buttons leave the header, as in Figma                                                                                                                                                                                                                                                                                                                                                                                                             |
| 4. Hero              | `features/homepage/components/hero.tsx`, `config/homepage-content.ts` (Figma copy; Join Waitlist → `/#waitlist`, Explore Products → `/#products`), `public/images/hero-close-ups/` (four HealthSchedule close-up screenshots with sample data); `packages/ui/src/components/marketing-hero.tsx`, `marketing-floating-screens.tsx`, `marketing-form-replay.tsx` and `marketing-screen-tour.tsx` (new; floating cards, in which the registration and vital-signs forms fill themselves in and the screenshots are quietly toured; the floating cards and curved edge follow bamboohr.com), `illustrations/radiant-arcs-illustration.tsx` kept as the field's pattern, the button's `inverseText` variant; `shared/navigation/components/same-page-section-link.tsx` (new). The six old hero photographs are deleted; `marketing-rotating-hero` stays for the About page |
| 5. Logo wall         | `features/homepage/components/trusted-by.tsx` (new, after the hero in `homepage.tsx`), `config/approved-organizations.ts` (new, empty until consent), `types/approved-organization.ts` (new), the draft heading in `config/homepage-content.ts`; `public/images/organizations/` is created with the first approved logo                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| 6. Product cards     | `features/homepage/components/product-suite.tsx`, `shared/products/config/products.ts` (each card's Figma summary and four key features, in Figma's order), `shared/products/types/product.ts`; Explore opens the enquiry form with the product chosen (`createContactDestination`); the six photographs already in `public/images/products/`. The payments product is left out for now, by the product owner's decision; it joins once its name and photograph are settled                                                                                                                                                                                                                                                                                                                                                                                           |
| 7. African realities | `features/homepage/components/african-conditions.tsx`, `config/homepage-content.ts`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| 8. Audiences         | `features/homepage/components/built-for.tsx`, `shared/products/config/institutions.ts`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| 9. Hub panel         | `features/homepage/components/ecosystem.tsx`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| 10. Waitlist         | `db/waitlist-signups.sql` (new); `src/app/api/waitlist/route.ts` (new); `src/features/waitlist/` (new): `components/waitlist-section.tsx`, `config/waitlist-content.ts`, `config/waitlist-fields.ts`, `types/waitlist-signup.ts`, `utilities/waitlist-validation.ts`, `utilities/waitlist-throttle.ts`, `services/waitlist-storage.ts`, `services/waitlist-acknowledgement.ts`; `AGENTS.md` (lists the feature)                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| 11. Close and footer | `shared/page-sections/components/closing-call.tsx`, `features/site-navigation/components/site-footer.tsx`, `features/homepage/components/homepage.tsx` (final order); deletes `faq.tsx`, `how-we-work.tsx`, `config/faqs.ts`, `config/faq-assistant-content.ts`, `config/approach-stages.ts`, `services/faq-assistant-*.ts`, `utilities/faq-assistant-throttle.ts`, `types/faq.ts`, `src/app/api/faq-assistant/route.ts`                                                                                                                                                                                                                                                                                                                                                                                                                                              |

Paths in the sections table are under `apps/okrenahealth-website/` (and
`src/` where not shown).

## Order of work

Each pull request runs `pnpm test-all` (exit 0) and is checked in the browser
at 1440 × 900 and 375 × 812 with no console errors and no sideways scroll at
320 px. The proof below is what is specific to each.

1. **Design tokens, buttons and logo** — proof: `/control-panel` shows every
   colour, type size, radius, shadow, button variant and both logo versions;
   text colours pass 4.5:1 on their backgrounds (checked in the preview with
   the contrast tool); the current pages still render, with the new body
   weight. Screenshot of the preview.
2. **Shared parts** — proof: every part in the table renders on
   `/control-panel` with its states (linked-card hover and focus, sticky
   stacking on laptops and a list on phones, checkboxes by keyboard with
   every ticked value submitted). The Solutions menu and mobile sheet are
   proved with the header in 3. Screenshot of the preview.
3. **Header** — proof: on every page the header is sticky, gains its shadow
   after scrolling, the phone opens `tel:`, Join Waitlist goes to
   `/#waitlist`; the mobile menu traps and returns focus.
4. **Hero** — proof: one `h1` on the page; both actions reach their targets;
   the product screens load as responsive images without layout shift
   (Lighthouse CLS under 0.1).
5. **Logo wall** — proof: with the empty list the section is absent from the
   page and the accessibility tree; with a test list in a local change it
   renders, each logo named.
6. **Product cards** — proof: seven cards stack while scrolling on desktop;
   with reduced motion emulated in Chrome DevTools they lay out as a list;
   each Explore link reaches its destination.
7. **African realities** — proof: six features, headings in order.
8. **Audiences** — proof: cards render at both widths; linked cards lift on
   hover and focus. Figma's ten audiences; four new illustrations (clinic,
   specialist clinic, patients, primary health centre). Added in the build:
   each product card has an anchor (`#product-<name>`), and the audience
   cards, footer and Solutions menu link to it. Their old "select a product"
   step stopped working when step 6 replaced the tabs with the stack.
9. **Hub panel** — proof: eight products around the logo; the diagram has a
   text alternative listing them. Built as a new `MarketingSolutionsOrbit`
   (the About page keeps `MarketingHubDiagram`), with a dotted Africa
   drawn for the background; on phones the products become a two-column
   grid. Each node opens its product card.
10. **Waitlist** — first the table: a person applies `db/waitlist-signups.sql`
    to the database in `DATABASE_URL` before the pull request merges. Proof:
    requests to the local route return `saved` 201 (row stored, email sent to
    a test inbox), the same email again `alreadyOnList` 200 with no new row,
    a bad field `invalid` 422 keyed by field, the honeypot filled a silent
    `saved` with no row, repeated posts `throttled` 429, and with the database
    address broken `unavailable` 503. In the browser: every form state in the
    specification, focus to the first error and to the confirmation.
    As built: the form reuses `MarketingEnquiryForm` (new `headingLevel` and
    `fullWidthSubmit` options; an "already on the list" message from the
    server replaces the success text, for later use). Departure from the
    spec, after a security review: a repeat sign-up answers `saved` like a
    new one and gets no second email, so the form cannot be used to check
    whether an address is on the list; the confirmation greets "Hello," and
    repeats nothing the visitor typed. Products listed are the
    site's eight. The table also takes footer newsletter rows (no name or
    organisation) for step 11.
11. **Closing band and footer** — the section order and the deletions below
    were done early, at the owner's request (2026-12-09), before steps 9 and
    10; the closing band and footer remain. Also deleted then: the shared
    `MarketingFAQ`, `MarketingQuestionAssistant` (and its types) and
    `MarketingNumberedSteps`, which nothing else used, and the Gemini
    variables in `.env.example` and `turbo.json`. Proof: the homepage matches the Figma order
    top to bottom; no import of a deleted file remains; `/api/faq-assistant`
    answers 404; About, Careers and Contact still render with the new header
    and footer. Screenshot of the whole page at both widths.

Then the release pull request from `dev` to `main`, after the user approves.

**Parallel work.** Pull requests 1 and 2 run in order. After 2, pull request
10 (waitlist) touches only new files, `AGENTS.md` and the database, and can
run in its own session and worktree beside 3–9. Pull requests 3–9 each edit
their own component but share `homepage-content.ts` and `homepage.tsx`, so
they run in order.

## Risks

- **The live site breaks between pull requests.** `main` is not released
  until pull request 11; every pull request still passes `pnpm test-all` and
  is checked in the browser on `dev`.
- **Shared button variants change other pages.** The new variants are added
  beside the old ones, and existing call sites are moved over in pull
  request 1; the preview and the About, Careers and Contact pages are
  checked in the same pull request.
- **Sticky stacking is the riskiest step (6).** It depends on no ancestor
  having `overflow: hidden` and on the header height. Built and checked first
  on `/control-panel` in pull request 2; reduced motion falls back to a list.
- **Personal data stored before the privacy notice covers it.** Pull request
  10 can merge into `dev`, but the release to `main` waits for the data
  protection owner's go-ahead. The route answers 503 while maintenance mode
  is on, as the other routes do.
- **The table missing in production.** The route answers `unavailable` 503
  rather than failing loudly; the release checklist includes applying the SQL
  to the production database.
- **Removing the FAQ assistant.** It is a working feature with its own route.
  Removing it follows the Figma design; if the owner wants it kept, it moves
  to the Contact page instead, and pull request 11 changes accordingly.
- **Measured colours drift from Figma.** All colours live in one file; once
  the connector is authorised, correcting them is a one-file change.

## Rejected alternatives

- **One large pull request** — too big to review, and nothing could be
  previewed until all of it was done.
- **Building sections before the design system** — each section would invent
  its own values, which is how the current page drifted.
- **A third-party form or mailing service for the waitlist** — adds a
  processor of personal data and a script; the website already has a
  database, throttle and email sender.
- **Animation library for the stacking cards** — CSS sticky does it with no
  dependency and degrades cleanly.
- **Releasing each section to `main` as it lands** — the live page would mix
  two designs for weeks.

## Proof

`pnpm test-all` exits 0 on every pull request. On `dev` after pull request
11: the homepage at 1440 × 900 and 375 × 812 matches the Figma sections in
order; keyboard-only run through header, menus, every link and the waitlist
form; reduced motion emulated; no console errors or failed requests; the
waitlist states from step 10 repeated against the preview deployment.
Screenshots of each section go to Slack `#healthalyst-development-frontend`
with its pull request, never into the repository.

## Step 11 as built (2026-12-09)

- Closing band: `MarketingClosingBand` gains a centred `mint` tone; the
  homepage uses it with Figma's wording and Join Waitlist. The About page
  keeps the brand-tone band.
- Footer to Figma: description, newsletter field, Product / Company /
  Legal, copyright, faint wordmark. Pricing and Help Center are left out
  until their pages exist; legal links stay disabled until theirs do. The
  office address and the Connect column are gone, as in Figma; the address
  is still on the contact page.
- The newsletter posts to `/api/waitlist` with `source` "footer-newsletter"
  and is stored as a waitlist row with updates ticked. A repeat sign-up
  changes nothing, consent included (security review): recording later
  consent for an existing entry needs a confirmation link first.
- Hero figures (120+, 85+, 60+, 45+) from Figma are shown under the hero
  and marked UNCONFIRMED in `homepage-content.ts`: an accountable owner
  must confirm them before `main`, or they come out.
- Not changed: Figma spells the dental product "DentalFlow"; the site keeps
  "DentaFlow" until the product name is confirmed.
- Removed "Built for African operating conditions" (step 7): the section is
  not in the Figma design (product owner, 2026-12-09). Its carousel, the
  four operating-condition illustrations and their unused icons go with it;
  the facility-scale illustration stays for the control panel preview.
