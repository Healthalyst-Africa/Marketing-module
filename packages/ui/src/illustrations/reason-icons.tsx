import type { ReactNode, SVGProps } from "react";
import { cn } from "@okrenahealth/ui/lib/utilities";

/*
 * The "why choose us" icons from Figma (Why choose us, 261:1853), drawn in
 * the same style as the audience icons: a rounded square in a light tint
 * with a line icon on it, here in forest on warm sand. Paths are Figma's,
 * each moved into the square by a translate. Two small changes: the inside
 * strokes Figma draws with masks are plain strokes, and the cross on the
 * branches icon is drawn in sand so it shows on the dark building.
 * Decorative and hidden from assistive technology.
 */

const FOREST = "#132F1E";
const SAND = "#FDF1DF";

type ReasonIconProperties = Omit<SVGProps<SVGSVGElement>, "children">;

function ReasonIconFrame({
  className,
  offsetHorizontal,
  offsetVertical,
  children,
  ...properties
}: ReasonIconProperties & {
  /** Where the icon sat in the Figma frame, to move it into the square. */
  offsetHorizontal: number;
  offsetVertical: number;
  children: ReactNode;
}) {
  return (
    <svg
      viewBox="0 0 68 68"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      className={cn("overflow-visible", className)}
      {...properties}
    >
      <rect width="68" height="68" rx="9" fill={SAND} />
      <g
        transform={`translate(${-offsetHorizontal} ${-offsetVertical})`}
        stroke={FOREST}
      >
        {children}
      </g>
    </svg>
  );
}

/** Several solutions in one ecosystem: a hub with two branches. */
export function EcosystemReasonIcon(properties: ReasonIconProperties) {
  return (
    <ReasonIconFrame
      offsetHorizontal={100}
      offsetVertical={276}
      {...properties}
    >
      <path
        d="M137.5 290H130.5C128.567 290 127 291.567 127 293.5V300.5C127 302.433 128.567 304 130.5 304H137.5C139.433 304 141 302.433 141 300.5V293.5C141 291.567 139.433 290 137.5 290Z"
        fill={FOREST}
        stroke="none"
      />
      <path
        d="M134 304V312M122 317V312H146V317"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M125.5 315H118.5C116.567 315 115 316.567 115 318.5V325.5C115 327.433 116.567 329 118.5 329H125.5C127.433 329 129 327.433 129 325.5V318.5C129 316.567 127.433 315 125.5 315Z"
        fill={SAND}
        strokeWidth="2"
      />
      <path
        d="M149.5 315H142.5C140.567 315 139 316.567 139 318.5V325.5C139 327.433 140.567 329 142.5 329H149.5C151.433 329 153 327.433 153 325.5V318.5C153 316.567 151.433 315 149.5 315Z"
        fill={SAND}
        strokeWidth="2"
      />
    </ReasonIconFrame>
  );
}

/** Connected workflows: two steps joined in a loop, the second ticked. */
export function WorkflowsReasonIcon(properties: ReasonIconProperties) {
  return (
    <ReasonIconFrame
      offsetHorizontal={524}
      offsetVertical={276}
      {...properties}
    >
      <path
        d="M548 298H564C566.122 298 568.157 298.843 569.657 300.343C571.157 301.843 572 303.878 572 306V314M568 322H552C549.878 322 547.843 321.157 546.343 319.657C544.843 318.157 544 316.122 544 314V306"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M567 310L572 315L577 310M539 310L544 305L549 310"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M548 291H543C540.791 291 539 292.791 539 295V300C539 302.209 540.791 304 543 304H548C550.209 304 552 302.209 552 300V295C552 292.791 550.209 291 548 291Z"
        fill={SAND}
        strokeWidth="2"
      />
      <path
        d="M573 316H568C565.791 316 564 317.791 564 320V325C564 327.209 565.791 329 568 329H573C575.209 329 577 327.209 577 325V320C577 317.791 575.209 316 573 316Z"
        fill={FOREST}
        stroke="none"
      />
      <path
        d="M568 322L570 324L574 320"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke={SAND}
      />
    </ReasonIconFrame>
  );
}

