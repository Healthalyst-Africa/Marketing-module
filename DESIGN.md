# Okrena Health website design system

This file records the design decisions every page follows. It complements
`AGENTS.md` (engineering rules) and the change record
`docs/changes/59-landing-page-revamp/` (intent, specification and plan).
Every value lives in code, never scattered across components: colours in
`apps/okrenahealth-website/src/config/design-palettes.ts`, the type scale,
corners, shadows and spacing in `apps/okrenahealth-website/tailwind.config.ts`.
`/control-panel` shows all of it, and is where a change is reviewed first.

Status: accepted with the landing page revamp specification (issue #59),
8 December 2026. Colours and sizes are measured from the Figma prototype on
screen and are to be confirmed against the Figma file; a correction is a
change to the two files above.

## Direction

Okrena Health sells software to hospitals, laboratories, pharmacies, dental
practices, imaging centres and medical suppliers. Visitors are owners,
administrators, clinicians, partners and investors, arriving with a question
and limited time.

- **Figma decides what, BambooHR decides how finished.** The company's Figma
  landing page sets the content, order and layout of each section.
  bamboohr.com sets the finish: confident type, warm neutrals, soft depth on
  cards and panels, product screens shown large, one consistent button style,
  calm spacing and small, responsive hover details. Where they disagree,
  Figma wins on content and BambooHR on finish.
- **The icon and illustration style stays.** The owner's decision
  (8 December 2026) overrides the Figma file: see Icons and illustrations.
- **Roboto for everything, as in Figma**, bold headings set large.
- **One main action: Join Waitlist.** The hub's sign-up
  (account.okrenahealth.com) stays reachable but is not the main action.
- **Proof over decoration.** Nothing invented: no customer logos without
  agreement, no testimonials, figures or claims that are not true. Where
  proof is missing, the space is left out rather than filled.
- **Purposeful motion.** Motion answers what the visitor did, or brings a
  section in once as it scrolls into view; it never loops for attention
  except the hero's slow breathing arcs.

## Colour

Each colour has one job. Components use the token names (`bg-primary`,
`text-copy`, `bg-hero-field`), never raw values.

| Role         | Token                          | Value                 | Use                                                            |
| ------------ | ------------------------------ | --------------------- | -------------------------------------------------------------- |
| Forest       | `primary`, `forest`            | `#13301E`             | Primary buttons, dark panels, the logo ring                    |
| Hero green   | `hero-start` → `hero-end`      | `#025950` → `#019279` | The hero field (`bg-hero-field`, top to bottom)                |
| Hero arc     | `hero-arc`                     | `#017060`             | Concentric arcs over the hero                                  |
| Gold         | `accent`, `gold`               | `#C8A062`             | The accent button on green, the logo's plus, lines in diagrams |
| Pale gold    | `accent-on-primary`            | `#E4D0B1`             | Small text and icons on green                                  |
| Mint         | `mint` → `mint-deep`           | `#B9F7E8` → `#24CEA9` | The closing band (`bg-mint-band`)                              |
| Cream        | `cream`, `accent-subtle`       | `#FFFCF5`             | Warm bands such as "African realities"                         |
| Page         | `background`, `page`           | `#FBFBFB`             | The page surface                                               |
| Card         | `card`                         | `#FFFFFF`             | Cards, fields, menus                                           |
| Panel        | `secondary`, `muted`, `panel`  | `#F4F6F5`             | Product card text panels, the footer, quiet fills              |
| Mist         | `mist`                         | `#D7E1DA`             | Circles in the hub diagram                                     |
| Ink          | `foreground`, `ink`            | `#1E2420`             | Headings on light surfaces                                     |
| Copy         | `copy`                         | `#38312F`             | Body text: warm, after BambooHR                                |
| Soft ink     | `muted-foreground`, `ink-soft` | `#5F6B64`             | Descriptions, helper text, captions                            |
| Edge         | `border`, `edge`               | `#E3E8E5`             | 1 px edges of cards and panels                                 |
| Control edge | `input`                        | `#748B80`             | Field borders (3.6:1 on white)                                 |
| Success      | `success`                      | `#22A75A`             | Feature check marks (icons only)                               |
| Error        | `destructive`                  | `#B42318`             | Field errors                                                   |

Contrast (WCAG 2.2 AA): copy on the page 12.3:1, soft ink on the page 5.4:1,
white on forest 14.3:1, forest on gold 5.9:1, white on the top of the hero
gradient 8.2:1. White on the bottom of the hero gradient is 3.9:1, so text
there is 24 px or larger. Gold is 2.4:1 on white: fills, lines and marks
only, never text on a light surface.

Audience cards are white, each label in its Figma icon's colour; green,
amber and orange labels are a shade deeper than the icon so every label
meets 4.5:1 on white.

## Typography

Roboto for every text, as in the Figma design (the owner's decision,
11 December 2026, replacing Young Serif and Inter). Headings are bold (700),
labels and figures medium (500), body text regular (400). Each step shrinks
smoothly from its desktop size (Figma's, at 1440 px) to its phone size, so one
class serves every width.

| Step       | Class             | Desktop / phone | Line height | Weight | Use                               |
| ---------- | ----------------- | --------------- | ----------- | ------ | --------------------------------- |
| Display    | `text-display`    | 72 / 36 px      | 1.2         | 700    | The hero and page headings        |
| Section    | `text-section`    | 48 / 30 px      | 1.2         | 700    | Section headings                  |
| Card title | `text-card-title` | 24 / 20 px      | 1.4         | 700    | Product card and panel titles     |
| Item title | `text-item-title` | 20 / 18 px      | 1.4         | 700    | Feature and audience titles       |
| Lede       | `text-lede`       | 20 / 18 px      | 1.5         | 400    | The paragraph under a heading     |
| Body       | `text-body`       | 18 / 16 px      | 1.5         | 400    | Paragraphs and descriptions       |
| Label      | `text-label`      | 16 / 15 px      | 1.5         | 500    | Buttons, navigation, field labels |
| Small      | `text-small`      | 14 / 13 px      | 1.5         | 400    | Helper text, legal, the footer    |

Phone numbers are Roboto Medium at the label step in the brand colour, with
even-width (tabular) figures. Numbers are written as dialled in Nigeria,
grouped with hyphens: 0813-618-7042. The headline figures under the hero
(such as 120+) are Roboto Medium at the display step with tabular figures, so
their digits hold still while they count up. They are real counts, not
typed-in claims: organisations of each type on the waitlist or in contact
enquiries, each counted once by email, rounded down to the nearest ten with a
"+". A figure under 10 is left out. Until any live figure can be shown, or
when the database cannot be read, Figma's placeholder figures (120+, 85+, 60+,
45+) stand in, at the owner's request; they are unconfirmed claims. The pages
showing them are rebuilt at most hourly.

Headings use normal tracking, sentence case and at most 20 words. Colour
names never repeat a type step's name, because both use the `text-` prefix
(the body colour is `copy` for that reason).

## Space and layout

- Content width 1200 px (`max-w-content`); page margins 20 px on phones,
  32 px on tablets, 40 px from laptops (`container`).
- Spacing scale (px): 4, 8, 12, 16, 24, 32, 48, 64, 96, 128.
- Section padding 128 px on desktops to 72 px on phones (`py-section`);
  heading to content 48 px to 32 px (`mb-section-heading`).
- The hero and some section openers are centred; running text is left
  aligned and at most about 68 characters a line.

## Corners

| Element                                     | Radius | Class                |
| ------------------------------------------- | ------ | -------------------- |
| Buttons, the phone pill, icon badges        | Full   | `rounded-full`       |
| Fields                                      | 12 px  | `rounded-field`      |
| Cards (product screens, features, audience) | 20 px  | `rounded-card`       |
| Product cards, the form card                | 24 px  | `rounded-card-large` |
| Panels (dark panel, closing band)           | 32 px  | `rounded-panel`      |

## Depth

Shadows are soft and green-tinted, never grey.

| Level    | Class             | Use                                                |
| -------- | ----------------- | -------------------------------------------------- |
| Flat     | none, 1 px edge   | Fields, the footer, product panels                 |
| Raised   | `shadow-raised`   | Cards at rest                                      |
| Stacked  | `shadow-stacked`  | Product cards held in the stack, except the last   |
| Floating | `shadow-floating` | Hero product screens, the form card, menus         |
| Header   | `shadow-header`   | The sticky header once the page has scrolled       |
| Hover    | raised → floating | Linked cards lift 4 px on hover and keyboard focus |

## Motion

- Owner's decision (9 December 2026): animations use GSAP, set up once in
  `@okrenahealth/ui/lib/motion` (with ScrollTrigger and `useGSAP`). No smooth
  scrolling: the page keeps the browser's own scrolling.
- Interface transitions (colour, background, small lifts) stay in CSS:
  colour and background 150 ms, lifts and small movements 200 ms, nothing
  over 300 ms.
- GSAP animations: entrances 0.6 to 0.8 s with `back.out` or `power3.out`,
  staggered about 0.06 s, playing once as a section comes into view; hover
  responses 0.35 to 0.5 s and reversed on leaving; only transform and
  opacity move. In use: the hero's breathing arcs (`sine.inOut`, 7 s each
  way), the headline figures counting up and the audience icons springing in
  and lifting on hover.
