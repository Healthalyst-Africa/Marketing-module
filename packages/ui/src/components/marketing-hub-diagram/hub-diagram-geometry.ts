/**
 * Geometry of the hub diagram's wide-screen canvas, shared by the
 * server-rendered diagram and its client motion layer. There are two
 * layouts: three destinations a side (six in all) and four a side (eight).
 * Each comes in two forms: pill destinations, which start 300 units in from
 * the canvas's edges, and round disc destinations, whose connectors run
 * almost to the edges so the diagram fills its container. The canvas is 1200
 * units wide; the hub sits in the middle.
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
}

/**
 * How the destinations are drawn: pill cards, round discs with the title
 * below, or round discs with the title beside (the About page's diagram).
 */
export type HubNodeStyle = "pill" | "disc" | "beside";

const CANVAS_WIDTH = 1200;
/** Where connectors leave the hub's left edge. */
const HUB_LEFT_EDGE = 490;
/**
 * Where connectors meet the left-hand destinations. A pill's left edge sits
 * at 2% and its right edge at 300. A disc is 110 units across with its centre
 * 65 units in, leaving room for the centred title below it, so its inner
 * edge is at 120.
 */
const DESTINATION_LEFT_EDGES = { pill: 300, disc: 120 } as const;

/*
 * The "beside" canvas is 1020 units wide: discs 76 across at the left edge and
 * at 815, each with its title to its right. Left connectors start just after
 * the title (230); right connectors end at the disc (815).
 */
