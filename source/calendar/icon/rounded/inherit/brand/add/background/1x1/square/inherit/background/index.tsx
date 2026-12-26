import type { SVGProps } from "react";

/**
 * `source/calendar/icon/rounded/inherit/brand/add/background/1x1/square/inherit/background/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <CalendarIconRoundedInheritBrandAddBackground1x1SquareInheritBackground label="calendar" className={styles.image} />
 */
export function CalendarIconRoundedInheritBrandAddBackground1x1SquareInheritBackground({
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
        d="M 1 4 L 4 4 A 1 1 0 0 1 5 5 L 5 9 L 11 9 L 11 5 A 1 1 0 0 1 12 4 L 20 4 A 1 1 0 0 1 21 5 L 21 9 L 27 9 L 27 5 A 1 1 0 0 1 28 4 L 31 4 A 1 1 0 0 1 32 5 L 32 31 A 1 1 0 0 1 31 32 L 1 32 A 1 1 0 0 1 0 31 L 0 5 A 1 1 0 0 1 1 4 Z M 3 11 L 29 11 L 29 29 L 3 29 Z M 7 0 L 9 0 A 1 1 0 0 1 10 1 L 10 7 A 1 1 0 0 1 9 8 L 7 8 A 1 1 0 0 1 6 7 L 6 1 A 1 1 0 0 1 7 0 Z M 23 0 L 25 0 A 1 1 0 0 1 26 1 L 26 7 A 1 1 0 0 1 25 8 L 23 8 A 1 1 0 0 1 22 7 L 22 1 A 1 1 0 0 1 23 0 Z M 8.999893182772 12 L 23.039389816203 12 A 0.960610183797 0.960610183797 0 0 1 24 12.960610183797 A 0.960610183797 0.960610183797 0 0 1 23.649909081366 13.702255754188 L 16.775390625 19.361328125 L 23.707138067228 26.293075567228 A 0.999893182772 0.999893182772 0 0 1 24 27.000106817228 A 0.999893182772 0.999893182772 0 0 1 23.000106817228 28 L 8.960610183797 28 A 0.960610183797 0.960610183797 0 0 1 8 27.039389816203 A 0.960610183797 0.960610183797 0 0 1 8.350090918634 26.297744245812 L 15.224609375 20.638671875 L 8.292861932772 13.706924432772 A 0.999893182772 0.999893182772 0 0 1 8 12.999893182772 A 0.999893182772 0.999893182772 0 0 1 8.999893182772 12 Z M 11.4140625 14 L 20.939453125 14 L 16.638671875 19.224609375 Z M 15.361328125 20.775390625 L 20.5859375 26 L 11.060546875 26 Z"
        transform="translate(270 270) scale(16.875)"
      />
    </svg>
  );
}
