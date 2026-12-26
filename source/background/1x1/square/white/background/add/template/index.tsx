import type { SVGProps } from "react";

/**
 * `source/background/1x1/square/white/background/add/template/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <Background1x1SquareWhiteBackgroundAddTemplate label="background" className={styles.image} />
 */
export function Background1x1SquareWhiteBackgroundAddTemplate({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 1080 1080" {...named} {...properties}>
      <rect
        x="0"
        y="0"
        width="1080"
        height="1080"
        rx="0"
        ry="0"
        fill="rgb(255 255 255)"
        stroke="none"
        strokeWidth="0"
      />
      <g fill="none" stroke="rgb(0 255 255)" strokeWidth="1.6875">
        <circle cx="540" cy="540" r="405" />
        <rect x="0" y="0" width="1080" height="1080" rx="0" ry="0" />
      </g>
    </svg>
  );
}
