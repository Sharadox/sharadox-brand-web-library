import type { SVGProps } from "react";

/**
 * `source/credentials/glyph/square/inherit/brand/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <CredentialsGlyphSquareInheritBrand label="credentials" className={styles.image} />
 */
export function CredentialsGlyphSquareInheritBrand({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg
      viewBox="0 0 32 32"
      fillRule="evenodd"
      stroke="none"
      strokeWidth="0"
      style={{ fill: "light-dark(rgb(0 0 0), rgb(255 255 255))" }}
      {...named}
      {...properties}
    >
      <path d="M 3 13 L 9 13 L 9 0 L 23 0 L 23 13 L 29 13 L 29 32 L 3 32 Z M 13 4 L 19 4 L 19 13 L 13 13 Z M 6 16 L 26 16 L 26 29 L 6 29 Z M 14 19 L 18 19 L 18 26 L 14 26 Z" />
    </svg>
  );
}
