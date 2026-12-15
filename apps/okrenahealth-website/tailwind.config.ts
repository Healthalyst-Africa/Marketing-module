import type { Config as TailwindConfiguration } from "tailwindcss";

const tailwindConfiguration = {
  darkMode: ["class"],
  content: ["./src/**/*.{ts,tsx}", "../../packages/ui/src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      // Page margins: 20 px on phones, 32 px on tablets, 40 px from laptops.
      padding: {
        DEFAULT: "1.25rem",
        md: "2rem",
        lg: "2.5rem",
      },
      screens: {
        "2xl": "1280px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
          subtle: "hsl(var(--accent-subtle))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        /** Okrena Health brand palette */
        forest: {
          DEFAULT: "rgb(var(--brand-forest) / <alpha-value>)",
          mid: "rgb(var(--brand-forest-mid) / <alpha-value>)",
          deep: "rgb(var(--brand-forest-deep) / <alpha-value>)",
        },
        gold: {
          DEFAULT: "rgb(var(--brand-gold) / <alpha-value>)",
          light: "rgb(var(--brand-gold-light) / <alpha-value>)",
        },
        "accent-on-primary":
          "rgb(var(--brand-accent-on-primary) / <alpha-value>)",
        cream: {
          DEFAULT: "rgb(var(--brand-cream) / <alpha-value>)",
          dark: "rgb(var(--brand-cream-dark) / <alpha-value>)",
          light: "rgb(var(--brand-cream-light) / <alpha-value>)",
        },
        sand: {
          DEFAULT: "rgb(var(--brand-sand) / <alpha-value>)",
          dark: "rgb(var(--brand-sand-dark) / <alpha-value>)",
        },
        ink: {
          DEFAULT: "rgb(var(--brand-ink) / <alpha-value>)",
          soft: "rgb(var(--brand-ink-soft) / <alpha-value>)",
        },
        hero: {
          start: "rgb(var(--brand-hero-start) / <alpha-value>)",
          end: "rgb(var(--brand-hero-end) / <alpha-value>)",
          arc: "rgb(var(--brand-hero-arc) / <alpha-value>)",
        },
        mint: {
          DEFAULT: "rgb(var(--brand-mint) / <alpha-value>)",
          deep: "rgb(var(--brand-mint-deep) / <alpha-value>)",
        },
        page: "rgb(var(--brand-page) / <alpha-value>)",
        panel: "rgb(var(--brand-panel) / <alpha-value>)",
        mist: "rgb(var(--brand-mist) / <alpha-value>)",
        /** Soft card tints on a product page's feature grid. */
        tint: {
          peach: "rgb(var(--brand-tint-peach) / <alpha-value>)",
          sand: "rgb(var(--brand-tint-sand) / <alpha-value>)",
          mint: "rgb(var(--brand-tint-mint) / <alpha-value>)",
          sage: "rgb(var(--brand-tint-sage) / <alpha-value>)",
        },
        /** Body text. Not `text`, which would read `text-text`. */
        copy: "rgb(var(--brand-copy) / <alpha-value>)",
        edge: {
          DEFAULT: "rgb(var(--brand-edge) / <alpha-value>)",
          strong: "rgb(var(--brand-edge-strong) / <alpha-value>)",
        },
        success: "rgb(var(--brand-success) / <alpha-value>)",
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
      },
      fontFamily: {
        // Roboto for every text, as in the Figma design.
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-sans)"],
      },
      /**
       * The type scale from DESIGN.md. Each step shrinks smoothly from its
       * desktop size to its phone size, so one class serves every width.
       * Colour names must not repeat these names: both use `text-`.
       */
      /*
       * The type scale grows in a straight line with the viewport, from a
       * 360 px phone to a 1440 px desktop, and stops at both ends. Each step
       * is clamp(phone size, intercept + slope, desktop size).
       */
      fontSize: {
        /** 36 px to 72 px: the hero heading (Figma: Roboto Bold 72/120%). */
        display: [
          "clamp(2.25rem, 1.5rem + 3.3333vw, 4.5rem)",
          { lineHeight: "1.2" },
        ],
        /** 36 px to 56 px: the About page's opening heading (Figma: Roboto Bold 56/120%). */
        "display-compact": [
          "clamp(2.25rem, 1.8333rem + 1.8519vw, 3.5rem)",
          { lineHeight: "1.2" },
        ],
        /** 34 px to 60 px: a product page's heading (Figma: Roboto Bold 60/120%). */
        headline: [
          "clamp(2.125rem, 1.5528rem + 2.4413vw, 3.75rem)",
          { lineHeight: "1.2" },
        ],
        /** 30 px to 48 px: section headings (Figma: Roboto Bold 48/120%). */
        section: [
          "clamp(1.875rem, 1.5rem + 1.6667vw, 3rem)",
          { lineHeight: "1.2" },
        ],
        /** 26 px to 32 px: headings inside a page's feature rows (Figma: Bold 32/130%). */
        subsection: [
          "clamp(1.625rem, 1.4929rem + 0.5634vw, 2rem)",
          { lineHeight: "1.3" },
        ],
        /** 20 px to 24 px: card and panel titles (Figma: Roboto Bold 24/140%). */
        "card-title": [
          "clamp(1.25rem, 1.1667rem + 0.3704vw, 1.5rem)",
          { lineHeight: "1.4" },
        ],
        /** 18 px to 20 px: feature and list item titles (Figma: Bold 20/140%). */
        "item-title": [
          "clamp(1.125rem, 1.0833rem + 0.1852vw, 1.25rem)",
          { lineHeight: "1.4", fontWeight: "700" },
        ],
        /** 18 px to 20 px: introductions under headings (Figma: 20/150%). */
        lede: [
          "clamp(1.125rem, 1.0833rem + 0.1852vw, 1.25rem)",
          { lineHeight: "1.5" },
        ],
        /** 16 px to 18 px: body text (Figma: Roboto Regular 18/150%). */
        body: [
          "clamp(1rem, 0.9583rem + 0.1852vw, 1.125rem)",
          { lineHeight: "1.5" },
        ],
        /** 15 px to 16 px: buttons, navigation and labels (Figma: Medium 16). */
        label: [
          "clamp(0.9375rem, 0.9167rem + 0.0926vw, 1rem)",
          { lineHeight: "1.5", fontWeight: "500" },
        ],
        /** 13 px to 14 px: captions and helper text (Figma: Regular 14/150%). */
        small: [
          "clamp(0.8125rem, 0.7917rem + 0.0926vw, 0.875rem)",
          { lineHeight: "1.5" },
        ],
      },
      maxWidth: {
        /** The content column. */
        content: "1200px",
      },
      spacing: {
        /** Section padding: 72 px on phones up to 128 px on desktops. */
        section: "clamp(4.5rem, 3rem + 5vw, 8rem)",
        /** Heading to content: 32 px on phones up to 48 px on desktops. */
        "section-heading": "clamp(2rem, 1.6rem + 1.4vw, 3rem)",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        /** Fields. */
        field: "12px",
        /** Cards: features, audiences, product interfaces. */
        card: "20px",
        /** Product cards and the form card. */
        "card-large": "24px",
        /** Dark panel and closing band. */
        panel: "32px",
      },
      boxShadow: {
        /** Cards at rest. */
        raised: "0 1px 2px rgb(19 48 30 / 6%), 0 8px 24px rgb(19 48 30 / 8%)",
        /**
         * A card held in the product stack: a hairline below and a short
         * shadow cast up onto the card beneath, so eight overlapping cards
         * do not add up to a dark halo.
         */
        stacked:
          "0 1px 2px rgb(19 48 30 / 4%), 0 -6px 16px -10px rgb(19 48 30 / 14%)",
        /** Hero product screens, the form card, menus, linked cards on hover. */
        floating: "0 12px 32px rgb(19 48 30 / 14%)",
        /** The header once the page has scrolled. */
        header: "0 1px 0 rgb(19 48 30 / 6%), 0 4px 16px rgb(19 48 30 / 6%)",
      },
      backgroundImage: {
        "hero-field":
          "linear-gradient(180deg, rgb(var(--brand-hero-start)) 0%, rgb(var(--brand-hero-end)) 100%)",
        "mint-band":
          "linear-gradient(135deg, rgb(var(--brand-mint)) 0%, rgb(var(--brand-mint-deep)) 100%)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
      screens: {
        /** Matches the source design's 900px collapse point */
        tablet: "900px",
        /** Matches the source design's 600px collapse point */
        smallScreen: "600px",
      },
    },
  },
  plugins: [require("tailwindcss-animate"), require("@tailwindcss/typography")],
} satisfies TailwindConfiguration;

export default tailwindConfiguration;
