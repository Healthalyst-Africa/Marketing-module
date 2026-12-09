"use client";

import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/*
 * The one place GSAP is set up for the site's animations. Import `gsap`,
 * `ScrollTrigger` and `useGSAP` from here, never from the packages
 * directly, so the plugins are always registered. ScrollTrigger only starts
 * animations as things scroll into view; the page keeps the browser's own
 * scrolling (no smooth scrolling).
 */
gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Media query for visitors who ask for less motion. */
export const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

/** Media query for visitors who accept motion. */
export const FULL_MOTION_QUERY = "(prefers-reduced-motion: no-preference)";

export { gsap, ScrollTrigger, useGSAP };
