import type { ReactNode, SVGProps } from "react";
import { cn } from "@okrenahealth/ui/lib/utilities";

/*
 * The four icons on a product page's benefits row (HealthSchedule, 539:8921
 * to 539:8946), drawn in the same style as the "why choose us" icons: a
 * rounded square in warm sand with a forest line icon, plus sage accents.
 * Paths are Figma's, moved into the square; the inside strokes Figma draws
 * with masks are plain strokes. Decorative and hidden from assistive
 * technology.
 */

const FOREST = "#132F1E";
const SAND = "#FDF1DF";
const SAGE = "#91AC9A";

type BenefitIconProperties = Omit<SVGProps<SVGSVGElement>, "children">;

function BenefitIconFrame({
  className,
  children,
  ...properties
}: BenefitIconProperties & { children: ReactNode }) {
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
      {/* The 48 px icon sits 10 px in from each edge of the square. */}
      <g transform="translate(10 10)" stroke={FOREST}>
        {children}
      </g>
    </svg>
  );
}

/** Patients with a medical cross: a complete record for every patient. */
export function PatientRecordsBenefitIcon(properties: BenefitIconProperties) {
  return (
    <BenefitIconFrame {...properties}>
      <circle cx="10" cy="15" r="5.2" fill={SAGE} stroke="none" />
      <circle cx="38" cy="15" r="5.2" fill={SAGE} stroke="none" />
      <path
        d="M2 33.5C2 26.8 5.7 22.9 10.5 22.9C13.7 22.9 16.2 24.4 17.8 27L15.1 40H5C3.3 40 2 38.7 2 37V33.5ZM46 33.5C46 26.8 42.3 22.9 37.5 22.9C34.3 22.9 31.8 24.4 30.2 27L32.9 40H43C44.7 40 46 38.7 46 37V33.5Z"
        fill={SAGE}
        strokeWidth="2"
      />
      <circle cx="24" cy="13" r="7" fill={SAND} strokeWidth="2" />
      <path
        d="M24 23C32.5 23 38 29.6 38 38.1V41C38 42.7 36.7 44 35 44H13C11.3 44 10 42.7 10 41V38.1C10 29.6 15.5 23 24 23ZM22 29H26V34H31V38H26V43H22V38H17V34H22V29Z"
        fill={FOREST}
        fillRule="evenodd"
        strokeWidth="2"
      />
    </BenefitIconFrame>
  );
}

/** A calendar: clearer schedules and fewer missed visits. */
export function SchedulingBenefitIcon(properties: BenefitIconProperties) {
  return (
    <BenefitIconFrame {...properties}>
      <path
        d="M37 9H11C7.7 9 5 11.7 5 15V37C5 40.3 7.7 43 11 43H37C40.3 43 43 40.3 43 37V15C43 11.7 40.3 9 37 9Z"
        fill={SAND}
        strokeWidth="2.8"
      />
      <path
        d="M6.4 15C6.4 12.5 8.5 10.4 11 10.4H37C39.5 10.4 41.6 12.5 41.6 15V20H6.4V15Z"
        fill={SAGE}
        strokeWidth="2"
      />
      <path
        d="M5 20H43M15 5V15M33 5V15"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <g stroke="none">
        <rect x="12" y="25" width="5.5" height="5.5" rx="1.5" fill={FOREST} />
        <rect
          x="21.25"
          y="25"
          width="5.5"
          height="5.5"
          rx="1.5"
          fill={FOREST}
        />
        <rect x="30.5" y="25" width="5.5" height="5.5" rx="1.5" fill={SAGE} />
        <rect x="12" y="34" width="5.5" height="5.5" rx="1.5" fill={SAGE} />
        <rect x="21.25" y="34" width="5.5" height="5.5" rx="1.5" fill={SAGE} />
        <rect x="30.5" y="34" width="5.5" height="5.5" rx="1.5" fill={FOREST} />
      </g>
    </BenefitIconFrame>
  );
}

