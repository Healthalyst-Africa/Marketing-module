# Revamp the landing page to the Okrena Health design

Status: Accepted · Issue: #59 · Author: Kingsley Solomon · Date: 2026-12-08

## Problem

The landing page at okrenahealth.com was renamed to Okrena Health, but its
design is still the HealthAlyst-era page. The company now has a new landing
page designed in Figma ("Okrenahealth – Landing page") with a new logo,
structure and content, and the current page does not match it. The current
design system also lacks the finish the owner wants: the reference for how
polished the site should feel is bamboohr.com.

## Outcome

- The landing page matches the Figma design, section by section:
  1. Header: the new logo, Solutions, About, Contact us, the phone number and
     **Join Waitlist**.
  2. Hero: a centred statement on a deep green field with soft arcs, Join
     Waitlist and Explore products, and product screens rising from below.
  3. A wall of organisations' logos (only with their agreement).
  4. "Better tools for every part of healthcare": one card per product, with a
     illustration, key features and an Explore link.
  5. "Built around the realities of African healthcare": six features.
  6. "Healthcare looks different for everyone": one card per kind of
     organisation.
  7. "Seven solutions, one system": the products around the logo.
  8. Join the waitlist: the promise on one side, the form on the other.
  9. A closing band, then the footer with the full logo, newsletter sign-up,
     links and a large wordmark.
- It feels as slick as bamboohr.com: confident type, warm neutrals, soft depth
  on cards and panels, product screens shown large, one consistent button
  style, calm spacing and small, responsive hover details.
- The design system is rebuilt **first**: colours, type scale, spacing,
  corners, shadows and motion, plus the shared parts every section uses.
  Every section is then built on it.
- **Headings stay in Young Serif**; other text stays in Inter.
- **The Figma logo** (a ring "O" with a gold plus and the word
  "Okrena Health") replaces the text wordmark everywhere on the site.
- **Join Waitlist** is the main action. The waitlist form works: entries are
  stored, the person gets an acknowledgement, and the team can see who
  signed up.

## Affected users and systems

- Users: website visitors: owners and administrators of hospitals, clinics,
  laboratories, pharmacies, dental practices, imaging centres and medical
  suppliers; clinicians; partners and investors. Okrena Health staff who
  follow up waitlist sign-ups.
- Applications: the marketing website only.
- Backend: the website's own server routes, database and email (as the
  contact and careers forms use today). No change to the platform APIs, which
  another team owns.

## Constraints

- **Personal data:** the waitlist collects names, email addresses, phone
  numbers and organisation details. It is subject to the Nigeria Data
  Protection Act 2023: a clear purpose and consent, storage limited to what
  is needed, and the 72-hour breach duty. No health data is collected.
- **No invented proof:** organisations' logos appear only with their
  agreement; no testimonials, figures or claims that are not true.
- **Rules that change:** the current `DESIGN.md` forbids several things the
  Figma design uses (logo walls, grids of icon cards, a centred hero, effects
  that move on scroll, divider lines). The specification replaces those rules
  rather than breaking them quietly.
- **Accessibility:** WCAG 2.2 AA throughout, including the waitlist form and
  any motion (reduced-motion respected).
- **Delivery:** section by section, each a reviewable pull request into
  `dev`; the live site keeps working between releases.
- **Sign-up:** the hub's sign-up (account.okrenahealth.com) stays reachable,
  but it is no longer the main action on the website.

## Open questions

- **Logo wall:** are the ten organisations in the Figma design customers or
  partners who agreed to appear? Until confirmed, the section is left out.
  (Company owner)
- **Exact design values:** colours, sizes and spacing are measured from the
  prototype on screen until the Figma connector is authorised to read the
  file. (Product owner)
- **Logo files:** the Figma logo is needed as SVG (full lockup and the mark
  alone), and as a favicon. (Product owner or designer)
- **Waitlist follow-up:** who receives new sign-ups, and should they also go
  to a mailbox or a shared sheet? (Product owner)
- **Product pages:** the "Explore …" links on product cards need
  destinations; until product pages exist, where do they go? (Product owner)
- Related: #10 (marketing copy for healthcare professionals and everyday
  readers).
