import type { SVGProps } from "react";

/**
 * `source/y/left-to-right/sans-serif/text/uppercase/black/middleground/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <YLeftToRightSansSerifTextUppercaseBlackMiddleground label="y" className={styles.image} />
 */
export function YLeftToRightSansSerifTextUppercaseBlackMiddleground({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 12.936 32" fill="rgb(161 161 161)" stroke="none" strokeWidth="0" {...named} {...properties}>
      <path d="M 5.522 24 L 7.414 24 L 7.414 17.62 L 12.936 8.38 L 10.692 8.38 L 6.468 15.684 L 2.244 8.38 L 0 8.38 L 5.522 17.62 Z" />
    </svg>
  );
}