/** A page with lines: transparent queues and structured triage. */
export function QueueBenefitIcon(properties: BenefitIconProperties) {
  return (
    <BenefitIconFrame {...properties}>
      <path
        d="M12 4H28L40 16V40C40 42.2 38.2 44 36 44H12C9.8 44 8 42.2 8 40V8C8 5.8 9.8 4 12 4Z"
        fill={SAND}
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <path
        d="M28 5.5V13C28 14.7 29.3 16 31 16H38.5L28 5.5Z"
        fill={SAGE}
        strokeWidth="2"
      />
      <path
        d="M28 4V13C28 14.7 29.3 16 31 16H40"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <path
        d="M15 23H27M15 29.5H33M15 36H33"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
    </BenefitIconFrame>
  );
}

/** Stacked layers: designed for multi-branch care teams. */
export function BranchesBenefitIcon(properties: BenefitIconProperties) {
  return (
    <BenefitIconFrame {...properties}>
      <path
        d="M7 30.5L24 39L41 30.5M7 23L24 31.5L41 23"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22.6 5.8C23.4 5.4 24.6 5.4 25.4 5.8L41.4 13.8C43.1 14.7 43.1 16.9 41.4 17.8L25.4 25.8C24.6 26.2 23.4 26.2 22.6 25.8L6.6 17.8C4.9 16.9 4.9 14.7 6.6 13.8L22.6 5.8Z"
        fill={FOREST}
        strokeWidth="2"
      />
    </BenefitIconFrame>
  );
}

/*
 * The four icons on the DentaFlow page's benefits row
 * (Figma 565:3684, 565:3698, 565:3715 and 565:3729), in the same sand tile. Figma's greens for
 * these are a lighter sage and a mid sage.
 */
const LIGHT_SAGE = "#B8CBBF";
const MID_SAGE = "#5D7D6A";

/** A clipboard with a ticked circle: clearer treatment plans. */
export function ClinicalPlanBenefitIcon(properties: BenefitIconProperties) {
  return (
    <BenefitIconFrame {...properties}>
      <path
        d="M33.5 9H14.5C12.0147 9 10 11.0147 10 13.5V36.5C10 38.9853 12.0147 41 14.5 41H33.5C35.9853 41 38 38.9853 38 36.5V13.5C38 11.0147 35.9853 9 33.5 9Z"
        fill={LIGHT_SAGE}
        stroke="none"
      />
      <path
        d="M28.5 6H19.5C18.1193 6 17 7.11929 17 8.5V9.5C17 10.8807 18.1193 12 19.5 12H28.5C29.8807 12 31 10.8807 31 9.5V8.5C31 7.11929 29.8807 6 28.5 6Z"
        fill={FOREST}
        stroke="none"
      />
      <path
        d="M31.6 18H16.4C15.6268 18 15 18.6268 15 19.4C15 20.1732 15.6268 20.8 16.4 20.8H31.6C32.3732 20.8 33 20.1732 33 19.4C33 18.6268 32.3732 18 31.6 18Z"
        fill={FOREST}
        stroke="none"
      />
      <path
        d="M27.6 24H16.4C15.6268 24 15 24.6268 15 25.4C15 26.1732 15.6268 26.8 16.4 26.8H27.6C28.3732 26.8 29 26.1732 29 25.4C29 24.6268 28.3732 24 27.6 24Z"
        fill={MID_SAGE}
        stroke="none"
      />
      <path
        d="M24.6 30H16.4C15.6268 30 15 30.6268 15 31.4C15 32.1732 15.6268 32.8 16.4 32.8H24.6C25.3732 32.8 26 32.1732 26 31.4C26 30.6268 25.3732 30 24.6 30Z"
        fill={MID_SAGE}
        stroke="none"
      />
      <path
        d="M33 39C36.3137 39 39 36.3137 39 33C39 29.6863 36.3137 27 33 27C29.6863 27 27 29.6863 27 33C27 36.3137 29.6863 39 33 39Z"
        fill={FOREST}
        stroke="none"
      />
      <path
        d="M30.3984 33.0996L32.0984 34.7996L35.7984 31.0996"
        stroke={SAND}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </BenefitIconFrame>
  );
}

