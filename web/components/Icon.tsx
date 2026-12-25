/**
 * @see https://lucide.dev/icons
 * @see https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/d
 */

/** Paths of the Lucide icons on a square with a side of 24 units. */
const ICONS = {
  busy: "M21 12a9 9 0 1 1-6.219-8.56",
  error: "M2 12a10 10 0 1 0 20 0a10 10 0 1 0-20 0M12 8v4M12 16h.01",
  general:
    "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2M8 7a4 4 0 1 0 8 0a4 4 0 1 0-8 0",
  panel:
    "M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM9 3v18",
  security:
    "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1zM9 12l2 2 4-4",
  success: "M2 12a10 10 0 1 0 20 0a10 10 0 1 0-20 0M9 12l2 2 4-4",
  switch: "m7 15 5 5 5-5M7 9l5-5 5 5",
} as const;

/** Name of an icon. */
export type IconName = keyof typeof ICONS;

/** Decorative line icon in the color of the text. The class sets its size. */
export function Icon({
  name,
  className,
}: {
  name: IconName;
  className: string;
}) {
  return (
    <svg
      aria-hidden="true"
      className={`shrink-0 fill-none stroke-current stroke-2 ${className}`}
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
    >
      <path d={ICONS[name]} />
    </svg>
  );
}
