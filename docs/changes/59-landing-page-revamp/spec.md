# Landing page revamp specification

Status: Accepted · Intent: [intent.md](./intent.md) · Date: 2026-12-08

## Summary

The landing page is rebuilt to the Okrena Health Figma design ("Okrenahealth –
Landing page"), finished to the standard of bamboohr.com. A new design system
comes first: colour, type, spacing, corners, depth and motion, and the shared
parts every section uses. Ten sections are then rebuilt on it, one pull
request each. **Join Waitlist** becomes the main action, backed by a working
waitlist. Headings stay in Young Serif.

**Sources:** Figma decides **what** each section contains and how it is laid
out. BambooHR decides **how finished** it feels: confident type, warm
neutrals, soft depth, product screens shown large, one button style, calm
spacing and small hover details. Where the two disagree, Figma wins on content
and layout, and BambooHR wins on finish.

## Design system

The tokens below replace the current defaults in
`apps/okrenahealth-website/src/config/design-palettes.ts` and the website's
Tailwind theme. Shared parts live in `packages/ui` and stay brand-neutral; the
website supplies the Okrena Health values.

### Colour

Values are measured from the Figma prototype on screen and **must be
confirmed against the Figma file** once the Figma connector is authorised
(see Concerns).

| Role               | Value                 | Use                                                                 |
| ------------------ | --------------------- | ------------------------------------------------------------------- |
| Forest (deep)      | `#13301E`             | Dark panels, primary buttons on light, footer wordmark tint         |
| Hero green, top    | `#025950`             | Hero field, top of the gradient                                     |
| Hero green, bottom | `#019279`             | Hero field, bottom of the gradient                                  |
| Hero arc           | `#017060`             | Concentric arcs in the hero                                         |
| Gold               | `#C8A062`             | The logo's plus, the accent button on green, gold lines in diagrams |
| Mint, light / deep | `#B9F7E8` / `#24CEA9` | Closing band gradient                                               |
| Cream              | `#FFFCF5`             | "African realities" band                                            |
| Page               | `#FBFBFB`             | Page surface                                                        |
| Panel              | `#F4F6F5`             | Product card text panels, footer                                    |
| Mist               | `#D7E1DA`             | Circles in the hub diagram                                          |
| Ink                | `#1E2420`             | Headings on light                                                   |
| Text               | `#38312F`             | Body text (warm, after BambooHR)                                    |
| Text, soft         | `#5F6B64`             | Descriptions and helper text                                        |
| Edge               | `#E3E8E5`             | 1 px card and field edges                                           |
| Success            | `#22A75A`             | Feature check marks                                                 |
| Error              | `#B42318`             | Field errors                                                        |

Audience cards use five soft tints with a matching deeper text colour (blue,
green, violet, teal, amber, rose, slate, peach, lime), each meeting WCAG AA for
its text. Every colour pair used for text meets 4.5:1 (3:1 for 24 px and
larger).

### Type

Young Serif for headings (one weight, always `font-normal`), Inter for
everything else. Body text moves from light (300) to regular (400), after
BambooHR, so it reads warmer and firmer.

| Step       | Desktop / mobile | Line height | Font, weight | Use                               |
| ---------- | ---------------- | ----------- | ------------ | --------------------------------- |
| Display    | 64 / 40 px       | 1.05        | Young Serif  | Hero heading                      |
| Section    | 48 / 32 px       | 1.1         | Young Serif  | Section headings                  |
| Card title | 24 / 20 px       | 1.25        | Young Serif  | Product card and panel titles     |
| Item title | 20 / 18 px       | 1.3         | Inter 600    | Feature and audience titles       |
| Lede       | 20 / 18 px       | 1.6         | Inter 400    | Paragraph under a section heading |
| Body       | 17 / 16 px       | 1.65        | Inter 400    | Paragraphs and descriptions       |
| Label      | 15 px            | 1.4         | Inter 500    | Buttons, navigation, field labels |
| Small      | 14 px            | 1.5         | Inter 400    | Helper text, legal, footer        |

Headings: tracking −0.01em, sentence case, at most 20 words.

### Space and layout

- Content width 1200 px; margins 20 px on phones, 32 px on tablets, 40 px up.
- Spacing scale (px): 4, 8, 12, 16, 24, 32, 48, 64, 96, 128.
- Section padding: 128 px top and bottom on desktop, 72 px on phones.
- Headings to content: 48 px desktop, 32 px phones.

### Corners

| Element                                        | Radius |
| ---------------------------------------------- | ------ |
| Buttons, the phone pill                        | Full   |
| Fields                                         | 12 px  |
| Icon badges (existing ring)                    | Full   |
| Cards (product interface, features, audiences) | 20 px  |
| Product cards, form card                       | 24 px  |
| Panels (dark panel, closing band)              | 32 px  |

### Depth

| Level    | Shadow                                                        | Use                                      |
| -------- | ------------------------------------------------------------- | ---------------------------------------- |
| Flat     | none, 1 px edge                                               | Fields, footer, product panels           |
| Raised   | `0 1px 2px rgb(19 48 30 / 6%), 0 8px 24px rgb(19 48 30 / 8%)` | Cards at rest                            |
| Floating | `0 12px 32px rgb(19 48 30 / 14%)`                             | Hero product screens, form card, menus   |
| Hover    | Raised → floating, lift 4 px                                  | Linked cards on hover and keyboard focus |

### Motion

- Colour and background changes 150 ms; lifts and small movements 200 ms;
  nothing over 300 ms.
- Linked cards lift 4 px with a deeper shadow on hover and focus.
- **Product cards stack as you scroll** (each card sticks below the header
  while the next slides over it), using CSS sticky positioning only.
- The sticky header gains a soft shadow once the page scrolls.
- No entrance animations on scroll, count-ups, auto-advancing carousels or
  autoplaying video.
- Under `prefers-reduced-motion: reduce`, transitions are removed and product
  cards stop stacking: they lay out as a plain list.

### Icons and illustrations (kept)

The site's icon and illustration style stays as it is; this is the owner's
decision (2026-12-08) and overrides the Figma file wherever they differ.

- **Icons:** `MarketingIconBadge` from `@okrenahealth/ui`: a thin 1 px ring
  with no fill around a Lucide glyph (through `@okrenahealth/icons`) at
  1.75 stroke; 32, 40 and 64 px. Figma's tinted icon squares are not used.
- **Illustrations:** the GitLab-style line artwork in
  `packages/ui/src/illustrations`: a soft disc behind the object, whole-shape
  fills in theme colours, and 2 px outlines drawn over them that stop a few
  units short of closing. Audience cards show their institution
  illustration. New artwork is drawn in the same style. Product cards show
  Figma's photographs (owner decision, 2026-12-08).
- Illustrations take their colours from theme tokens
  (`illustration-colours.ts`), so they follow the new palette without being
  redrawn.

### Shared parts (in `packages/ui`)

| Part                                   | What it is                                                                              |
| -------------------------------------- | --------------------------------------------------------------------------------------- |
| `BrandLogo` (website wrapper)          | The Figma logo: full lockup, mark alone, light and dark versions                        |
| `ActionButton` / `ActionLink` variants | Primary (forest), accent (gold on green), outline, quiet link; sizes; the pill shape    |
| Site header                            | Sticky, logo, Solutions menu, About, Contact us, phone link, Join Waitlist; mobile menu |
| Section heading                        | Centred or split (heading left, lede right)                                             |
| Card                                   | Raised surface with optional link behaviour                                             |
| Icon badge (kept)                      | The existing `MarketingIconBadge`: thin ring, no fill, Lucide glyph at 1.75 stroke      |
| Product card                           | Product illustration and text panel, features list, Explore link; stacks on scroll      |
| Feature item                           | Icon badge, title, description                                                          |
| Audience card                          | Tinted card with its institution illustration and label                                 |
| Dark panel                             | Rounded forest panel for the hub diagram                                                |
| Hub diagram                            | The products around the logo, joined by gold lines                                      |
| Logo wall                              | A grid of organisations' logos (built, shown only when approved)                        |
| Form field set                         | Label, field, helper text, error; text, email, phone, select, checkbox group            |
| Closing band                           | Mint gradient panel with heading, lede and button                                       |
| Site footer                            | Logo, statement, newsletter field, link columns, legal line, large wordmark             |

Existing parts are reworked rather than duplicated where they cover the same
job (for example `marketing-hub-diagram`, `marketing-closing-band`,
`marketing-footer`, `marketing-navigation`).

A **design system preview** at `/control-panel` (already `noindex`) shows every
token and part, so each can be reviewed before any section uses it.

### Rules this replaces

These rules in `DESIGN.md` are replaced, and `DESIGN.md` is rewritten to this
specification when the design system lands:

| Old rule                                 | New rule                                                                      |
| ---------------------------------------- | ----------------------------------------------------------------------------- |
| No logo walls                            | A logo wall is allowed, only with each organisation's agreement               |
| No grids of icon cards                   | Feature and audience grids with ringed icons are part of the system           |
| Content is left aligned; no centred hero | The hero and some section openers are centred                                 |
| No scroll-triggered effects              | Product cards stack on scroll, with a reduced-motion fallback                 |
| No divider lines                         | One divider in the footer above the legal line, and one in the waitlist panel |
| Text weight 300                          | Body text weight 400                                                          |
| Brand mark is the text wordmark          | Brand mark is the Figma logo                                                  |

## Behaviour

### Journey 1: a visitor reads the page

1. The header stays at the top while scrolling. Solutions opens a menu of the
   products; the phone number is a `tel:` link; Join Waitlist scrolls to the
   waitlist section.
2. The hero states the promise, with **Join Waitlist** (to the form) and
   **Explore products** (to the products section).
3. The visitor scrolls the sections in the Figma order. Every "Explore …" link
   goes to its product's place on the page until product pages exist (see
   Concerns).
