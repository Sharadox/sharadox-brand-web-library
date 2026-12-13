import type { SVGProps } from "react";

/**
 * `source/p/left-to-right/sans-serif/text/uppercase/black/middleground/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <PLeftToRightSansSerifTextUppercaseBlackMiddleground label="p" className={styles.image} />
 */
export function PLeftToRightSansSerifTextUppercaseBlackMiddleground({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 11.132 32" fill="rgb(161 161 161)" stroke="none" strokeWidth="0" {...named} {...properties}>
      <path d="M 0 24 L 1.892 24 L 1.892 17.928 L 5.61 17.928 C 9.086 17.928 11.132 16.124 11.132 13.11 C 11.132 10.14 9.086 8.38 5.61 8.38 L 0 8.38 Z M 1.892 16.08 L 1.892 10.228 L 5.61 10.228 C 7.964 10.228 9.152 11.196 9.152 13.11 C 9.152 15.068 7.964 16.08 5.61 16.08 Z" />
    </svg>
  );
}
