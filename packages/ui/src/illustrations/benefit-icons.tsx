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
