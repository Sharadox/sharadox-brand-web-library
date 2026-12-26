import type { SVGProps } from "react";

/**
 * `source/credentials/glyph/circle/inherit/brand/add/background/1x1/square/inherit/background/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <CredentialsGlyphCircleInheritBrandAddBackground1x1SquareInheritBackground label="credentials" className={styles.image} />
 */
export function CredentialsGlyphCircleInheritBrandAddBackground1x1SquareInheritBackground({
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
        d="M 5 13 L 9 13 L 9 2 A 2 2 0 0 1 11 0 L 21 0 A 2 2 0 0 1 23 2 L 23 13 L 27 13 A 2 2 0 0 1 29 15 L 29 30 A 2 2 0 0 1 27 32 L 5 32 A 2 2 0 0 1 3 30 L 3 15 A 2 2 0 0 1 5 13 Z M 13 4 L 19 4 L 19 13 L 13 13 Z M 6 16 L 26 16 L 26 29 L 6 29 Z M 16 19 A 2 2 0 0 1 18 21 L 18 24 A 2 2 0 0 1 16 26 A 2 2 0 0 1 14 24 L 14 21 A 2 2 0 0 1 16 19 Z"
        transform="translate(270 270) scale(16.875)"
      />
    </svg>
  );
}