- Linked cards lift 4 px with a deeper shadow on hover and focus.
- Product cards stack as the page scrolls (each sticks below the header while
  the next slides over it), with CSS sticky positioning only.
- The sticky header gains its shadow once the page scrolls.
- No auto-advancing carousels or autoplaying video.
- Under `prefers-reduced-motion: reduce` every transition and animation is
  removed (`globals.css` for CSS, `gsap.matchMedia` for GSAP), content shows
  in its final state, and the product cards lay out as a plain list.

## Icons and illustrations (kept)

The owner's decision (8 December 2026): the site's icon and illustration
style stays, wherever the Figma file differs.

- **Icons** come from Lucide only, through `@okrenahealth/icons`. Product,
  feature and contact icons use `MarketingIconBadge`: a thin 1 px ring with
  no fill, brand colour at 60% (gold when highlighted), around a glyph at
  1.75 stroke; 32 px in menus, 40 px in lists and cards, 64 px for a
  product's own icon. Figma's tinted icon squares are not used. Functional
  icons (arrows on links, chevrons, ticks, the menu icon) sit inline. Icons
  are hidden from assistive technology when the text already says the same.
- **Illustrations** are the GitLab-style line artwork in
  `packages/ui/src/illustrations`: a soft disc behind the object, whole-shape
  fills in theme colours, and 2 px outlines drawn over them that stop a few
  units short of closing. They take their colours from theme tokens
  (`illustration-colours.ts`), so they follow the palette without being
  redrawn. The audience cards are the exception (owner's decision, 9 December
  2026): they use Figma's own icon squares, exported as SVG and kept exactly
  (`illustrations/audience-icons.tsx`). New artwork is drawn in the same style. Product cards are the
  one place for photographs, as in Figma.

