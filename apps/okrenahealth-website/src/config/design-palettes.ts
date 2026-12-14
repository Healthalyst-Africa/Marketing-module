/**
 * The Okrena Health colour palette, from the company's Figma landing page
 * (issue #59). Values were measured from the prototype on screen and are to
 * be confirmed against the Figma file; every colour lives here, so a
 * correction is a change to this file only.
 *
 * Contrast (WCAG 2.2): body text on the page 12.3:1, soft text on the page
 * 5.4:1, white on forest 14.3:1, forest on gold 5.9:1, white on the top of
 * the hero gradient 8.2:1. White on the bottom of the hero gradient is 3.9:1,
 * so text there must be large (24 px and up). Gold reaches 2.4:1 on white:
 * it is for fills, lines and marks, never for text on light surfaces.
 */
export const OKRENA_HEALTH_COLOURS = {
  /** Dark panels, primary buttons, headings on cream. */
  forest: "#13301E",
  /** Primary button hover. */
  forestHover: "#1E4530",
  /** The darkest green, for the footer wordmark tint and deep shadows. */
  forestDeep: "#0B1D12",
  /** Hero field, top of the gradient. */
  heroStart: "#025950",
  /** Hero field, bottom of the gradient. */
  heroEnd: "#019279",
  /** Concentric arcs drawn over the hero field. */
  heroArc: "#017060",
  /** The logo's plus, the accent button, lines in diagrams. */
  gold: "#C8A062",
  /** Pale gold for small text and icons on green (5.5:1 on the hero). */
  goldPale: "#E4D0B1",
  /** Closing band gradient, light end. */
  mint: "#B9F7E8",
  /** Closing band gradient, deep end. */
  mintDeep: "#24CEA9",
  /** The warm "African realities" band and subtle gold surfaces. */
  cream: "#FFFCF5",
  /** The page surface. */
  page: "#FBFBFB",
  /** Product card text panels, the footer, quiet fills. */
  panel: "#F4F6F5",
  /** Soft card tints on a product page's feature grid (Figma). */
  tintPeach: "#FDF7EC",
  tintSand: "#FDF5E3",
  tintMint: "#EBF9EE",
  tintSage: "#F3F9EE",
  /** Circles in the hub diagram, illustration discs. */
  mist: "#D7E1DA",
  /** Headings on light surfaces. */
  ink: "#1E2420",
  /** Body text: warm, after BambooHR. */
  copy: "#38312F",
  /** Descriptions, helper text, captions. */
  inkSoft: "#5F6B64",
  /** 1 px edges of cards and panels. */
  edge: "#E3E8E5",
  /** Stronger edges and dividers. */
  edgeStrong: "#C5D0C9",
  /** Form control borders: 3.6:1 on white, as WCAG asks of controls. */
  controlEdge: "#748B80",
  /** Feature check marks (icons only: 3.1:1 on white). */
  success: "#22A75A",
  /** Field errors and destructive actions. */
  error: "#B42318",
  white: "#FFFFFF",
} as const;

type OkrenaHealthColourName = keyof typeof OKRENA_HEALTH_COLOURS;

/** One colour as the design system preview lists it. */
export interface DesignColour {
  label: string;
  value: string;
  use: string;
}

/** The colours grouped as `DESIGN.md` describes them. */
export const DESIGN_COLOUR_GROUPS: readonly {
  name: string;
  colours: readonly DesignColour[];
}[] = [
  {
    name: "Brand",
    colours: [
      {
        label: "Forest",
        value: OKRENA_HEALTH_COLOURS.forest,
        use: "Primary buttons, dark panels",
      },
      {
        label: "Hero green, top",
        value: OKRENA_HEALTH_COLOURS.heroStart,
        use: "Hero gradient",
      },
      {
        label: "Hero green, bottom",
        value: OKRENA_HEALTH_COLOURS.heroEnd,
        use: "Hero gradient",
      },
      {
        label: "Hero arc",
        value: OKRENA_HEALTH_COLOURS.heroArc,
        use: "Arcs in the hero",
      },
      {
        label: "Gold",
        value: OKRENA_HEALTH_COLOURS.gold,
        use: "Accent button, logo plus, lines",
      },
      {
        label: "Pale gold",
        value: OKRENA_HEALTH_COLOURS.goldPale,
        use: "Small text on green",
      },
      {
        label: "Mint",
        value: OKRENA_HEALTH_COLOURS.mint,
        use: "Closing band",
      },
      {
        label: "Mint, deep",
        value: OKRENA_HEALTH_COLOURS.mintDeep,
        use: "Closing band",
      },
    ],
  },
  {
    name: "Surfaces",
    colours: [
      {
        label: "Page",
        value: OKRENA_HEALTH_COLOURS.page,
        use: "Page background",
      },
      {
        label: "Card",
        value: OKRENA_HEALTH_COLOURS.white,
        use: "Cards, fields, menus",
      },
      {
        label: "Panel",
        value: OKRENA_HEALTH_COLOURS.panel,
        use: "Product panels, footer",
      },
      {
        label: "Cream",
        value: OKRENA_HEALTH_COLOURS.cream,
        use: "Warm bands",
      },
      {
        label: "Mist",
        value: OKRENA_HEALTH_COLOURS.mist,
        use: "Diagram circles",
      },
    ],
  },
  {
    name: "Text and lines",
    colours: [
      {
        label: "Ink",
        value: OKRENA_HEALTH_COLOURS.ink,
        use: "Headings",
      },
      {
        label: "Copy",
        value: OKRENA_HEALTH_COLOURS.copy,
        use: "Body text",
      },
      {
        label: "Soft ink",
        value: OKRENA_HEALTH_COLOURS.inkSoft,
        use: "Descriptions, helper text",
      },
      {
        label: "Edge",
        value: OKRENA_HEALTH_COLOURS.edge,
        use: "Card edges",
      },
      {
        label: "Control edge",
        value: OKRENA_HEALTH_COLOURS.controlEdge,
        use: "Field borders",
      },
      {
        label: "Success",
        value: OKRENA_HEALTH_COLOURS.success,
        use: "Check marks",
      },
      {
        label: "Error",
        value: OKRENA_HEALTH_COLOURS.error,
        use: "Field errors",
      },
    ],
  },
];

