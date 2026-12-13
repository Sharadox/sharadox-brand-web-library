import type { SVGProps } from "react";

/**
 * `source/h/left-to-right/sans-serif/text/uppercase/black/middleground/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <HLeftToRightSansSerifTextUppercaseBlackMiddleground label="h" className={styles.image} />
 */
export function HLeftToRightSansSerifTextUppercaseBlackMiddleground({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 11.638 32" fill="rgb(161 161 161)" stroke="none" strokeWidth="0" {...named} {...properties}>
      <path d="M 0 24 L 1.892 24 L 1.892 17.07 L 9.746 17.07 L 9.746 24 L 11.638 24 L 11.638 8.38 L 9.746 8.38 L 9.746 15.222 L 1.892 15.222 L 1.892 8.38 L 0 8.38 Z" />
    </svg>
  );
}