4. The closing band's Join Waitlist goes to the form.

### Journey 2: joining the waitlist

1. The visitor fills in the form:
   - full name, email address, organisation name and organisation type, all
     required;
   - phone number, optional;
   - products of interest, optional, any of the seven;
   - "Send me product updates", optional and unticked.
2. They submit. The button shows a sending state, and the form cannot be sent
   twice.
3. On success, the form is replaced by a confirmation in the same panel
   ("You're on the list"), and focus moves to it. An acknowledgement email
   goes to them from `Okrena Health <no-reply@mail.okrenahealth.com>`.
4. If the email address is already on the list, they see a friendly "You're
   already on the list" message. No second record is made and no second
   email is sent.
5. If sending fails, the form keeps what they typed, shows what went wrong
   and lets them try again.
6. Field errors appear beside the fields after submit or on leaving a field,
   and focus moves to the first field in error.

### Journey 3: the footer newsletter field

It collects an email address for product updates only. See Concerns: it is
either stored as a waitlist entry with updates ticked, or left out until there
is a newsletter.

## Screens and states

The page is one screen of ten sections. Each section's own pull request
records its layout at desktop (1440 px) and phone (375 px) widths and its
screenshots for Slack.

- **Header:** default, scrolled (shadow), Solutions menu open, mobile menu open.
- **Hero:** static. The product screens are images with alternative text
  describing what they show.