function colourChannels(hexadecimal: string): number[] {
  return [1, 3, 5].map((offset) =>
    Number.parseInt(hexadecimal.slice(offset, offset + 2), 16)
  );
}

function hueSaturationLightness(hexadecimal: string): string {
  const [red = 0, green = 0, blue = 0] = colourChannels(hexadecimal).map(
    (channel) => channel / 255
  );
  const maximum = Math.max(red, green, blue);
  const minimum = Math.min(red, green, blue);
  const difference = maximum - minimum;
  const lightness = (maximum + minimum) / 2;
  const saturation =
    difference === 0 ? 0 : difference / (1 - Math.abs(2 * lightness - 1));
  let hue = 0;
  if (difference !== 0) {
    if (maximum === red) hue = ((green - blue) / difference) % 6;
    else if (maximum === green) hue = (blue - red) / difference + 2;
    else hue = (red - green) / difference + 4;
    hue = (hue * 60 + 360) % 360;
  }
  return `${hue.toFixed(2)} ${(saturation * 100).toFixed(2)}% ${(lightness * 100).toFixed(2)}%`;
}

const colours = OKRENA_HEALTH_COLOURS;

/** Semantic roles read by the shared shadcn components, as HSL channels. */
const SEMANTIC_COLOURS: Record<string, string> = {
  background: colours.page,
  foreground: colours.ink,
  card: colours.white,
  "card-foreground": colours.ink,
  popover: colours.white,
  "popover-foreground": colours.ink,
  primary: colours.forest,
  "primary-foreground": colours.white,
  secondary: colours.panel,
  "secondary-foreground": colours.forest,
  muted: colours.panel,
  "muted-foreground": colours.inkSoft,
  accent: colours.gold,
  "accent-foreground": colours.forest,
  "accent-subtle": colours.cream,
  destructive: colours.error,
  "destructive-foreground": colours.white,
  border: colours.edge,
  input: colours.controlEdge,
  ring: colours.forest,
};

/**
 * Brand colours as RGB channels for Tailwind's `rgb(… / <alpha-value>)`.
 * The older names (forest-mid, cream-dark, sand, …) keep the existing pages
 * working until each section is rebuilt; new work uses the new names.
 */
const BRAND_COLOURS: Record<string, OkrenaHealthColourName> = {
  forest: "forest",
  "forest-mid": "forestHover",
  "forest-deep": "forestDeep",
  gold: "gold",
  "gold-light": "goldPale",
  "accent-on-primary": "goldPale",
  cream: "cream",
  "cream-dark": "panel",
  "cream-light": "cream",
  sand: "edge",
  "sand-dark": "edgeStrong",
  ink: "ink",
  "ink-soft": "inkSoft",
  muted: "inkSoft",
  "hero-start": "heroStart",
  "hero-end": "heroEnd",
  "hero-arc": "heroArc",
  mint: "mint",
  "mint-deep": "mintDeep",
  page: "page",
  panel: "panel",
  mist: "mist",
  "tint-peach": "tintPeach",
  "tint-sand": "tintSand",
  "tint-mint": "tintMint",
  "tint-sage": "tintSage",
  copy: "copy",
  edge: "edge",
  "edge-strong": "edgeStrong",
  success: "success",
};

/**
 * The palette as CSS custom properties. `html:root` outranks the shared
 * package's neutral `:root` defaults whatever order the stylesheets load in.
 */
export const WEBSITE_THEME_STYLES = `html:root{${Object.entries(
  SEMANTIC_COLOURS
)
  .map(([role, colour]) => `--${role}:${hueSaturationLightness(colour)};`)
  .join("")}${Object.entries(BRAND_COLOURS)
  .map(
    ([role, colourName]) =>
      `--brand-${role}:${colourChannels(colours[colourName]).join(" ")};`
  )
  .join("")}}`;
