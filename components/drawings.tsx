// The line drawings live in the page, not in <img> files: phones freeze an animated image
// once it scrolls out of view. They move with SVG's own <animate>, so no CSS is needed.

const pink = "#f46d7f";
const brown = "#72331d";

type LineProps = {
  d: string;
  color: string;
  width: number;
  /** Seconds before the first redraw; the line shows complete until then. */
  delay: number;
  /** Shares of the 8s cycle at which the line is gone, and at which it is back. */
  erased: number;
  redrawn: number;
};

function Line({ d, color, width, delay, erased, redrawn }: LineProps) {
  return (
    <path d={d} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 2">
      <animate
        attributeName="stroke-dashoffset"
        // Erase, jump to the other end while invisible, draw again, rest.
        values="0;-1.01;1.01;0;0"
        keyTimes={`0;${erased};${erased + 0.0001};${redrawn};1`}
        calcMode="spline"
        keySplines="0.42 0 0.58 1;0 0 1 1;0.42 0 0.58 1;0 0 1 1"
        dur="8s"
        begin={`${delay}s`}
        repeatCount="indefinite"
      />
    </path>
  );
}

// One part at a time, so the house never disappears.
const houseParts = [
  { d: "M5 45L50 8L95 45", color: pink },
  { d: "M70 24V13H81V34", color: pink },
  { d: "M17 41V84H50", color: brown },
  { d: "M83 41V84H50", color: brown },
];

export function HouseDrawing() {
  return (
    <svg data-drawing="house" viewBox="0 0 100 90" width={260} height={234} aria-hidden="true">
      {houseParts.map((part, index) => (
        <Line key={part.d} {...part} width={1.6} delay={index * 2} erased={0.11} redrawn={0.24} />
      ))}
    </svg>
  );
}

// The outer heart redraws first, then the inner one.
const outerHeart = { width: 1.9, delay: 0 };
const innerHeart = { width: 1.2, delay: 4 };
const heartParts = [
  { d: "M50 88C46 85 7 61 7 32C7 17 17 8 30 8C39 8 46 13 50 22", color: pink, ...outerHeart },
  { d: "M50 88C54 85 93 61 93 32C93 17 83 8 70 8C61 8 54 13 50 22", color: brown, ...outerHeart },
  { d: "M50 79C47 77 16 57 16 33C16 23 22 17 31 17C39 17 46 22 50 31", color: pink, ...innerHeart },
  { d: "M50 79C53 77 84 57 84 33C84 23 78 17 69 17C61 17 54 22 50 31", color: brown, ...innerHeart },
];

/** `beside` keeps a 310px box with the heart against its right edge; otherwise it is cropped tight. */
export function HeartDrawing({ beside }: { beside?: boolean }) {
  return (
    <svg data-drawing="heart" viewBox={beside ? "-26 -18 120 115" : "6 6 88 84"} width={beside ? 310 : 200} height={beside ? 297 : 191} aria-hidden="true">
      {heartParts.map((part) => (
        <Line key={part.d} {...part} erased={0.2} redrawn={0.45} />
      ))}
    </svg>
  );
}
