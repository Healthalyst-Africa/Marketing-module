import type { SVGProps as SvgProperties } from "react";

/** X brand mark from Simple Icons, rendered in the current text colour. */
export function XSocialIcon(properties: SvgProperties<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="currentColor"
      {...properties}
    >
      <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.635 7.584h-3.68l8.6-9.83L0 1.153h7.594l5.243 6.932 6.064-6.932Zm-1.293 19.49h2.039L6.486 3.239H4.298l13.31 17.404Z" />
    </svg>
  );
}
