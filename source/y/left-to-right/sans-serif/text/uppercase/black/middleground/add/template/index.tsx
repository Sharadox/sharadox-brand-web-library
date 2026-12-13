import type { SVGProps } from "react";

/**
 * `source/y/left-to-right/sans-serif/text/uppercase/black/middleground/add/template/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <YLeftToRightSansSerifTextUppercaseBlackMiddlegroundAddTemplate label="y" className={styles.image} />
 */
export function YLeftToRightSansSerifTextUppercaseBlackMiddlegroundAddTemplate({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 12.936 32" {...named} {...properties}>
      <path
        d="M 5.522 24 L 7.414 24 L 7.414 17.62 L 12.936 8.38 L 10.692 8.38 L 6.468 15.684 L 2.244 8.38 L 0 8.38 L 5.522 17.62 Z"
        fill="rgb(161 161 161)"
        stroke="none"
        strokeWidth="0"
      />
      <g fill="none" stroke="rgb(0 255 255)" strokeWidth="0.05">
        <g>
          <line x1="0" y1="24" x2="12.936" y2="24" />
          <line x1="0" y1="16" x2="12.936" y2="16" />
          <line x1="0" y1="8" x2="12.936" y2="8" />
        </g>
        <rect x="0" y="0" width="12.936" height="32" rx="0" ry="0" />
      </g>
    </svg>
  );
}
