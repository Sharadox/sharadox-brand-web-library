import type { SVGProps } from "react";

/**
 * `source/d/left-to-right/sans-serif/text/uppercase/black/middleground/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <DLeftToRightSansSerifTextUppercaseBlackMiddleground label="d" className={styles.image} />
 */
export function DLeftToRightSansSerifTextUppercaseBlackMiddleground({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 12.342 32" fill="rgb(161 161 161)" stroke="none" strokeWidth="0" {...named} {...properties}>
      <path d="M 0 24 L 4.972 24 C 9.702 24 12.342 21.206 12.342 16.212 C 12.342 11.196 9.636 8.38 4.84 8.38 L 0 8.38 Z M 1.892 22.152 L 1.892 10.228 L 4.84 10.228 C 8.514 10.228 10.362 12.208 10.362 16.212 C 10.362 20.172 8.514 22.152 4.84 22.152 Z" />
    </svg>
  );
}