/** One branch or many: a main building with a cross between two others. */
export function BranchesReasonIcon(properties: ReasonIconProperties) {
  return (
    <ReasonIconFrame
      offsetHorizontal={948}
      offsetVertical={276}
      {...properties}
    >
      <path
        d="M972 305H965C963.343 305 962 306.343 962 308V325C962 326.657 963.343 328 965 328H972C973.657 328 975 326.657 975 325V308C975 306.343 973.657 305 972 305Z"
        fill={SAND}
        strokeWidth="1.5"
      />
      <path
        d="M999 309H992C990.343 309 989 310.343 989 312V325C989 326.657 990.343 328 992 328H999C1000.66 328 1002 326.657 1002 325V312C1002 310.343 1000.66 309 999 309Z"
        fill={SAND}
        strokeWidth="1.5"
      />
      <path
        d="M988 291H976C973.791 291 972 292.791 972 295V324C972 326.209 973.791 328 976 328H988C990.209 328 992 326.209 992 324V295C992 292.791 990.209 291 988 291Z"
        fill={FOREST}
        stroke="none"
      />
      <path
        d="M982 297V307M977 302H987"
        strokeWidth="3"
        strokeLinecap="round"
        stroke={SAND}
      />
      <path
        d="M978 313H980M984 313H986M978 318H980M984 318H986"
        strokeWidth="2.5"
        strokeLinecap="round"
        stroke={SAND}
      />
      <path d="M979 328V323H985V328" fill={SAND} stroke="none" />
      <path
        d="M966 312H969M966 318H969M995 315H998M995 321H998"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path d="M962 328H1002" strokeWidth="2.5" strokeLinecap="round" />
    </ReasonIconFrame>
  );
}

/** The right access: a shield with a tick. */
export function AccessReasonIcon(properties: ReasonIconProperties) {
  return (
    <ReasonIconFrame
      offsetHorizontal={100}
      offsetVertical={549}
      {...properties}
    >
      <path
        d="M134 563C139 567 145 569 151 570V582C151 592 145 599 134 604C123 599 117 592 117 582V570C123 569 129 567 134 563Z"
        fill={SAND}
        stroke="none"
      />
      <path
        d="M134 563C139 567 145 569 151 570V582C151 592 145 599 134 604V563Z"
        fill={FOREST}
        fillOpacity="0.17"
        stroke="none"
      />
      <path
        d="M134 563C139 567 145 569 151 570V582C151 592 145 599 134 604C123 599 117 592 117 582V570C123 569 129 567 134 563Z"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <circle cx="134" cy="583" r="10" fill={FOREST} stroke="none" />
      <path
        d="M129.5 583L132.5 586L138.5 580"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke={SAND}
      />
    </ReasonIconFrame>
  );
}

/** Care without the internet: a broken signal, struck through. */
export function OfflineReasonIcon(properties: ReasonIconProperties) {
  return (
    <ReasonIconFrame
      offsetHorizontal={524}
      offsetVertical={549}
      {...properties}
    >
      <path
        d="M538 575C543.676 570.456 550.729 567.98 558 567.98C565.271 567.98 572.324 570.456 578 575M545 583C548.704 580.081 553.283 578.493 558 578.493C562.717 578.493 567.296 580.081 571 583M552 591C553.731 589.702 555.836 589 558 589C560.164 589 562.269 589.702 564 591"
        strokeWidth="5.5"
        strokeLinecap="round"
        stroke={SAND}
      />
      <path
        d="M556 567C564.081 566.792 571.94 569.65 578 575M565 579C567.216 579.977 569.246 581.331 571 583M538 575C540.155 573.377 542.507 572.033 545 571M545 583L550 580M552 591C553.452 589.888 555.182 589.197 557 589"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="558" cy="599" r="3" fill={FOREST} stroke="none" />
      <path d="M540 564L577 601" strokeWidth="3.5" strokeLinecap="round" />
    </ReasonIconFrame>
  );
}

/** Built with Africa in mind: the continent. */
export function AfricaReasonIcon(properties: ReasonIconProperties) {
  return (
    <ReasonIconFrame
      offsetHorizontal={948}
      offsetVertical={549}
      {...properties}
    >
      <path
        d="M968 565L974 563L981 564L985 567H991L992 572L996 577L1001 579L995 584L992 590L987 595L985 601L981 603L978 597L975 593V587L971 583H965L962 578L963 571L968 565Z"
        fill={FOREST}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M998 591L1001 589L1000 596L996 601L995 598L998 591Z"
        fill={FOREST}
        strokeLinejoin="round"
      />
    </ReasonIconFrame>
  );
}
