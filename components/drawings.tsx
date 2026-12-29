import { useEffect, useRef } from "react";

// Phones can freeze animated images, CSS animations and SVG <animate>, depending on their settings.
// So each frame is drawn from JavaScript, which none of those settings stop.

const pink = "#f46d7f";
const brown = "#72331d";

const cycle = 8000;
// The dash is as long as the line; a little more hides its round end too.
const hidden = 1.01;

type Timing = {
  /** Seconds before the first redraw; the line shows complete until then. */
  delay: number;
  /** Shares of the cycle at which the line is gone, and at which it is back. */
  erased: number;
  redrawn: number;
};

type LineProps = Timing & { d: string; color: string; width: number };

const ease = (x: number) => x * x * (3 - 2 * x);

/** 0 is the complete line. It leaves through one end and is drawn again from the other. */
function dashOffset(elapsed: number, { delay, erased, redrawn }: Timing) {
  const time = elapsed - delay * 1000;
  if (time < 0) return 0;
  const progress = (time % cycle) / cycle;
  if (progress < erased) return -hidden * ease(progress / erased);
  if (progress < redrawn) return hidden * (1 - ease((progress - erased) / (redrawn - erased)));
  return 0;
}

function Line({ d, color, width, delay, erased, redrawn }: LineProps) {
  const path = useRef<SVGPathElement>(null);

  useEffect(() => {
    const start = performance.now();
    let frame = requestAnimationFrame(function draw(now) {
      path.current?.setAttribute("stroke-dashoffset", dashOffset(now - start, { delay, erased, redrawn }).toFixed(4));
      frame = requestAnimationFrame(draw);
    });
    return () => cancelAnimationFrame(frame);
  }, [delay, erased, redrawn]);

  return (
    <path ref={path} d={d} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 2" />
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
