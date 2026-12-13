import type { SVGProps } from "react";

/**
 * `source/t/left-to-right/sans-serif/text/uppercase/black/middleground/add/template/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <TLeftToRightSansSerifTextUppercaseBlackMiddlegroundAddTemplate label="t" className={styles.image} />
 */
export function TLeftToRightSansSerifTextUppercaseBlackMiddlegroundAddTemplate({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 11.616 32" {...named} {...properties}>
      <path
        d="M 4.862 24 L 6.754 24 L 6.754 10.228 L 11.616 10.228 L 11.616 8.38 L 0 8.38 L 0 10.228 L 4.862 10.228 Z"
        fill="rgb(161 161 161)"
        stroke="none"
        strokeWidth="0"
      />
      <g fill="none" stroke="rgb(0 255 255)" strokeWidth="0.05">
        <g>
          <line x1="0" y1="24" x2="11.616" y2="24" />
          <line x1="0" y1="16" x2="11.616" y2="16" />
          <line x1="0" y1="8" x2="11.616" y2="8" />
        </g>
        <rect x="0" y="0" width="11.616" height="32" rx="0" ry="0" />
      </g>
    </svg>
  );
}
