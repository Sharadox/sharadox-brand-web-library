import type { SVGProps } from "react";

/**
 * `source/w/left-to-right/sans-serif/text/uppercase/black/middleground/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <WLeftToRightSansSerifTextUppercaseBlackMiddleground label="w" className={styles.image} />
 */
export function WLeftToRightSansSerifTextUppercaseBlackMiddleground({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 19.118 32" fill="rgb(161 161 161)" stroke="none" strokeWidth="0" {...named} {...properties}>
      <path d="M 4.114 24 L 6.468 24 L 9.548 11.9 L 12.628 24 L 15.004 24 L 19.118 8.38 L 17.028 8.38 L 13.838 21.404 L 10.626 8.38 L 8.47 8.38 L 5.28 21.404 L 2.068 8.38 L 0 8.38 Z" />
    </svg>
  );
}
