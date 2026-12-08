import type {
  DesignControlPanelSurfaceToken,
  DesignControlPanelTypeStep,
} from "@okrenahealth/ui/components/design-control-panel";

/** The type scale as `DESIGN.md` records it, for the `/control-panel` preview. */
export const DESIGN_TYPE_STEPS: readonly DesignControlPanelTypeStep[] = [
  {
    name: "Display",
    specification: "Young Serif · 64 / 40 px · 1.05",
    className: "font-serif text-display font-normal text-ink",
    sample: "A better way to deliver healthcare.",
  },
  {
    name: "Section",
    specification: "Young Serif · 48 / 32 px · 1.1",
    className: "font-serif text-section font-normal text-ink",
    sample: "Better tools for every part of healthcare",
  },
  {
    name: "Card title",
    specification: "Young Serif · 24 / 20 px · 1.25",
    className: "font-serif text-card-title font-normal text-ink",
    sample: "Seven solutions, one system",
  },
  {
    name: "Item title",
    specification: "Inter 600 · 20 / 18 px · 1.3",
    className: "text-item-title text-ink",
    sample: "Works when the internet doesn't",
  },
  {
    name: "Lede",
    specification: "Inter 400 · 20 / 18 px · 1.6",
    className: "max-w-[60ch] text-lede text-copy",
    sample:
      "Okrena Health brings your everyday healthcare operations together, making it easier to manage patients and coordinate care.",
  },
  {
    name: "Body",
    specification: "Inter 400 · 17 / 16 px · 1.65",
    className: "max-w-[65ch] text-body text-copy",
    sample:
      "Register patients in seconds, book and track appointments, and keep records safe, even on a slow connection.",
  },
  {
    name: "Label",
    specification: "Inter 500 · 15 px · 1.4",
    className: "text-label text-ink",
    sample: "Organisation type",
  },
  {
    name: "Small",
    specification: "Inter 400 · 14 px · 1.5",
    className: "text-small text-ink-soft",
    sample: "We will only use your details to tell you about Okrena Health.",
  },
];

export const DESIGN_CORNERS: readonly DesignControlPanelSurfaceToken[] = [
  {
    name: "Field",
    value: "12 px",
    use: "Fields",
    className: "rounded-field",
  },
  {
    name: "Card",
    value: "20 px",
    use: "Feature and audience cards",
    className: "rounded-card",
  },
  {
    name: "Large card",
    value: "24 px",
    use: "Product cards, form card",
    className: "rounded-card-large",
  },
  {
    name: "Panel",
    value: "32 px",
    use: "Dark panel, closing band",
    className: "rounded-panel",
  },
];

export const DESIGN_SHADOWS: readonly DesignControlPanelSurfaceToken[] = [
  {
    name: "Flat",
    value: "1 px edge",
    use: "Fields, footer, panels",
    className: "rounded-card",
  },
  {
    name: "Raised",
    value: "two soft layers",
    use: "Cards at rest",
    className: "rounded-card shadow-raised border-transparent",
  },
  {
    name: "Floating",
    value: "0 12 32 · 14%",
    use: "Product screens, form card, menus",
    className: "rounded-card shadow-floating border-transparent",
  },
  {
    name: "Hover lift",
    value: "raised → floating, 4 px",
    use: "Linked cards on hover and focus",
    className: "rounded-card shadow-floating border-transparent -translate-y-1",
  },
];
