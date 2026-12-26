import type { SVGProps } from "react";

/**
 * `source/credentials/glyph/rounded/inherit/brand/add/background/1x1/square/inherit/background/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <CredentialsGlyphRoundedInheritBrandAddBackground1x1SquareInheritBackground label="credentials" className={styles.image} />
 */
export function CredentialsGlyphRoundedInheritBrandAddBackground1x1SquareInheritBackground({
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
        d="M 4 13 L 9 13 L 9 1 A 1 1 0 0 1 10 0 L 22 0 A 1 1 0 0 1 23 1 L 23 13 L 28 13 A 1 1 0 0 1 29 14 L 29 31 A 1 1 0 0 1 28 32 L 4 32 A 1 1 0 0 1 3 31 L 3 14 A 1 1 0 0 1 4 13 Z M 13 4 L 19 4 L 19 13 L 13 13 Z M 6 16 L 26 16 L 26 29 L 6 29 Z M 15 19 L 17 19 A 1 1 0 0 1 18 20 L 18 25 A 1 1 0 0 1 17 26 L 15 26 A 1 1 0 0 1 14 25 L 14 20 A 1 1 0 0 1 15 19 Z"
        transform="translate(270 270) scale(16.875)"
      />
    </svg>
  );
}
