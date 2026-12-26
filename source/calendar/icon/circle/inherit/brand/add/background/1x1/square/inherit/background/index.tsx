import type { SVGProps } from "react";

/**
 * `source/calendar/icon/circle/inherit/brand/add/background/1x1/square/inherit/background/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <CalendarIconCircleInheritBrandAddBackground1x1SquareInheritBackground label="calendar" className={styles.image} />
 */
export function CalendarIconCircleInheritBrandAddBackground1x1SquareInheritBackground({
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
        d="M 2 4 L 3 4 A 2 2 0 0 1 5 6 L 5 9 L 11 9 L 11 6 A 2 2 0 0 1 13 4 L 19 4 A 2 2 0 0 1 21 6 L 21 9 L 27 9 L 27 6 A 2 2 0 0 1 29 4 L 30 4 A 2 2 0 0 1 32 6 L 32 30 A 2 2 0 0 1 30 32 L 2 32 A 2 2 0 0 1 0 30 L 0 6 A 2 2 0 0 1 2 4 Z M 3 11 L 29 11 L 29 29 L 3 29 Z M 8 0 A 2 2 0 0 1 10 2 L 10 6 A 2 2 0 0 1 8 8 A 2 2 0 0 1 6 6 L 6 2 A 2 2 0 0 1 8 0 Z M 24 0 A 2 2 0 0 1 26 2 L 26 6 A 2 2 0 0 1 24 8 A 2 2 0 0 1 22 6 L 22 2 A 2 2 0 0 1 24 0 Z M 8.999893182772 12 L 23.039389816203 12 A 0.960610183797 0.960610183797 0 0 1 24 12.960610183797 A 0.960610183797 0.960610183797 0 0 1 23.649909081366 13.702255754188 L 16.775390625 19.361328125 L 23.707138067228 26.293075567228 A 0.999893182772 0.999893182772 0 0 1 24 27.000106817228 A 0.999893182772 0.999893182772 0 0 1 23.000106817228 28 L 8.960610183797 28 A 0.960610183797 0.960610183797 0 0 1 8 27.039389816203 A 0.960610183797 0.960610183797 0 0 1 8.350090918634 26.297744245812 L 15.224609375 20.638671875 L 8.292861932772 13.706924432772 A 0.999893182772 0.999893182772 0 0 1 8 12.999893182772 A 0.999893182772 0.999893182772 0 0 1 8.999893182772 12 Z M 11.4140625 14 L 20.939453125 14 L 16.638671875 19.224609375 Z M 15.361328125 20.775390625 L 20.5859375 26 L 11.060546875 26 Z"
        transform="translate(270 270) scale(16.875)"
      />
    </svg>
  );
}
