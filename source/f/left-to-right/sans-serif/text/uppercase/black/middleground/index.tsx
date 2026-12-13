import type { SVGProps } from "react";

/**
 * `source/f/left-to-right/sans-serif/text/uppercase/black/middleground/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <FLeftToRightSansSerifTextUppercaseBlackMiddleground label="f" className={styles.image} />
 */
export function FLeftToRightSansSerifTextUppercaseBlackMiddleground({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 9.812 32" fill="rgb(161 161 161)" stroke="none" strokeWidth="0" {...named} {...properties}>
      <path d="M 0 24 L 1.892 24 L 1.892 17.268 L 9.416 17.268 L 9.416 15.464 L 1.892 15.464 L 1.892 10.228 L 9.812 10.228 L 9.812 8.38 L 0 8.38 Z" />
    </svg>
  );
}
