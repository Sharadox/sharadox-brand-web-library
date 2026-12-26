import type { SVGProps } from "react";

/**
 * `source/calendar/icon/square/inherit/brand/add/background/1x1/square/inherit/background/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <CalendarIconSquareInheritBrandAddBackground1x1SquareInheritBackground label="calendar" className={styles.image} />
 */
export function CalendarIconSquareInheritBrandAddBackground1x1SquareInheritBackground({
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
        d="M 0 4 L 5 4 L 5 9 L 11 9 L 11 4 L 21 4 L 21 9 L 27 9 L 27 4 L 32 4 L 32 32 L 0 32 Z M 3 11 L 29 11 L 29 29 L 3 29 Z M 6 0 L 10 0 L 10 8 L 6 8 Z M 22 0 L 26 0 L 26 8 L 22 8 Z M 8 12 L 24 12 L 24 13.4140625 L 16.775390625 19.361328125 L 24 26.5859375 L 24 28 L 8 28 L 8 26.5859375 L 15.224609375 20.638671875 L 8 13.4140625 Z M 11.4140625 14 L 20.939453125 14 L 16.638671875 19.224609375 Z M 15.361328125 20.775390625 L 20.5859375 26 L 11.060546875 26 Z"
        transform="translate(270 270) scale(16.875)"
      />
    </svg>
  );
}
