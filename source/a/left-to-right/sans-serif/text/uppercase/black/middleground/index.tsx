import type { SVGProps } from "react";

/**
 * `source/a/left-to-right/sans-serif/text/uppercase/black/middleground/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <ALeftToRightSansSerifTextUppercaseBlackMiddleground label="a" className={styles.image} />
 */
export function ALeftToRightSansSerifTextUppercaseBlackMiddleground({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 13.816 32" fill="rgb(161 161 161)" stroke="none" strokeWidth="0" {...named} {...properties}>
      <path d="M 0 24 L 2.068 24 L 3.63 19.556 L 10.186 19.556 L 11.748 24 L 13.816 24 L 8.184 8.38 L 5.632 8.38 Z M 4.268 17.708 L 6.908 10.03 L 9.548 17.708 Z" />
    </svg>
  );
}
