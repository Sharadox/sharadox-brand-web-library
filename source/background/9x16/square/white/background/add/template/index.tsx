import type { SVGProps } from "react";

/**
 * `source/background/9x16/square/white/background/add/template/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <Background9x16SquareWhiteBackgroundAddTemplate label="background" className={styles.image} />
 */
export function Background9x16SquareWhiteBackgroundAddTemplate({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 1080 1920" {...named} {...properties}>
      <rect
        x="0"
        y="0"
        width="1080"
        height="1920"
        rx="0"
        ry="0"
        fill="rgb(255 255 255)"
        stroke="none"
        strokeWidth="0"
      />
      <rect
        x="0"
        y="0"
        width="1080"
        height="1920"
        rx="0"
        ry="0"
        fill="none"
        stroke="rgb(0 255 255)"
        strokeWidth="1.6875"
      />
    </svg>
  );
}