/** A tooth with a medical cross: built around dental workflows. */
export function DentalBenefitIcon(properties: BenefitIconProperties) {
  return (
    <BenefitIconFrame {...properties}>
      <path
        d="M17.5 10C13.3 10 10.5 13.4 10.5 18.2C10.5 23.1 12.8 27.6 14.3 33.4C15.1 36.5 16.5 39 18.6 39C20.6 39 21.4 36.7 22.1 34.2C22.6 32.3 23.2 31 24 31C24.8 31 25.4 32.3 25.9 34.2C26.6 36.7 27.4 39 29.4 39C31.5 39 32.9 36.5 33.7 33.4C35.2 27.6 37.5 23.1 37.5 18.2C37.5 13.4 34.7 10 30.5 10C27.8 10 25.9 11.4 24 12.6C22.1 11.4 20.2 10 17.5 10Z"
        fill={LIGHT_SAGE}
        stroke="none"
      />
      <path
        d="M17.5 10C13.3 10 10.5 13.4 10.5 18.2C10.5 21.8 11.8 25.2 13.1 29.2C15.4 25.4 19.6 23 24 23C28.4 23 32.6 25.4 34.9 29.2C36.2 25.2 37.5 21.8 37.5 18.2C37.5 13.4 34.7 10 30.5 10C27.8 10 25.9 11.4 24 12.6C22.1 11.4 20.2 10 17.5 10Z"
        fill={FOREST}
        stroke="none"
      />
      <path
        d="M19.5 18.5H28.5M24 14V23"
        stroke={SAND}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </BenefitIconFrame>
  );
}

/** A patient's card with a photo and lines: every patient's dental story. */
export function PatientCardBenefitIcon(properties: BenefitIconProperties) {
  return (
    <BenefitIconFrame {...properties}>
      <path
        d="M36 9H12C9.23858 9 7 11.2386 7 14V34C7 36.7614 9.23858 39 12 39H36C38.7614 39 41 36.7614 41 34V14C41 11.2386 38.7614 9 36 9Z"
        fill={LIGHT_SAGE}
        stroke="none"
      />
      <path
        d="M38 9H10C8.34315 9 7 10.3431 7 12V14C7 15.6569 8.34315 17 10 17H38C39.6569 17 41 15.6569 41 14V12C41 10.3431 39.6569 9 38 9Z"
        fill={FOREST}
        stroke="none"
      />
      <path
        d="M17.5 29C19.7091 29 21.5 27.2091 21.5 25C21.5 22.7909 19.7091 21 17.5 21C15.2909 21 13.5 22.7909 13.5 25C13.5 27.2091 15.2909 29 17.5 29Z"
        fill={FOREST}
        stroke="none"
      />
      <path
        d="M11.5 34.5C11.5 31.4624 14.1863 29 17.5 29C20.8137 29 23.5 31.4624 23.5 34.5V35.5H11.5V34.5Z"
        fill={FOREST}
        stroke="none"
      />
      <path
        d="M35.2 23H27.8C27.082 23 26.5 23.582 26.5 24.3C26.5 25.018 27.082 25.6 27.8 25.6H35.2C35.918 25.6 36.5 25.018 36.5 24.3C36.5 23.582 35.918 23 35.2 23Z"
        fill={FOREST}
        stroke="none"
      />
      <path
        d="M35.2 28H27.8C27.082 28 26.5 28.582 26.5 29.3C26.5 30.018 27.082 30.6 27.8 30.6H35.2C35.918 30.6 36.5 30.018 36.5 29.3C36.5 28.582 35.918 28 35.2 28Z"
        fill={MID_SAGE}
        stroke="none"
      />
      <path
        d="M32.2 33H27.8C27.082 33 26.5 33.582 26.5 34.3C26.5 35.018 27.082 35.6 27.8 35.6H32.2C32.918 35.6 33.5 35.018 33.5 34.3C33.5 33.582 32.918 33 32.2 33Z"
        fill={MID_SAGE}
        stroke="none"
      />
    </BenefitIconFrame>
  );
}

