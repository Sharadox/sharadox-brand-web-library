import type { SVGProps } from "react";

/**
 * `source/calendar/glyph/rounded/inherit/brand/add/background/1x1/square/inherit/background/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <CalendarGlyphRoundedInheritBrandAddBackground1x1SquareInheritBackground label="calendar" className={styles.image} />
 */
export function CalendarGlyphRoundedInheritBrandAddBackground1x1SquareInheritBackground({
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
        d="M 1 4 L 4 4 A 1 1 0 0 1 5 5 L 5 9 L 11 9 L 11 5 A 1 1 0 0 1 12 4 L 20 4 A 1 1 0 0 1 21 5 L 21 9 L 27 9 L 27 5 A 1 1 0 0 1 28 4 L 31 4 A 1 1 0 0 1 32 5 L 32 31 A 1 1 0 0 1 31 32 L 1 32 A 1 1 0 0 1 0 31 L 0 5 A 1 1 0 0 1 1 4 Z M 3 11 L 29 11 L 29 29 L 3 29 Z M 7 0 L 9 0 A 1 1 0 0 1 10 1 L 10 7 A 1 1 0 0 1 9 8 L 7 8 A 1 1 0 0 1 6 7 L 6 1 A 1 1 0 0 1 7 0 Z M 23 0 L 25 0 A 1 1 0 0 1 26 1 L 26 7 A 1 1 0 0 1 25 8 L 23 8 A 1 1 0 0 1 22 7 L 22 1 A 1 1 0 0 1 23 0 Z M 19 18 L 23 18 A 1 1 0 0 1 24 19 L 24 23 A 1 1 0 0 1 23 24 L 19 24 A 1 1 0 0 1 18 23 L 18 19 A 1 1 0 0 1 19 18 Z"
        transform="translate(270 270) scale(16.875)"
      />
    </svg>
  );
}
