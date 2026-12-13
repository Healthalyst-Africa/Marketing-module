import { type ClassValue, clsx as combineClassNames } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * The website's type-scale steps (`fontSize` in its Tailwind configuration).
 * Without them, class merging reads `text-label` as a text colour and drops
 * the colour beside it, such as a button's `text-primary-foreground`.
 */
const TYPE_SCALE_STEPS = [
  "display",
  "headline",
  "section",
  "subsection",
  "card-title",
  "item-title",
  "lede",
  "body",
  "label",
  "small",
];

const mergeTailwindClasses = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [{ text: TYPE_SCALE_STEPS }],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return mergeTailwindClasses(combineClassNames(inputs));
}
