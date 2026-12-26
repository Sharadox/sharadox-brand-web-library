import type { SVGProps } from "react";

/**
 * `source/background/square/black/background/template/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <BackgroundSquareBlackBackgroundTemplate label="background" className={styles.image} />
 */
export function BackgroundSquareBlackBackgroundTemplate({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 64 64" fill="none" stroke="rgb(0 255 255)" strokeWidth="0.05" {...named} {...properties}>
      <circle cx="32" cy="32" r="24" />
      <rect x="0" y="0" width="64" height="64" rx="0" ry="0" />
    </svg>
  );
}