- **Logo wall:** shown only when the list of approved organisations is not
  empty; otherwise the section is not rendered.
- **Product cards:** default, hover and focus on the Explore link, reduced
  motion (no stacking).
- **Audience cards:** default, hover and focus if they link.
- **Waitlist form:** empty, filling in, field errors, sending, success,
  already on the list, failure (retry), too many attempts (throttled).
- **Footer newsletter:** idle, sending, subscribed, error.

## Data and API

The website's own server route, in the website's existing database (as the
contact and careers forms do). No platform API is involved.

### `POST /api/waitlist`

Request:

```json
{
  "fullName": "string",
  "email": "string",
  "organizationName": "string",
  "organizationType": "hospital-or-clinic | laboratory | pharmacy | dental-practice | imaging-centre | medical-supplier | healthcare-network | primary-health-centre | other",
  "phoneNumber": "string (optional)",
  "productsOfInterest": [
    "health-schedule",
    "dental-flow",
    "pharma-desk",
    "imaging-hub",
    "lab-connect",
    "med-supply",
    "health-pay"
  ],
  "wantsProductUpdates": false,
  "source": "waitlist-form | footer-newsletter"
}
```

Responses use the existing `{ status, message }` shape:

| Status                 | HTTP | Meaning                                                   |
| ---------------------- | ---- | --------------------------------------------------------- |
| `saved`                | 201  | New entry stored; acknowledgement sent                    |
| `saved` with `message` | 201  | Stored, but the acknowledgement email could not be sent   |
| `alreadyOnList`        | 200  | The email address is already on the list; nothing changed |
| `invalid`              | 422  | Field errors, keyed by field                              |
| `throttled`            | 429  | Too many attempts from this address                       |
| `unavailable`          | 503  | Storage failed or maintenance mode is on                  |

### Storage

A new table, `waitlist_signups`, with a SQL file beside the existing
`db/contact-enquiries.sql`. It holds the fields above, plus:

- the time of sign-up;
- the time consent to updates was given, if any;
- a unique key on the lower-cased email address.