/** A calendar with a booked day: a smoother appointment experience. */
export function AppointmentCalendarBenefitIcon(
  properties: BenefitIconProperties
) {
  return (
    <BenefitIconFrame {...properties}>
      <path
        d="M35 11H13C10.2386 11 8 13.2386 8 16V35C8 37.7614 10.2386 40 13 40H35C37.7614 40 40 37.7614 40 35V16C40 13.2386 37.7614 11 35 11Z"
        fill={LIGHT_SAGE}
        stroke="none"
      />
      <path
        d="M8 16C8 13.2386 10.2386 11 13 11H35C37.7614 11 40 13.2386 40 16V20H8V16Z"
        fill={FOREST}
        stroke="none"
      />
      <path
        d="M18.5 8.75C18.5 7.7835 17.7165 7 16.75 7C15.7835 7 15 7.7835 15 8.75V13.25C15 14.2165 15.7835 15 16.75 15C17.7165 15 18.5 14.2165 18.5 13.25V8.75Z"
        fill={FOREST}
        stroke="none"
      />
      <path
        d="M33 8.75C33 7.7835 32.2165 7 31.25 7C30.2835 7 29.5 7.7835 29.5 8.75V13.25C29.5 14.2165 30.2835 15 31.25 15C32.2165 15 33 14.2165 33 13.25V8.75Z"
        fill={FOREST}
        stroke="none"
      />
      <path
        d="M17.3 24H14.2C13.5373 24 13 24.5373 13 25.2V27.3C13 27.9627 13.5373 28.5 14.2 28.5H17.3C17.9627 28.5 18.5 27.9627 18.5 27.3V25.2C18.5 24.5373 17.9627 24 17.3 24Z"
        fill={MID_SAGE}
        stroke="none"
      />
      <path
        d="M25.55 24H22.45C21.7873 24 21.25 24.5373 21.25 25.2V27.3C21.25 27.9627 21.7873 28.5 22.45 28.5H25.55C26.2127 28.5 26.75 27.9627 26.75 27.3V25.2C26.75 24.5373 26.2127 24 25.55 24Z"
        fill={FOREST}
        stroke="none"
      />
      <path
        d="M33.8 24H30.7C30.0373 24 29.5 24.5373 29.5 25.2V27.3C29.5 27.9627 30.0373 28.5 30.7 28.5H33.8C34.4627 28.5 35 27.9627 35 27.3V25.2C35 24.5373 34.4627 24 33.8 24Z"
        fill={MID_SAGE}
        stroke="none"
      />
      <path
        d="M17.3 31H14.2C13.5373 31 13 31.5373 13 32.2V34.3C13 34.9627 13.5373 35.5 14.2 35.5H17.3C17.9627 35.5 18.5 34.9627 18.5 34.3V32.2C18.5 31.5373 17.9627 31 17.3 31Z"
        fill={MID_SAGE}
        stroke="none"
      />
      <path
        d="M25.55 31H22.45C21.7873 31 21.25 31.5373 21.25 32.2V34.3C21.25 34.9627 21.7873 35.5 22.45 35.5H25.55C26.2127 35.5 26.75 34.9627 26.75 34.3V32.2C26.75 31.5373 26.2127 31 25.55 31Z"
        fill={MID_SAGE}
        stroke="none"
      />
      <path
        d="M32.25 36.25C33.9069 36.25 35.25 34.9069 35.25 33.25C35.25 31.5931 33.9069 30.25 32.25 30.25C30.5931 30.25 29.25 31.5931 29.25 33.25C29.25 34.9069 30.5931 36.25 32.25 36.25Z"
        fill={FOREST}
        stroke="none"
      />
    </BenefitIconFrame>
  );
}
