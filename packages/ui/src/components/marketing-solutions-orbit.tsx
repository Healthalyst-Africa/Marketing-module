import {
  cloneElement,
  type CSSProperties,
  type ReactElement,
  type ReactNode,
} from "react";
import { AfricaDotsIllustration } from "@okrenahealth/ui/illustrations/africa-dots-illustration";
import { cn } from "@okrenahealth/ui/lib/utilities";

/** One solution around the hub: its name, its picture and where it leads. */
export interface MarketingSolution {
  title: string;
  /**
   * An illustration from `@okrenahealth/ui/illustrations`, drawn in the
   * GitLab style on its own disc; the disc takes the node's colour.
   */
  illustration: ReactNode;
  /** A link, such as a Next.js `Link`, that the whole node opens. */
  link: ReactElement<{ className?: string; children?: ReactNode }>;
}

/* The drawing's grid: a 600 unit square with the hub at its centre. */
const GRID_SIZE = 600;
const CENTRE = GRID_SIZE / 2;
const ORBIT_RADIUS = 212;
const HUB_RADIUS = 78;
const NODE_RADIUS = 50;
/** A faint dashed ring outside the nodes, framing the drawing. */
const OUTER_RING_RADIUS = 284;
/** How far each connector bows to the side, as a share of its length. */
const CONNECTOR_BOW = 0.18;

function toPercentage(gridUnits: number): string {
  return `${(gridUnits / GRID_SIZE) * 100}%`;
}

/** Where a node sits: evenly round the hub, clockwise from the top. */
function nodeAngle(nodeIndex: number, nodeCount: number): number {
  return (nodeIndex / nodeCount) * Math.PI * 2;
}

/**
 * A gentle S-shaped connector from the hub's edge to a node's edge, bowing
 * one way then the other, like a thread.
 */
function connectorPath(angle: number): string {
  const directionX = Math.sin(angle);
  const directionY = -Math.cos(angle);
  const startX = CENTRE + directionX * HUB_RADIUS;
  const startY = CENTRE + directionY * HUB_RADIUS;
  const endX = CENTRE + directionX * (ORBIT_RADIUS - NODE_RADIUS);
  const endY = CENTRE + directionY * (ORBIT_RADIUS - NODE_RADIUS);
  const length = ORBIT_RADIUS - NODE_RADIUS - HUB_RADIUS;
  const bow = length * CONNECTOR_BOW;
  const perpendicularX = -directionY * bow;
  const perpendicularY = directionX * bow;
  const firstControlX = startX + directionX * (length / 3) + perpendicularX;
  const firstControlY = startY + directionY * (length / 3) + perpendicularY;
  const secondControlX =
    startX + directionX * ((length * 2) / 3) - perpendicularX;
  const secondControlY =
    startY + directionY * ((length * 2) / 3) - perpendicularY;

  return [
    `M${startX.toFixed(1)} ${startY.toFixed(1)}`,
    `C${firstControlX.toFixed(1)} ${firstControlY.toFixed(1)}`,
    `${secondControlX.toFixed(1)} ${secondControlY.toFixed(1)}`,
    `${endX.toFixed(1)} ${endY.toFixed(1)}`,
  ].join(" ");
}

/** The pale disc shared by the hub and the nodes. */
const DISC_COLOUR = "color-mix(in srgb, rgb(var(--brand-mint)) 38%, white)";

/** The pale disc and illustration that stand for one solution. */
function SolutionDisc({
  illustration,
  className,
}: {
  illustration: ReactNode;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      style={{ "--illustration-base": DISC_COLOUR } as CSSProperties}
      className={cn(
        "block aspect-square overflow-hidden rounded-full shadow-[0_0_0_6px_rgb(255_255_255/0.08)] transition-[box-shadow,transform] duration-300 ease-out motion-reduce:transition-none [&>svg]:size-full",
        "group-hover:scale-[1.04] group-hover:shadow-[0_0_0_6px_hsl(var(--accent)/0.55)] group-focus-visible:shadow-[0_0_0_6px_hsl(var(--accent))] motion-reduce:group-hover:scale-100",
        className
      )}
    >
      {illustration}
    </span>
  );
}

/**
 * Solutions arranged in a ring round a hub, such as the logo, each joined to
 * it by a gold thread, over a dotted map of Africa. Each solution is shown by
 * its GitLab-style illustration on a pale disc. Made for a dark
 * brand panel: labels are light. From small tablets up the ring is drawn; on
 * phones the solutions become a two-column grid, since a ring that narrow
 * would crowd its labels. Every node is a link and lifts on hover and focus.
 * Suits six to eight solutions. Pass layout classes only.
 */