The table holds no health data.

## Validation

| Field                | Rules                                                                                               |
| -------------------- | --------------------------------------------------------------------------------------------------- |
| Full name            | Required, 2–120 characters, letters, spaces, hyphens and apostrophes                                |
| Email address        | Required, a valid address, at most 254 characters                                                   |
| Organisation name    | Required, 2–160 characters                                                                          |
| Organisation type    | Required, one of the listed values                                                                  |
| Phone number         | Optional; digits, spaces and `+`; 7–20 characters; Nigerian numbers accepted with or without `+234` |
| Products of interest | Optional, any of the seven                                                                          |
| Product updates      | Optional, unticked by default                                                                       |

Validation runs on the server and mirrors in the browser; the server is the
authority.

## Accessibility

- One `h1` (the hero heading), section headings in order, and landmarks for
  the header, main content and footer.
- Every control is reachable and usable by keyboard, with visible focus. The
  Solutions menu and the mobile menu use the existing shared primitives.
- Form fields have persistent labels, `autocomplete` values, required
  markers, and errors linked by `aria-describedby`. Success and failure are
  announced politely.
- Logo images have alternative text naming the organisation. The large footer
  wordmark is decorative and hidden from assistive technology.
- Touch targets are at least 44 px. Contrast meets WCAG 2.2 AA. Nothing
  overflows sideways at 320 px.
- Reduced motion is respected: no transitions, and no stacking.

## Privacy, security and offline

- **Personal data:** the waitlist stores names, email addresses, phone numbers
  and organisation details. The purpose is to contact the person about
  Okrena Health's availability. Product updates are sent only to those who
  ticked the box.
- **Data protection:** this is a new collection of personal data under the
  Nigeria Data Protection Act 2023. Before launch, the privacy notice must
  cover the waitlist, and the data protection owner decides whether an
  impact assessment is needed (see Concerns). Entries are kept until a year
  after launch, or until the person asks to be removed (by replying to the
  acknowledgement or writing to the contact address).
- **Abuse:** the same per-address throttle as the contact form, a hidden
  honeypot field, and server-side validation. Duplicate emails are
  idempotent.
- **No leaks:** no personal data in logs, analytics events or URLs; errors
  never echo stored data.
- **Secrets:** the database and Resend keys stay server-only (already set in
  Vercel).
- **Offline:** not applicable (a public marketing site).

## Out of scope

- Product pages, pricing, the help centre, compliance and legal pages (the
  footer links them only once they exist).
- Sending newsletters or managing a mailing list.
- Rewriting the About, Careers and Contact pages beyond the shared header and
  footer.
- A content management system, translations, or a dark theme.
- Changes to the hub app's sign-up or the platform APIs.

## Concerns

- **Logo wall consent.** The ten organisations need to have agreed to appear;
  until confirmed the section is not shown. — decided by the company owner.
- **Exact design values.** Colours and sizes above are measured from screen.
  Authorise the Figma connector (`/mcp`, then sign in to Figma) to confirm
  them against the file. — decided by the product owner.
- **Logo files.** The Figma logo is needed as SVG: the full lockup, the mark
  alone, and light and dark versions. — supplied by the product owner or
  designer.
- **Product names and claims.**
  - The Figma file names the payments product "OkrenaWallet" in one place and
    "HealthPay" in two others. Which is right? Decided 2026-12-09:
    **OkrenaWallet**. Where Figma says HealthPay (footer, waitlist), the site
    uses OkrenaWallet.
  - Every product, feature and the "Seven solutions" claim must match what
    really exists or is approved to announce.

  — decided by the product owner.

- **"Explore …" destinations.** With no product pages yet, links go to the
  product's card on the page. Alternatively they could be hidden until pages
  exist. — decided by the product owner.
- **Newsletter field.** Store it as a waitlist entry with updates ticked, or
  leave it out until a newsletter exists. — decided by the product owner.
- **Data protection.** Whether the waitlist needs an impact assessment, and
  the privacy notice wording. — decided by the data protection owner.
- **Waitlist follow-up.** Who sees new sign-ups: the database only (today's
  default), or also a notification email to a team address. — decided by the
  product owner.
- **Sign-up link.** Decided by the product owner on 8 December 2026: no
  "Sign in" link in the header, as in Figma. The header carries only Join
  Waitlist; any link to the hub's sign-up belongs in a later section.
- **Body text weight change** from 300 to 400 affects every page, not only the
  landing page. — decided by the product owner.
