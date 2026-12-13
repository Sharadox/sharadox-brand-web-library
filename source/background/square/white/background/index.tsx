import type { SVGProps } from "react";

/**
 * `source/background/square/white/background/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <BackgroundSquareWhiteBackground label="background" className={styles.image} />
 */
export function BackgroundSquareWhiteBackground({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 64 64" fill="rgb(255 255 255)" stroke="none" strokeWidth="0" {...named} {...properties}>
      <rect x="0" y="0" width="64" height="64" rx="0" ry="0" />
    </svg>
  );
}
