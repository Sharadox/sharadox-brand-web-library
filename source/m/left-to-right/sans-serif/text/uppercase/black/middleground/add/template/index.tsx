import type { SVGProps } from "react";

/**
 * `source/m/left-to-right/sans-serif/text/uppercase/black/middleground/add/template/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <MLeftToRightSansSerifTextUppercaseBlackMiddlegroundAddTemplate label="m" className={styles.image} />
 */
export function MLeftToRightSansSerifTextUppercaseBlackMiddlegroundAddTemplate({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 15.246 32" {...named} {...properties}>
      <path
        d="M 0 24 L 1.892 24 L 1.892 11.9 L 6.358 24 L 8.888 24 L 13.354 11.9 L 13.354 24 L 15.246 24 L 15.246 8.38 L 12.606 8.38 L 7.634 21.932 L 2.64 8.38 L 0 8.38 Z"
        fill="rgb(161 161 161)"
        stroke="none"
        strokeWidth="0"
      />
      <g fill="none" stroke="rgb(0 255 255)" strokeWidth="0.05">
        <g>
          <line x1="0" y1="24" x2="15.246" y2="24" />
          <line x1="0" y1="16" x2="15.246" y2="16" />
          <line x1="0" y1="8" x2="15.246" y2="8" />
        </g>
        <rect x="0" y="0" width="15.246" height="32" rx="0" ry="0" />
      </g>
    </svg>
  );
}
