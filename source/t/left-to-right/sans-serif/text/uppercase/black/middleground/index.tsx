import type { SVGProps } from "react";

/**
 * `source/t/left-to-right/sans-serif/text/uppercase/black/middleground/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <TLeftToRightSansSerifTextUppercaseBlackMiddleground label="t" className={styles.image} />
 */
export function TLeftToRightSansSerifTextUppercaseBlackMiddleground({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 11.616 32" fill="rgb(161 161 161)" stroke="none" strokeWidth="0" {...named} {...properties}>
      <path d="M 4.862 24 L 6.754 24 L 6.754 10.228 L 11.616 10.228 L 11.616 8.38 L 0 8.38 L 0 10.228 L 4.862 10.228 Z" />
    </svg>
  );
}
