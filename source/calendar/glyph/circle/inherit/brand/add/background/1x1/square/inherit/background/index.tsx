import type { SVGProps } from "react";

/**
 * `source/calendar/glyph/circle/inherit/brand/add/background/1x1/square/inherit/background/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <CalendarGlyphCircleInheritBrandAddBackground1x1SquareInheritBackground label="calendar" className={styles.image} />
 */
export function CalendarGlyphCircleInheritBrandAddBackground1x1SquareInheritBackground({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg
      viewBox="0 0 1080 1080"
      fillRule="evenodd"
      stroke="none"
      strokeWidth="0"
      style={{ fill: "light-dark(rgb(0 0 0), rgb(255 255 255))" }}
      {...named}
      {...properties}
    >
      <rect
        x="0"
        y="0"
        width="1080"
        height="1080"
        rx="0"
        ry="0"
        style={{ fill: "light-dark(rgb(255 255 255), rgb(0 0 0))" }}
      />
      <path
        d="M 2 4 L 3 4 A 2 2 0 0 1 5 6 L 5 9 L 11 9 L 11 6 A 2 2 0 0 1 13 4 L 19 4 A 2 2 0 0 1 21 6 L 21 9 L 27 9 L 27 6 A 2 2 0 0 1 29 4 L 30 4 A 2 2 0 0 1 32 6 L 32 30 A 2 2 0 0 1 30 32 L 2 32 A 2 2 0 0 1 0 30 L 0 6 A 2 2 0 0 1 2 4 Z M 3 11 L 29 11 L 29 29 L 3 29 Z M 8 0 A 2 2 0 0 1 10 2 L 10 6 A 2 2 0 0 1 8 8 A 2 2 0 0 1 6 6 L 6 2 A 2 2 0 0 1 8 0 Z M 24 0 A 2 2 0 0 1 26 2 L 26 6 A 2 2 0 0 1 24 8 A 2 2 0 0 1 22 6 L 22 2 A 2 2 0 0 1 24 0 Z M 20 18 L 22 18 A 2 2 0 0 1 24 20 L 24 22 A 2 2 0 0 1 22 24 L 20 24 A 2 2 0 0 1 18 22 L 18 20 A 2 2 0 0 1 20 18 Z"
        transform="translate(270 270) scale(16.875)"
      />
    </svg>
  );
}
