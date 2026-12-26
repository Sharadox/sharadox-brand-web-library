import type { SVGProps } from "react";

/**
 * `source/background/16x9/square/white/background/add/template/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <Background16x9SquareWhiteBackgroundAddTemplate label="background" className={styles.image} />
 */
export function Background16x9SquareWhiteBackgroundAddTemplate({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 1920 1080" {...named} {...properties}>
      <rect
        x="0"
        y="0"
        width="1920"
        height="1080"
        rx="0"
        ry="0"
        fill="rgb(255 255 255)"
        stroke="none"
        strokeWidth="0"
      />
      <rect
        x="0"
        y="0"
        width="1920"
        height="1080"
        rx="0"
        ry="0"
        fill="none"
        stroke="rgb(0 255 255)"
        strokeWidth="1.6875"
      />
    </svg>
  );
}
