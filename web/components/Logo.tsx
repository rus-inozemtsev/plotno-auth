/**
 * @see https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/rect
 */

/** Distance from the center of the mark to its outermost thread, in cells. */
const radius = 3;

/** Length of a visible thread segment, in cells. */
const length = 1.24;

/** Width of a thread, in cells. */
const width = 0.62;

const offsets = Array.from({ length: 2 * radius + 1 }, (_, i) => i - radius);

/** Cells of the mark. The thread direction alternates between adjacent cells. */
const threads = offsets.flatMap((y) =>
  offsets
    .filter((x) => Math.abs(x) + Math.abs(y) <= radius)
    .map((x) => ({ isWeft: (x + y) % 2 === 0, x, y })),
);

/** Mark of the studio: a diamond of interlaced threads. */
export function Logo() {
  return (
    <svg aria-hidden="true" className="size-8" viewBox="-3.7 -3.7 7.4 7.4">
      {threads.map(({ isWeft, x, y }) => {
        const w = isWeft ? length : width;
        const h = isWeft ? width : length;
        return (
          <rect
            className={isWeft ? "fill-red-700" : "fill-foreground"}
            height={h}
            key={`${x}:${y}`}
            width={w}
            x={x - w / 2}
            y={y - h / 2}
          />
        );
      })}
    </svg>
  );
}