## Logo

The logo is the designer's file, used as it is and never redrawn in code:
`public/brand/okrena-health-logo.svg` (the mark followed by "krenahealth":
the mark is the "O", and the word sits on the ring's baseline) and
`public/brand/okrena-health-mark.svg` (the mark alone). The ring and letters
are forest green `#132F1E`; the sweep and plus are gold `#C9A162`.
`OkrenaHealthLogo` (`apps/okrenahealth-website/src/components/ui/okrena-health-brand.tsx`)
shows them through the shared `BrandLockup` (`markPlacement="artwork"`):
`lockup` for the header (36 px tall) and the footer and holding page
(`size="large"`, 44 to 56 px), `mark` alone for the centre of the hub
diagrams. It is announced once as "Okrena Health". The files are for light
surfaces only; a white version for dark surfaces is still to come.

## Components

- **Buttons.** Pills, 48 px tall as in Figma (`size="default"` and `large`;
  `extraLarge` 56 px), Roboto Medium at the label step, sentence case. Primary: forest
  fill (`variant="default"`). On a brand-coloured field the main action is
  gold with forest text (`variant="accent"`), the second a translucent white
  outline (`variant="inverseOutline"`), or text alone where Figma shows it
  so, as in the hero (`variant="inverseText"`), which shows a white outline on hover. A second action on light is
  `variant="outline"`; a text action is `variant="link"`. Hover changes the
  fill in 150 ms; focus shows a 2 px ring offset from the edge. Actions use
  `ActionButton`, links that look like buttons `ActionLink`.
- **Fields.** Visible label above the control, required fields marked, help
  between label and control, the error below it with `aria-invalid` and
  `aria-describedby`. 12 px corners, the control edge border, a 2 px focus
  ring. Placeholders only show example formats.
- **Form states.** Checked before sending; each message below its field and
  focus to the first one. Sending: the button is disabled with a spinner and
  its sending label. Failure keeps what was typed and says what to do. Sent:
  the form is replaced by a confirmation that takes focus.
- **Choices.** Checkboxes are 20 px with 6 px corners and the control edge;
  each row, box and label, is at least 44 px tall and the label ticks the
  box. A group sits in a fieldset with the field label as its legend; a
  required group fails when nothing is ticked. A consent box stands alone
  with its label beside it.
- **Section heading.** Roboto Bold at the section step in ink, with an
  optional lede in the muted colour. Centred over the section, or split with
  the lede on the right from laptops up. Inverse tone on the dark panel.
- **Cards.** 20 px corners (24 px for large ones). Raised: white with the
  raised shadow. Flat: white with a 1 px edge. Panel: the panel fill with a
  1 px edge. A linked card lifts 4 px onto the floating shadow on hover and
  focus, and shows the focus ring.
- **Dark panel.** Forest fill, 32 px corners, generous padding; decoration
  sits behind the content.
- **Feature grid.** Ringed icon, item title, one sentence; three columns on
  laptops, two on tablets, one on phones.
- **Audience grid.** As in Figma: white cards on the page's off-white
  (`tone="page"`), Figma's 76 px icon square, label below in the icon's
  colour. Five columns on laptops, two on phones. The icons spring in one
  after another as the grid comes into view; on hover or focus the card
  rises, its icon lifts and the line icon tilts.
- **Product stack.** As in Figma. Each card: Figma's photograph of the
  product in use filling the left half (cropped to fit; 4:3 above the text on
  phones), then the panel fill with the name in Roboto Bold at the card-title
  step, the product's
  card summary and four key features (Figma's wording, under "Key Features:"
  with green ticks), and an outline "Explore" pill with an arrow that opens
  the enquiry form with the product chosen. On the homepage, six cards in
  Figma's order under "Better tools for every part of healthcare."; the
  payments product joins once it is approved. From laptops up the cards pin
  under the header, each 16 px lower than the last, so they stack while
  scrolling; on phones and with reduced motion they are a plain list.
- **Logo wall.** Named logos in a grid under a quiet label; absent from the
  page while the list is empty. On the homepage it follows the hero: a
  centred `h2` in the label step and muted colour, "Healthcare
  organisations working with Okrena Health" (a draft), then the logos, two
  across on phones, three on tablets, five from laptops. The list is
  `APPROVED_ORGANIZATIONS` and holds an organisation only once it has
  agreed to appear, so for now the section does not render.
- **Hero.** Figma's content with bamboohr.com's finish. The background is a
  CSS gradient, `RadiantArcsGradient`, with colours measured from Figma's
  "Layered Teal Radiant Arcs" (`features/homepage/config/hero-arcs.ts`): deep
  green at the top, three crisp concentric rings and a teal glow behind the
  screens. The rings slowly breathe outwards and back over 14 seconds, and
  stay still under reduced motion. The field ends in a sweep, low on the left and rising to the right,
  not a straight line. The Roboto Bold heading "A better way to deliver
  healthcare.", the lede, the gold Join Waitlist pill (to `/#waitlist`) and
  Explore Products as white text (to `/#products`), both 48 px tall and full
  width on phones. Below them HealthSchedule's screens float as separate cards
  (`MarketingFloatingScreens`): rounded, with a light, soft shadow, in
  three columns (24 %, 50 % and 24 % wide) with the same 12 px gap between
  every card, across and down; the side columns are centred in height, so
  the group steps. Four are close-up screenshots with sample data, cropped
  to a detail and served unresized so their text stays legible: in the
  middle the overview with its sidebar and two full rows of the three
  columns of "Your work today", on the left bills waiting to be paid above
  the vital-signs queue, on the right bookable calendars below
  registration. Under the overview the vital-signs form, at the product's
  own width with its three columns and every field, and on the right the
  registration form are drawn in code and fill themselves in
  (`MarketingFormReplay`): each field takes focus and its value is typed;
  vital signs end with the Routine triage band, registration with Register
  and check in and a notice. Each plays three times while on screen, then
  stays filled; under reduced motion it shows filled. The screenshots are
  quietly used too (`MarketingScreenTour`), each starting a little later:
  on the overview a pointer moves to two of the day's tasks, the Vital
  signs menu item and Find a patient, pressing each gently; in the bills,
  queue and calendars a soft row highlight steps down the list. Slow and
  low in contrast, three rounds, then still; none under reduced motion.
  40 % of the group
  rests on the white page. The group is at most 1200 px wide and never
  under 672 px; on phones it is cropped and the overview is centred.
- **Header.** As in Figma, but spanning the full screen width like
  bamboohr.com (20 px side margins on phones, 32 px on tablets, 48 px from
  1280 px): white, sticky, 64 px tall on phones and 72 px from
  tablets (`--site-header-height`). The logo, then Solutions, About and
  Contact us beside it; on the right the phone number after the Nigerian flag and a phone icon (a
  `tel:` link, shown as dialled in Nigeria) and the forest Join Waitlist pill,
  which goes to `/#waitlist`. A 1 px edge at rest; the header shadow once the
  page scrolls. On phones the bar keeps the logo, a 44 px phone icon and the
  menu button; the menu sheet holds Solutions, the links, the phone number and
  Join Waitlist, keeps focus inside while open and returns it to the button.
  Jumps to a section stop clear of the header (`scroll-padding-top`).
- **Still to land** with their sections: hub diagram (9), closing band and
  footer (11).

## Rules this replaces

The design recorded here before the revamp forbade several things the Figma
design uses. These are replaced deliberately, not broken quietly:

| Old rule                                 | New rule                                                                      |
| ---------------------------------------- | ----------------------------------------------------------------------------- |
| No logo walls                            | A logo wall is allowed, only with each organisation's agreement               |
| No grids of icon cards                   | Feature and audience grids with ringed icons are part of the system           |
| Content is left aligned; no centred hero | The hero and some section openers are centred                                 |
| No scroll-triggered effects              | Product cards stack on scroll, with a reduced-motion fallback                 |
| No entrance animations or count-ups      | GSAP entrances and count-ups play once in view, never under reduced motion    |
| No divider lines                         | One divider in the footer above the legal line, and one in the waitlist panel |
| Text weight 300                          | Body text weight 400                                                          |
| Buttons are never gold                   | Gold is the main action on a brand-coloured field                             |
| Brand mark is the text wordmark          | Brand mark is the Figma logo                                                  |
| Palette chosen in the control panel      | One palette; the control panel previews the design system                     |

## Accessibility

- One `h1` per page, headings in order, landmarks for the header, main
  content and footer.
- Everything reachable and usable by keyboard, with visible focus.
- Touch targets at least 44 px; nothing overflows sideways at 320 px.
- Contrast meets WCAG 2.2 AA (see Colour); reduced motion is respected.

## Inner pages (until rebuilt)

The revamp rebuilds the homepage and the shared header and footer. The About,
Careers and Contact pages keep their layouts, recorded here, in the new
colours and type.

#### Inner page with a task (contact page)

```
white site header: logo, Solutions, About, Contact us,
                   phone number, Join Waitlist (filled)

╭────────────────────────────────────────────────────────────────────╮
│ Contact us                 ← display, white on forest green        │
│ One-sentence lede                                                  │
│                             ┌─── white form panel (7 cols) ────┐   │
╰─────────────────────────────│ rises into the green card        │───╯
 Other ways to reach us (5)   │ grouped fieldsets                │
 What happens next            │ send button, helper text         │
                              └──────────────────────────────────┘
```

The green page header is a card below the white site header: it sits inside
12 px of white space on phones and 20 px from tablet up, with 16 px corners
(`shape="card"` on `MarketingPageHeader`), and the form panel rises into its
lower part. It stays
green and the section below it stays white. On
phones and tablets the form comes first and the side column follows it.
On wide screens the form stays first in reading and focus order although it
sits in the right-hand column.

#### Office map (Contact us)

The contact page ends, directly above the footer, with a "Visit our office"
section (`MarketingContentSection`) holding `MarketingLocationMap`: one card
with the subtle gold fill, 12 px corners and the linked-card shadow, split
into an address column (location icon in a soft gold circle, the company name
at 18 px, the address at 15 px light, a green "Get directions" pill, over a
faint field of green medical crosses, the page header's motif, at 20% opacity
on a 28 px grid, strongest in the lower right corner and fading out behind
the text) and Google's map at 320
px tall (440 px from tablets up). On wide screens the address is a third of
the width on the left; on phones it comes first and the map follows. The
address never sits over the map, so Google's own place box and controls stay
visible.

#### Inner page of sections (About us)

The green page header card, then white sections built with
`MarketingContentSection`, separated by space only:

- A section has a 40 px (32 px on phones) semibold ink heading and an optional light
  introduction of up to 68 characters a line.
- `stacked` puts the content below, and may centre the heading and
  introduction over it (`alignment="center"`, used for "Who we build for"); `split` puts the heading in a 5-column
  side column beside 7 columns of content; a `media` photograph takes 5
  columns beside the text, which is centred vertically against it.
- **Hub diagram** (`MarketingHubDiagram`, "Who we build for" on the About
  page, at the user's request, after a MyCover.ai reference; it replaced the
  institution cards and the step showcase there). The stacked wordmark sits in a 32 px
  rounded hub card with a soft shadow on a faint gold glow; three institution
  pills a side (ringed icon, institution at 15 px semibold,
  product at 13 px light, full-round with a green 20% edge) join it by curved
  connectors in green at 20%. Every 2.4 s the hub's gold ring pulses and
  gold signals travel along all six connectors at once (0.9 s); all six pills
  light up together (gold edge, gold icon ring, deeper shadow) 0.7 s later
  and fade back after about a second. Each pill links to that product's enquiry. The loop holds
  under the pointer or focus, stops off screen, has a "Pause animation"
  control and does not run under reduced motion. On phones and tablets the
  hub sits above the pills in one or two columns. The first time the diagram
  scrolls into view (GSAP) it assembles itself before the loop starts: the
  hub grows in, the connectors draw outward, their end dots appear and the
  destinations pop in one after another. The four ways of working
  follow as one centred sentence (`#how-we-work`).
  The homepage's "Eight Solutions, One System" uses the same diagram with
  eight products, four a side (`nodeStyle="disc"`, `tone="brand"`): each
  product is its round illustration disc with its name below, the hub is the
  white logo mark straight on the panel (a white copy of the designer's mark
  until they supply one), connectors are white at 25% and run out to the
  discs at the container's edges, and the signal rings every disc in gold. The panel keeps its glow, contour
  lines and the faint dotted map of Africa (3%). On phones the hub sits above
  a two-column grid of the discs.
- Lists of labelled items use record rows in two or three columns; real
  sequences use the gold stepper; a closing section repeats the main action
  ("Get started") with one outline secondary action ("Talk to our team").
  A section offers at most two actions, and the contact page offers none
  besides its enquiry form.
- Sections the company cannot yet support with real material (partners,
  news) are left out rather than filled. Leadership and testimonials are
  built but publish only approved entries: their labelled samples show in
  development alone, so in production each section is absent until real,
  permissioned material is added. Leadership sits on the About page after
  "Who we build for" on the cream band (`MarketingTeam`): white cards with the
  colour portrait inset, a round brand-green LinkedIn badge on the portrait's
  bottom-right edge, then the name in bold and the role beneath. No
  ornaments: no outline shapes, eyebrow capitals or staggered rows.

## Copy

- Plain British English, matching existing spelling (organisation, centre).
- Plain page headings: "Contact us", "About us".
- Keep one name for an action through a flow: "Send enquiry" → "Sending
  enquiry…" → "Enquiry sent".
- Errors say what happened and how to fix it. They do not apologise.
- Do not invent customers, numbers, certifications, vacancies, outcomes or
  contact details. Drafted copy is marked for approval in
  `docs/website-revamp.md` before release.
