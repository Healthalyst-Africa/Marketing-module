import {
  cloneElement,
  type CSSProperties,
  type ReactElement,
  type ReactNode,
} from "react";
import { MarketingIconBadge } from "@okrenahealth/ui/components/marketing-icon-badge";
import { MarketingHubDiagramMotion } from "./marketing-hub-diagram/marketing-hub-diagram-motion";
import {
  hubLayoutFor,
  type HubNodeStyle,
} from "./marketing-hub-diagram/hub-diagram-geometry";
import { cn } from "@okrenahealth/ui/lib/utilities";

/** One destination around the hub: an icon, a title, a detail and a link. */
export interface MarketingHubNode {
  title: string;
  /** A short second line, such as the product that serves this audience. */
  detail: string;
  icon: ReactNode;
  /**
   * Optional illustration from `@okrenahealth/ui/illustrations`, shown at
   * 48 px in place of the ringed icon.
   */
  illustration?: ReactNode;
  /**
   * The link the node opens, such as a Next.js `Link`. Its own children are
   * replaced by the node's content; `accessibleSuffix` adds text that only
   * screen readers hear after the title and detail.
   */
  link: ReactElement<{ className?: string; children?: ReactNode }>;
  accessibleSuffix?: string;
}

/** The pale mint disc behind each round destination's illustration. */
const DISC_COLOUR = "color-mix(in srgb, rgb(var(--brand-mint)) 38%, white)";

/** The disc of a destination that is not the highlighted one. */
const DIMMED_DISC_COLOUR = "color-mix(in srgb, white 28%, hsl(var(--primary)))";

/* With a highlighted destination, it keeps a still gold ring. */
const STILL_DISC_CLASSES = "shadow-[0_0_0_5px_hsl(var(--accent))]";

/* The others are greyed out: no colour, faded, with a faint ring. */
const GREYED_DISC_CLASSES =
  "opacity-45 grayscale shadow-[0_0_0_5px_rgb(255_255_255/0.15)] group-hover:opacity-80 group-focus-visible:opacity-100";

/* A round destination's disc takes a gold ring while the signal is lit. */
const ACTIVE_DISC_CLASSES =
  "group-data-[signal=on]/hub:shadow-[0_0_0_6px_hsl(var(--accent)/0.85)] group-data-[signal=on]/hub:delay-700";

/** Connector colours for each surface the diagram sits on. */
const CONNECTOR_TONES = {
  light: {
    line: "stroke-primary/20",
    end: "fill-primary/25",
  },
  brand: {
    line: "stroke-primary-foreground/25",
    end: "fill-primary-foreground/35",
  },
} as const;

/*
 * Classes that light every node up while the motion layer marks the signal
 * as arrived. The 0.7 second delay lets the signal reach the nodes first.
 */
const ACTIVE_NODE_CLASSES =
  "group-data-[signal=on]/hub:border-accent group-data-[signal=on]/hub:shadow-[0_2px_4px_rgba(15,23,20,0.05),0_10px_24px_rgba(15,23,20,0.08)] group-data-[signal=on]/hub:delay-700";

const ACTIVE_ICON_CLASSES =
  "group-data-[signal=on]/hub:border-accent group-data-[signal=on]/hub:bg-accent/10 group-data-[signal=on]/hub:delay-700";

/* The illustration's disc takes the accent tint, as the icon ring does. */
const ACTIVE_ILLUSTRATION_CLASSES =
  "group-data-[signal=on]/hub:[--illustration-base:color-mix(in_srgb,hsl(var(--accent))_28%,hsl(var(--card)))]";

const ACTIVE_CONNECTOR_END_CLASSES =
  "group-data-[signal=on]/hub:fill-accent group-data-[signal=on]/hub:delay-700";

/**
 * A hub joined to six or eight destinations, three or four on each side,
 * with a signal that travels from the hub along every connector at once and
 * lights every destination up together. `tone="brand"` suits a dark brand
 * panel: the connectors turn light and the panel's own background shows.
 * `nodeStyle="beside"` draws the discs with the title on the outside of each
 * column on a shorter, 1020 unit canvas; give it a `className` that holds it
 * to 1020 px.
 * `nodeStyle="disc"` draws each destination as a pale round disc with its
 * illustration and the title below, and the signal rings each disc in gold;
 * the hub's content (such as a white logo) then stands on the panel itself. On narrower screens the hub sits above the destinations,
 * which still light up together.
 *
 * The diagram is rendered on the server and is complete without scripts; a
 * small client layer (`MarketingHubDiagramMotion`) runs the loop. It pulses
 * every 2.4 seconds, holds while the pointer or focus is inside, stops while
 * the diagram is off screen, has a pause control (WCAG 2.2.2) and does not
 * run under reduced motion. The connectors are decorative; the destinations
 * are an ordinary list of links.
 */
