import { useId, type ReactElement, type ReactNode } from "react";
import { ActionButton } from "@okrenahealth/ui/components/action-button";
import { ActionLink } from "@okrenahealth/ui/components/action-link";
import { ColorSwatch } from "@okrenahealth/ui/components/color-swatch";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@okrenahealth/ui/primitives/field";
import { Input } from "@okrenahealth/ui/primitives/input";
import { cn } from "@okrenahealth/ui/lib/utilities";

export interface DesignControlPanelColour {
  label: string;
  value: string;
  use: string;
}

export interface DesignControlPanelColourGroup {
  name: string;
  colours: readonly DesignControlPanelColour[];
}

/** One step of the type scale, rendered with the classes that produce it. */
export interface DesignControlPanelTypeStep {
  name: string;
  specification: string;
  className: string;
  sample: string;
}

/** A corner radius or a shadow, rendered on a sample surface. */
export interface DesignControlPanelSurfaceToken {
  name: string;
  value: string;
  use: string;
  className: string;
}

/** A logo version, shown on the surface it is made for. */
export interface DesignControlPanelLogo {
  name: string;
  logo: ReactNode;
  surfaceClassName: string;
}

/**
 * One titled section of the design system preview. Applications use it to add
 * their own sections after the built-in ones.
 */