const BESIDE_CANVAS_WIDTH = 1020;
const BESIDE_HUB_LEFT_EDGE = 420;
const BESIDE_LEFT_END = 230;
const BESIDE_RIGHT_END = 815;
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
function connectorPath(
  side: HubSide,
  row: HubRow,
  destinationLeftEdge: number,
  canvas: { width: number; hubLeftEdge: number } = {
    width: CANVAS_WIDTH,
    hubLeftEdge: HUB_LEFT_EDGE,
  }
) {
  const place =
    side === "left"
      ? (distance: number) => distance
      : (distance: number) => canvas.width - distance;
  const outward = side === "left" ? -1 : 1;
  const hubEdge = place(canvas.hubLeftEdge);
  const destinationEdge = place(destinationLeftEdge);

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
  nodeStyle: "pill" | "disc",
  classes: Pick<
    HubLayout,
    "aspectClasses" | "hubBoxClasses" | "destinationPositions"
  >
): HubLayout {
  const sides: readonly HubSide[] = ["left", "right"];
  const destinationLeftEdge = DESTINATION_LEFT_EDGES[nodeStyle];
  return {
    viewBox: `0 0 ${CANVAS_WIDTH} ${height}`,
    connectorPaths: sides.flatMap((side) =>
      rows.map((row) => connectorPath(side, row, destinationLeftEdge))
    ),
    connectorEnds: sides.flatMap((side) =>
      rows.map(
        (row) =>
          [
            side === "left" ? destinationLeftEdge : mirror(destinationLeftEdge),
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
const THREE_A_SIDE_ROWS: readonly HubRow[] = [
  { exit: 230, destination: 110, turn: 395 },
  { exit: 280, destination: 280, turn: 395 },
  { exit: 330, destination: 450, turn: 395 },
];
const THREE_A_SIDE_CLASSES = {
  aspectClasses: "lg:aspect-[1200/560]",
  hubBoxClasses:
    "lg:absolute lg:left-[40.83%] lg:top-[30.36%] lg:size-auto lg:h-[39.29%] lg:w-[18.33%]",
} as const;

/*
 * Four a side on a 700 unit tall canvas. The connectors to the outer
 * destinations turn close to the hub and the inner ones further out, so no
 * two lines cross or share a run.
 */
const FOUR_A_SIDE_ROWS: readonly HubRow[] = [
  { exit: 290, destination: 110, turn: 440 },
  { exit: 330, destination: 270, turn: 380 },
  { exit: 370, destination: 430, turn: 380 },
  { exit: 410, destination: 590, turn: 440 },
];
const FOUR_A_SIDE_CLASSES = {
  aspectClasses: "lg:aspect-[1200/700]",
  hubBoxClasses:
    "lg:absolute lg:left-[40.83%] lg:top-[34.29%] lg:size-auto lg:h-[31.43%] lg:w-[18.33%]",
} as const;

/*
 * Four a side with the titles beside the discs, on a 360 unit tall canvas.
 * Each connector runs from its destination to a point on the hub's edge, the
 * outer rows turning further out than the inner ones.
 */
const BESIDE_ROWS: readonly HubRow[] = [
  { exit: 139, destination: 38, turn: 357 },
  { exit: 166, destination: 130, turn: 327 },
  { exit: 191, destination: 222, turn: 327 },
  { exit: 223, destination: 314, turn: 357 },
];
const BESIDE_LAYOUT: HubLayout = {
  viewBox: `0 0 ${BESIDE_CANVAS_WIDTH} 360`,
  aspectClasses: "lg:aspect-[1020/360]",
  connectorPaths: (["left", "right"] as const).flatMap((side) =>
    BESIDE_ROWS.map((row) =>
      connectorPath(
        side,
        row,
        side === "left"
          ? BESIDE_LEFT_END
          : BESIDE_CANVAS_WIDTH - BESIDE_RIGHT_END,
        { width: BESIDE_CANVAS_WIDTH, hubLeftEdge: BESIDE_HUB_LEFT_EDGE }
      )
    )
  ),
  connectorEnds: (["left", "right"] as const).flatMap((side) =>
    BESIDE_ROWS.map(
      (row) =>
        [
          side === "left" ? BESIDE_LEFT_END : BESIDE_RIGHT_END,
          row.destination,
        ] as const
    )
  ),
  hubBoxClasses:
    "lg:absolute lg:left-[42.6%] lg:top-[31.7%] lg:size-auto lg:h-[37.5%] lg:w-[13.2%]",
  destinationPositions: [
    "lg:left-0 lg:top-[10.56%]",
    "lg:left-0 lg:top-[36.11%]",
    "lg:left-0 lg:top-[61.67%]",
    "lg:left-0 lg:top-[87.22%]",
    "lg:left-[79.9%] lg:top-[10.56%]",
    "lg:left-[79.9%] lg:top-[36.11%]",
    "lg:left-[79.9%] lg:top-[61.67%]",
    "lg:left-[79.9%] lg:top-[87.22%]",
  ],
};

/*
 * Pills are placed by their left edge; discs by their centre (the list item
 * is shifted back by half its width and height).
 */
const LAYOUTS = {
  pill: {
    three: buildLayout(560, THREE_A_SIDE_ROWS, "pill", {
      ...THREE_A_SIDE_CLASSES,
      destinationPositions: [
        "lg:left-[2%] lg:top-[19.64%]",
        "lg:left-[2%] lg:top-1/2",
        "lg:left-[2%] lg:top-[80.36%]",
        "lg:left-[75%] lg:top-[19.64%]",
        "lg:left-[75%] lg:top-1/2",
        "lg:left-[75%] lg:top-[80.36%]",
      ],
    }),
    four: buildLayout(700, FOUR_A_SIDE_ROWS, "pill", {
      ...FOUR_A_SIDE_CLASSES,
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
    }),
  },
  disc: {
    three: buildLayout(560, THREE_A_SIDE_ROWS, "disc", {
      ...THREE_A_SIDE_CLASSES,
      destinationPositions: [
        "lg:left-[5.42%] lg:top-[19.64%]",
        "lg:left-[5.42%] lg:top-1/2",
        "lg:left-[5.42%] lg:top-[80.36%]",
        "lg:left-[94.58%] lg:top-[19.64%]",
        "lg:left-[94.58%] lg:top-1/2",
        "lg:left-[94.58%] lg:top-[80.36%]",
      ],
    }),
    four: buildLayout(700, FOUR_A_SIDE_ROWS, "disc", {
      ...FOUR_A_SIDE_CLASSES,
      destinationPositions: [
        "lg:left-[5.42%] lg:top-[15.71%]",
        "lg:left-[5.42%] lg:top-[38.57%]",
        "lg:left-[5.42%] lg:top-[61.43%]",
        "lg:left-[5.42%] lg:top-[84.29%]",
        "lg:left-[94.58%] lg:top-[15.71%]",
        "lg:left-[94.58%] lg:top-[38.57%]",
        "lg:left-[94.58%] lg:top-[61.43%]",
        "lg:left-[94.58%] lg:top-[84.29%]",
      ],
    }),
  },
} as const;

/**
 * The wide-screen layout for a number of destinations (eight or six) drawn
 * in a node style.
 */
export function hubLayoutFor(
  destinationCount: number,
  nodeStyle: HubNodeStyle
): HubLayout {
  if (nodeStyle === "beside") {
    return BESIDE_LAYOUT;
  }
  return LAYOUTS[nodeStyle][destinationCount > 6 ? "four" : "three"];
}
