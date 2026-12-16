import type { RadiantArcsStop } from "@okrenahealth/ui/illustrations/radiant-arcs-gradient";

/**
 * The hero's radiant arcs, measured from Figma's hero background ("Layered
 * Teal Radiant Arcs"): a teal glow centred just below the hero, crossed by
 * three crisp rings, each a step darker outwards, on deep green. Distances
 * are percentages of the hero's width, from the glow's centre.
 */
export const HERO_ARCS_STOPS: readonly RadiantArcsStop[] = [
  { colour: "#01bc9e", distance: 0 },
  { colour: "#01ba9c", distance: 5.5 },
  { colour: "#02ac8f", distance: 20.4 },
  { colour: "#01997e", distance: 30.3 },
  // The inner ring's edge.
  { colour: "#018c76", distance: 39.1 },
  { colour: "#02806d", distance: 39.1 },
  // The middle ring's edge.
  { colour: "#027968", distance: 50.3 },
  { colour: "#016a5d", distance: 50.3 },
  // The outer ring's edge.
  { colour: "#026055", distance: 60 },
  { colour: "#005a50", distance: 60 },
  { colour: "#025b51", distance: 80 },
];

/** How far below the hero's bottom edge the glow's centre sits. */
export const HERO_ARCS_CENTRE_BELOW_BOTTOM = 9.5;

/** Lower arc placement shared by the contact and legal page headers. */
export const CONTACT_AND_LEGAL_HERO_ARCS_CENTRE_BELOW_BOTTOM = 30;
