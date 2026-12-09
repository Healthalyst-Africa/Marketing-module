import type { SVGProps as SvgProperties } from "react";

/**
 * The flag of Nigeria: green, white and green vertical bands in the official
 * 1:2 proportion, with a hairline edge so the white band reads on white. It
 * keeps its own colours rather than the text colour. Size it by width; the
 * height follows.
 */
export function NigeriaFlagIcon(properties: SvgProperties<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="20"
      height="10"
      viewBox="0 0 20 10"
      {...properties}
    >
      <rect width="20" height="10" rx="1.5" fill="#FFFFFF" />
      <path
        d="M1.5 0H6.67V10H1.5A1.5 1.5 0 0 1 0 8.5V1.5A1.5 1.5 0 0 1 1.5 0Z"
        fill="#008751"
      />
      <path
        d="M13.33 0H18.5A1.5 1.5 0 0 1 20 1.5V8.5A1.5 1.5 0 0 1 18.5 10H13.33V0Z"
        fill="#008751"
      />
      <rect
        x="0.25"
        y="0.25"
        width="19.5"
        height="9.5"
        rx="1.25"
        fill="none"
        stroke="#000000"
        strokeOpacity="0.15"
        strokeWidth="0.5"
      />
    </svg>
  );
}