export function DesignPreviewSection({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  const headingIdentifier = useId();
  return (
    <section
      aria-labelledby={headingIdentifier}
      className="grid gap-6 border-t border-border pt-10"
    >
      <div className="max-w-2xl">
        <h2 id={headingIdentifier} className="font-serif text-2xl font-normal">
          {title}
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">{description}</p>
      </div>
      {children}
    </section>
  );
}

const BUTTON_SAMPLES = [
  { variant: "default", label: "Primary", use: "The main action on light" },
  { variant: "outline", label: "Outline", use: "A second action on light" },
  { variant: "link", label: "Quiet link", use: "A text action" },
] as const;

/**
 * The design system preview: every colour, type step, corner, shadow, button
 * and logo version, then any sections the application adds, so each can be reviewed before a page uses it. The
 * application supplies its values; this component only lays them out.
 */
export function DesignControlPanel({
  title,
  description,
  websiteLink,
  colourGroups,
  typeSteps,
  corners,
  shadows,
  logos,
  brandFieldClassName,
  children,
}: {
  title: string;
  description: string;
  websiteLink: ReactElement;
  colourGroups: readonly DesignControlPanelColourGroup[];
  typeSteps: readonly DesignControlPanelTypeStep[];
  corners: readonly DesignControlPanelSurfaceToken[];
  shadows: readonly DesignControlPanelSurfaceToken[];
  logos: readonly DesignControlPanelLogo[];
  /** Classes for a brand-coloured field, to show the buttons made for it. */
  brandFieldClassName: string;
  /** Further sections, such as the application's shared parts. */
  children?: ReactNode;
}) {
  const fieldIdentifier = useId();

  return (
    <main className="mx-auto grid min-h-screen max-w-content gap-12 px-5 py-12 md:px-8 lg:px-10">
      <header className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="mb-3 text-sm text-muted-foreground">Design system</p>
          <h1 className="font-serif text-section font-normal">{title}</h1>
          <p className="mt-4 text-lede text-muted-foreground">{description}</p>
        </div>
        <ActionLink variant="outline">{websiteLink}</ActionLink>
      </header>

      <DesignPreviewSection
        title="Logo"
        description="The full logo for headers and footers, the mark alone for small spaces and diagrams."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          {logos.map((logoVersion) => (
            <figure key={logoVersion.name} className="grid gap-3">
              <div
                className={cn(
                  "flex min-h-40 items-center justify-center rounded-card border border-border p-8",
                  logoVersion.surfaceClassName
                )}
              >
                {logoVersion.logo}
              </div>
              <figcaption className="text-sm text-muted-foreground">
                {logoVersion.name}
              </figcaption>
            </figure>
          ))}
        </div>
      </DesignPreviewSection>

      <DesignPreviewSection
        title="Colour"
        description="Each colour has one job. Text colours meet WCAG 2.2 AA on the surfaces they are used on."
      >
        {colourGroups.map((group) => (
          <div key={group.name} className="grid gap-4">
            <h3 className="text-label text-foreground">{group.name}</h3>
            <ul className="grid grid-cols-2 gap-5 sm:grid-cols-4 lg:grid-cols-6">
              {group.colours.map((colour) => (
                <li key={colour.label} className="grid gap-1">
                  <ColorSwatch color={colour.value} label={colour.label} />
                  <span className="text-xs text-muted-foreground">
                    {colour.use}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </DesignPreviewSection>

      <DesignPreviewSection
        title="Type"
        description="Young Serif for headings, Inter for everything else. Sizes shrink smoothly from desktop to phone."
      >
        <ul className="grid gap-8">
          {typeSteps.map((step) => (
            <li
              key={step.name}
              className="grid gap-2 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-8"
            >
              <div>
                <p className="text-label text-foreground">{step.name}</p>
                <p className="text-xs text-muted-foreground">
                  {step.specification}
                </p>
              </div>
              <p className={step.className}>{step.sample}</p>
            </li>
          ))}
        </ul>
      </DesignPreviewSection>

      <DesignPreviewSection
        title="Buttons"
        description="Pills throughout, at least 44 px tall. Gold is the main action on a brand-coloured field."
      >
        <div className="grid gap-6">
          <ul className="flex flex-wrap items-start gap-6">
            {BUTTON_SAMPLES.map((sample) => (
              <li
                key={sample.variant}
                className="grid justify-items-start gap-2"
              >
                <ActionButton type="button" variant={sample.variant}>
                  {sample.label}
                </ActionButton>
                <span className="text-xs text-muted-foreground">
                  {sample.use}
                </span>
              </li>
            ))}
            <li className="grid justify-items-start gap-2">
              <ActionButton type="button" isLoading loadingText="Sending">
                Send
              </ActionButton>
              <span className="text-xs text-muted-foreground">Sending</span>
            </li>
            <li className="grid justify-items-start gap-2">
              <ActionButton type="button" disabled>
                Unavailable
              </ActionButton>
              <span className="text-xs text-muted-foreground">Disabled</span>
            </li>
          </ul>
          <div
            className={cn(
              "flex flex-wrap items-center gap-4 rounded-panel p-8",
              brandFieldClassName
            )}
          >
            <ActionButton type="button" variant="accent" size="large">
              Accent on brand
            </ActionButton>
            <ActionButton type="button" variant="inverseOutline" size="large">
              Outline on brand
            </ActionButton>
            <ActionButton type="button" variant="inverse" size="large">
              Inverse
            </ActionButton>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <ActionButton type="button" size="small">
              Small
            </ActionButton>
            <ActionButton type="button">Default</ActionButton>
            <ActionButton type="button" size="large">
              Large
            </ActionButton>
            <ActionButton type="button" size="extraLarge">
              Extra large
            </ActionButton>
          </div>
        </div>
      </DesignPreviewSection>

      <DesignPreviewSection
        title="Corners and depth"
        description="Rounder as the surface grows. Shadows are soft and green-tinted, never grey."
      >
        <ul className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {[...corners, ...shadows].map((token) => (
            <li key={token.name} className="grid gap-3">
              <div
                className={cn(
                  "h-28 border border-border bg-card",
                  token.className
                )}
              />
              <div>
                <p className="text-label text-foreground">{token.name}</p>
                <p className="text-xs text-muted-foreground">
                  {token.value} · {token.use}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </DesignPreviewSection>

      <DesignPreviewSection
        title="Fields"
        description="Persistent labels, helper text and errors linked to the field. These fields send nothing."
      >
        <FieldGroup className="max-w-xl gap-5">
          <Field>
            <FieldLabel htmlFor={`${fieldIdentifier}-name`}>
              Full name
            </FieldLabel>
            <Input
              id={`${fieldIdentifier}-name`}
              autoComplete="off"
              aria-describedby={`${fieldIdentifier}-name-help`}
            />
            <FieldDescription id={`${fieldIdentifier}-name-help`}>
              As you would like us to address you.
            </FieldDescription>
          </Field>
          <Field data-invalid="true">
            <FieldLabel htmlFor={`${fieldIdentifier}-email`}>
              Email address
            </FieldLabel>
            <Input
              id={`${fieldIdentifier}-email`}
              autoComplete="off"
              defaultValue="name@example"
              aria-invalid="true"
              aria-describedby={`${fieldIdentifier}-email-error`}
            />
            <FieldError id={`${fieldIdentifier}-email-error`}>
              Enter an email address like name@example.com.
            </FieldError>
          </Field>
        </FieldGroup>
      </DesignPreviewSection>
      {children}
    </main>
  );
}