export function MarketingHubDiagram({
  hub,
  nodes,
  listLabel,
  pauseLabel = "Pause animation",
  playLabel = "Play animation",
  tone = "light",
  nodeStyle = "pill",
  highlightedTitle,
  className,
}: {
  /** The hub's content, such as a logo. */
  hub: ReactNode;
  /**
   * Six or eight destinations; the wide-screen layout places three or four
   * a side, the left side first, top to bottom.
   */
  nodes: readonly MarketingHubNode[];
  /** Accessible name for the list of destinations. */
  listLabel: string;
  pauseLabel?: string;
  playLabel?: string;
  /** The surface below: `light` (default) or `brand`, a dark brand panel. */
  tone?: "light" | "brand";
  /**
   * `pill` (default): a card with the icon, title and detail. `disc`: a round
   * illustration disc with the title below; give every node an
   * `illustration`.
   */
  nodeStyle?: HubNodeStyle;
  /**
   * The title of the destination to single out, for a page about one
   * product: its disc stays light, its connector turns gold and carries the
   * signal alone, and the others are dimmed. Only for `nodeStyle="disc"`.
   */
  highlightedTitle?: string;
  className?: string;
}) {
  const layout = hubLayoutFor(nodes.length, nodeStyle);
  const connectorTone = CONNECTOR_TONES[tone];
  const isDisc = nodeStyle !== "pill";
  const isBeside = nodeStyle === "beside";
  const highlightedIndex = isDisc
    ? nodes.findIndex((node) => node.title === highlightedTitle)
    : -1;
  const hasHighlight = highlightedIndex >= 0;

  return (
    <MarketingHubDiagramMotion
      pauseLabel={pauseLabel}
      playLabel={playLabel}
      tone={tone}
      viewBox={layout.viewBox}
      aspectClasses={layout.aspectClasses}
      connectorPaths={layout.connectorPaths}
      hubBoxClasses={layout.hubBoxClasses}
      hubShapeClasses={isDisc ? "rounded-full" : "rounded-[32px]"}
      signalPathIndexes={hasHighlight ? [highlightedIndex] : undefined}
      className={className}
    >
      {tone === "light" && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[45%] -z-10 size-[min(90vw,640px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,hsl(var(--accent-subtle)),transparent)]"
        />
      )}
      <div className={cn("relative", layout.aspectClasses)}>
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox={layout.viewBox}
          className="absolute inset-0 hidden size-full lg:block"
        >
          {layout.connectorPaths.map((path, pathIndex) => (
            <g key={path}>
              <path
                data-hub-connector=""
                d={path}
                pathLength={100}
                fill="none"
                className={
                  hasHighlight && pathIndex === highlightedIndex
                    ? "stroke-accent"
                    : connectorTone.line
                }
                strokeWidth="2"
                strokeLinecap="round"
              />
              <circle
                data-hub-connector-end=""
                cx={layout.connectorEnds[pathIndex]?.[0]}
                cy={layout.connectorEnds[pathIndex]?.[1]}
                r="4"
                className={cn(
                  hasHighlight && pathIndex === highlightedIndex
                    ? "fill-accent"
                    : connectorTone.end,
                  "transition-colors duration-500 motion-reduce:transition-none",
                  !hasHighlight && ACTIVE_CONNECTOR_END_CLASSES
                )}
              />
            </g>
          ))}
        </svg>

        <div
          data-hub-centre=""
          className={cn(
            "relative mx-auto flex size-44 items-center justify-center",
            layout.hubBoxClasses
          )}
        >
          {isDisc ? (
            <div className="grid size-full place-items-center [&>*]:h-auto [&>*]:w-[80%]">
              {hub}
            </div>
          ) : (
            <div className="flex size-full items-center justify-center rounded-[32px] border border-primary/15 bg-card shadow-[0_2px_4px_rgba(15,23,20,0.05),0_16px_40px_rgba(15,23,20,0.10)]">
              {hub}
            </div>
          )}
        </div>

        <ul
          aria-label={listLabel}
          className="mt-10 grid gap-3 sm:grid-cols-2 lg:mt-0 lg:block"
        >
          {nodes.map((node, nodeIndex) => {
            const isLeftBeside = isBeside && nodeIndex < nodes.length / 2;

            return isDisc ? (
              <li
                data-hub-destination=""
                key={node.title}
                className={cn(
                  "lg:absolute lg:-translate-y-1/2",
                  isBeside
                    ? "lg:w-[19.6%]"
                    : "lg:w-[9.17%] lg:-translate-x-1/2",
                  layout.destinationPositions[nodeIndex]
                )}
              >
                {cloneElement(node.link, {
                  className: cn(
                    "group flex h-full flex-col items-center gap-3 rounded-card border border-primary-foreground/15 bg-primary-foreground/[0.06] px-3 py-5 text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                    "lg:relative lg:rounded-full lg:border-0 lg:bg-transparent lg:p-0",
                    isBeside
                      ? cn(
                          "lg:flex lg:items-center lg:gap-3",
                          isLeftBeside
                            ? "lg:flex-row-reverse lg:text-right"
                            : "lg:flex-row lg:text-left"
                        )
                      : "lg:block",
                    node.link.props.className
                  ),
                  children: (
                    <>
                      <span
                        aria-hidden="true"
                        style={
                          {
                            "--illustration-base":
                              hasHighlight && nodeIndex !== highlightedIndex
                                ? DIMMED_DISC_COLOUR
                                : DISC_COLOUR,
                          } as CSSProperties
                        }
                        className={cn(
                          "block aspect-square w-14 overflow-hidden rounded-full shadow-[0_0_0_6px_rgb(255_255_255/0.08)] transition-[box-shadow,transform] duration-500 ease-out motion-reduce:transition-none [&>svg]:size-full",
                          isBeside ? "lg:w-[38%] lg:shrink-0" : "lg:w-full",
                          "group-hover:scale-[1.04] group-hover:shadow-[0_0_0_6px_hsl(var(--accent)/0.55)] group-focus-visible:shadow-[0_0_0_6px_hsl(var(--accent))] motion-reduce:group-hover:scale-100",
                          hasHighlight
                            ? nodeIndex === highlightedIndex
                              ? STILL_DISC_CLASSES
                              : GREYED_DISC_CLASSES
                            : ACTIVE_DISC_CLASSES,
                          isBeside &&
                            !hasHighlight &&
                            "shadow-[0_0_0_3px_hsl(var(--accent))]"
                        )}
                      >
                        {node.illustration}
                      </span>
                      <span
                        className={cn(
                          "text-sm font-semibold tracking-[0.01em] text-primary-foreground lg:whitespace-nowrap md:text-base",
                          isBeside
                            ? "lg:font-bold"
                            : "lg:absolute lg:left-1/2 lg:top-full lg:mt-2.5 lg:-translate-x-1/2",
                          isLeftBeside && "lg:text-right",
                          hasHighlight &&
                            nodeIndex !== highlightedIndex &&
                            "text-primary-foreground/50"
                        )}
                      >
                        {node.title}
                        {node.accessibleSuffix && (
                          <span className="sr-only">
                            {node.accessibleSuffix}
                          </span>
                        )}
                      </span>
                    </>
                  ),
                })}
              </li>
            ) : (
              <li
                data-hub-destination=""
                key={node.title}
                className={cn(
                  "lg:absolute lg:w-[23%] lg:-translate-y-1/2",
                  layout.destinationPositions[nodeIndex]
                )}
              >
                {cloneElement(node.link, {
                  className: cn(
                    "flex w-full items-center gap-3 rounded-full border border-primary/20 bg-card pr-5 text-left shadow-[0_1px_2px_rgba(15,23,20,0.04)] transition-[border-color,box-shadow] duration-500 ease-out hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 motion-reduce:transition-none",
                    node.illustration ? "py-2 pl-2" : "py-2.5 pl-2.5",
                    ACTIVE_NODE_CLASSES
                  ),
                  children: (
                    <>
                      {node.illustration ? (
                        <span
                          aria-hidden="true"
                          className={cn(
                            "block size-12 shrink-0",
                            ACTIVE_ILLUSTRATION_CLASSES
                          )}
                        >
                          {node.illustration}
                        </span>
                      ) : (
                        <MarketingIconBadge
                          icon={node.icon}
                          className={ACTIVE_ICON_CLASSES}
                        />
                      )}
                      <span className="flex min-w-0 flex-col">
                        <span className="text-[15px] font-semibold leading-snug text-foreground">
                          {node.title}
                        </span>
                        <span className="text-[13px] font-light leading-snug text-muted-foreground">
                          {node.detail}
                        </span>
                        {node.accessibleSuffix && (
                          <span className="sr-only">
                            {node.accessibleSuffix}
                          </span>
                        )}
                      </span>
                    </>
                  ),
                })}
              </li>
            );
          })}
        </ul>
      </div>
    </MarketingHubDiagramMotion>
  );
}