export function MarketingSolutionsOrbit({
  hub,
  solutions,
  label,
  className,
}: {
  /** The centre, such as the logo's mark. Decorative. */
  hub: ReactNode;
  solutions: readonly MarketingSolution[];
  /** Names the list for assistive technology, such as "Okrena Health solutions". */
  label: string;
  className?: string;
}) {
  return (
    <div className={cn("relative", className)}>
      {/* The ring, from small tablets up. */}
      <div className="relative mx-auto hidden aspect-square w-full max-w-[700px] sm:block">
        {/* A soft glow behind the hub, then the map, larger than the ring. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[18%] rounded-full bg-[radial-gradient(circle,rgb(255_255_255/0.07)_0%,transparent_70%)]"
        />
        <AfricaDotsIllustration className="absolute -inset-[3%] size-[106%] text-primary-foreground/[0.08]" />
        <svg
          viewBox={`0 0 ${GRID_SIZE} ${GRID_SIZE}`}
          aria-hidden="true"
          focusable="false"
          className="pointer-events-none absolute inset-0 size-full"
        >
          {/* The orbit the nodes sit on, and a dashed ring framing it. */}
          <circle
            cx={CENTRE}
            cy={CENTRE}
            r={ORBIT_RADIUS}
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.24"
            strokeWidth="1.25"
            className="text-primary-foreground"
          />
          <circle
            cx={CENTRE}
            cy={CENTRE}
            r={OUTER_RING_RADIUS}
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.3"
            strokeWidth="2"
            strokeDasharray="0.1 9"
            strokeLinecap="round"
            className="text-primary-foreground"
          />
          {solutions.map((solution, solutionIndex) => (
            <path
              key={solution.title}
              d={connectorPath(nodeAngle(solutionIndex, solutions.length))}
              fill="none"
              stroke="hsl(var(--accent))"
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity="0.9"
            />
          ))}
        </svg>
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 grid aspect-square -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[color-mix(in_srgb,rgb(var(--brand-mint))_38%,white)] shadow-[0_0_0_10px_rgb(255_255_255/0.06),0_18px_40px_rgb(0_0_0/0.25)] text-primary [&>*]:h-auto [&>*]:w-[58%]"
          style={{ width: toPercentage(HUB_RADIUS * 2) }}
        >
          {hub}
        </div>
        <ul aria-label={label}>
          {solutions.map((solution, solutionIndex) => {
            const angle = nodeAngle(solutionIndex, solutions.length);

            return (
              <li
                key={solution.title}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={
                  {
                    left: toPercentage(CENTRE + Math.sin(angle) * ORBIT_RADIUS),
                    top: toPercentage(CENTRE - Math.cos(angle) * ORBIT_RADIUS),
                    width: toPercentage(NODE_RADIUS * 2),
                  } as CSSProperties
                }
              >
                {cloneElement(solution.link, {
                  className: cn(
                    "group relative block rounded-full focus-visible:outline-none",
                    solution.link.props.className
                  ),
                  children: (
                    <>
                      <SolutionDisc illustration={solution.illustration} />
                      <span className="absolute left-1/2 top-full mt-2.5 -translate-x-1/2 whitespace-nowrap text-sm font-semibold tracking-[0.01em] text-primary-foreground md:text-base">
                        {solution.title}
                      </span>
                    </>
                  ),
                })}
              </li>
            );
          })}
        </ul>
      </div>

      {/* Phones: the same solutions as a grid. */}
      <ul aria-label={label} className="grid grid-cols-2 gap-3 sm:hidden">
        {solutions.map((solution) => (
          <li key={solution.title}>
            {cloneElement(solution.link, {
              className: cn(
                "group flex h-full flex-col items-center gap-3 rounded-card border border-primary-foreground/15 bg-primary-foreground/[0.06] px-3 py-5 text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                solution.link.props.className
              ),
              children: (
                <>
                  <SolutionDisc
                    illustration={solution.illustration}
                    className="w-14"
                  />
                  <span className="text-sm font-semibold text-primary-foreground">
                    {solution.title}
                  </span>
                </>
              ),
            })}
          </li>
        ))}
      </ul>
    </div>
  );
}
