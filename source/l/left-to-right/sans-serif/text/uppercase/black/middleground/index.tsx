import type { SVGProps } from "react";

/**
 * `source/l/left-to-right/sans-serif/text/uppercase/black/middleground/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <LLeftToRightSansSerifTextUppercaseBlackMiddleground label="l" className={styles.image} />
 */
export function LLeftToRightSansSerifTextUppercaseBlackMiddleground({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 9.702 32" fill="rgb(161 161 161)" stroke="none" strokeWidth="0" {...named} {...properties}>
      <path d="M 0 24 L 9.702 24 L 9.702 22.152 L 1.892 22.152 L 1.892 8.38 L 0 8.38 Z" />
    </svg>
  );
}
