/**
 * Geometry of the hub diagram's wide-screen canvas, shared by the
 * server-rendered diagram and its client motion layer. There are two
 * layouts: three destinations a side (six in all) and four a side (eight).
 * The canvas is 1200 units wide; the hub sits in the middle and the
 * destinations line up on the left and right edges.
 */

/** Which side of the hub a destination sits on. */
type HubSide = "left" | "right";

/** One connector: where it leaves the hub, where it turns, where it ends. */
interface HubRow {
  /** Height at which the connector leaves the hub. */
  exit: number;
  /** Height of the destination it reaches. */
  destination: number;
  /** Distance from the canvas's left edge of the turn, on the left side. */
  turn: number;
}

/** A complete wide-screen layout. */
export interface HubLayout {
  viewBox: string;
  /** Tailwind aspect class matching the canvas. */
  aspectClasses: string;
  /** Connectors in destination order: the left side top to bottom, then the right. */
  connectorPaths: readonly string[];
  /** Where each connector meets its destination. */
  connectorEnds: readonly (readonly [number, number])[];
  /** The hub's box on the canvas, as Tailwind position classes. */
  hubBoxClasses: string;
  /** Each destination's place on the canvas, as Tailwind position classes. */
  destinationPositions: readonly string[];
  /**
   * Each round destination's centre on the canvas, as Tailwind position
   * classes: a 110 unit disc whose inner edge meets its connector.
   */
  discPositions: readonly string[];
}

const CANVAS_WIDTH = 1200;
/** Where connectors leave the hub's left edge. */
const HUB_LEFT_EDGE = 490;
/** Where connectors meet the left-hand destinations. */
const DESTINATION_LEFT_EDGE = 300;
/** Radius of each connector's rounded corners. */
const CORNER_RADIUS = 15;

/** Mirrors a left-side distance onto the right side of the canvas. */
function mirror(distance: number) {
  return CANVAS_WIDTH - distance;
}

/**
 * A connector from the hub to one destination: across to its turn, up or
 * down with rounded corners, then across to the destination. A destination
 * level with its exit gets a straight line.
 */
function connectorPath(side: HubSide, row: HubRow) {
  const place = side === "left" ? (distance: number) => distance : mirror;
  const outward = side === "left" ? -1 : 1;
  const hubEdge = place(HUB_LEFT_EDGE);
  const destinationEdge = place(DESTINATION_LEFT_EDGE);

  if (row.exit === row.destination) {
    return `M${hubEdge},${row.exit}H${destinationEdge}`;
  }

  const turn = place(row.turn);
  const vertical = row.destination > row.exit ? 1 : -1;
  return [
    `M${hubEdge},${row.exit}`,
    `H${turn - outward * CORNER_RADIUS}`,
    `Q${turn},${row.exit},${turn},${row.exit + vertical * CORNER_RADIUS}`,
    `V${row.destination - vertical * CORNER_RADIUS}`,
    `Q${turn},${row.destination},${turn + outward * CORNER_RADIUS},${row.destination}`,
    `H${destinationEdge}`,
  ].join("");
}

function buildLayout(
  height: number,
  rows: readonly HubRow[],
  classes: Pick<
    HubLayout,
    "aspectClasses" | "hubBoxClasses" | "destinationPositions" | "discPositions"
  >
): HubLayout {
  const sides: readonly HubSide[] = ["left", "right"];
  return {
    viewBox: `0 0 ${CANVAS_WIDTH} ${height}`,
    connectorPaths: sides.flatMap((side) =>
      rows.map((row) => connectorPath(side, row))
    ),
    connectorEnds: sides.flatMap((side) =>
      rows.map(
        (row) =>
          [
            side === "left"
              ? DESTINATION_LEFT_EDGE
              : mirror(DESTINATION_LEFT_EDGE),
            row.destination,
          ] as const
      )
    ),
    ...classes,
  };
}

/*
 * Three a side on a 560 unit tall canvas: the outer connectors turn at the
 * same place, one going up and one down, and the middle runs straight.
 */
const THREE_A_SIDE = buildLayout(
  560,
  [
    { exit: 230, destination: 110, turn: 395 },
    { exit: 280, destination: 280, turn: 395 },
    { exit: 330, destination: 450, turn: 395 },
  ],
  {
    aspectClasses: "lg:aspect-[1200/560]",
    hubBoxClasses:
      "lg:absolute lg:left-[40.83%] lg:top-[30.36%] lg:size-auto lg:h-[39.29%] lg:w-[18.33%]",
    destinationPositions: [
      "lg:left-[2%] lg:top-[19.64%]",
      "lg:left-[2%] lg:top-1/2",
      "lg:left-[2%] lg:top-[80.36%]",
      "lg:left-[75%] lg:top-[19.64%]",
      "lg:left-[75%] lg:top-1/2",
      "lg:left-[75%] lg:top-[80.36%]",
    ],
    discPositions: [
      "lg:left-[20.83%] lg:top-[19.64%]",
      "lg:left-[20.83%] lg:top-1/2",
      "lg:left-[20.83%] lg:top-[80.36%]",
      "lg:left-[79.17%] lg:top-[19.64%]",
      "lg:left-[79.17%] lg:top-1/2",
      "lg:left-[79.17%] lg:top-[80.36%]",
    ],
  }
);

/*
 * Four a side on a 700 unit tall canvas. The connectors to the outer
 * destinations turn close to the hub and the inner ones further out, so no
 * two lines cross or share a run.
 */
const FOUR_A_SIDE = buildLayout(
  700,
  [
    { exit: 290, destination: 110, turn: 440 },
    { exit: 330, destination: 270, turn: 380 },
    { exit: 370, destination: 430, turn: 380 },
    { exit: 410, destination: 590, turn: 440 },
  ],
  {
    aspectClasses: "lg:aspect-[1200/700]",
    hubBoxClasses:
      "lg:absolute lg:left-[40.83%] lg:top-[34.29%] lg:size-auto lg:h-[31.43%] lg:w-[18.33%]",
    destinationPositions: [
      "lg:left-[2%] lg:top-[15.71%]",
      "lg:left-[2%] lg:top-[38.57%]",
      "lg:left-[2%] lg:top-[61.43%]",
      "lg:left-[2%] lg:top-[84.29%]",
      "lg:left-[75%] lg:top-[15.71%]",
      "lg:left-[75%] lg:top-[38.57%]",
      "lg:left-[75%] lg:top-[61.43%]",
      "lg:left-[75%] lg:top-[84.29%]",
    ],
    discPositions: [
      "lg:left-[20.83%] lg:top-[15.71%]",
      "lg:left-[20.83%] lg:top-[38.57%]",
      "lg:left-[20.83%] lg:top-[61.43%]",
      "lg:left-[20.83%] lg:top-[84.29%]",
      "lg:left-[79.17%] lg:top-[15.71%]",
      "lg:left-[79.17%] lg:top-[38.57%]",
      "lg:left-[79.17%] lg:top-[61.43%]",
      "lg:left-[79.17%] lg:top-[84.29%]",
    ],
  }
);

/** The wide-screen layout for a number of destinations: eight or six. */
export function hubLayoutFor(destinationCount: number): HubLayout {
  return destinationCount > 6 ? FOUR_A_SIDE : THREE_A_SIDE;
}
