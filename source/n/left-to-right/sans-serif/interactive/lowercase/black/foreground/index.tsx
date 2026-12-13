import type { SVGProps } from "react";

/**
 * `source/n/left-to-right/sans-serif/interactive/lowercase/black/foreground/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <NLeftToRightSansSerifInteractiveLowercaseBlackForeground label="n" className={styles.image} />
 */
export function NLeftToRightSansSerifInteractiveLowercaseBlackForeground({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 9.702 32" fill="rgb(255 255 255)" stroke="none" strokeWidth="0" {...named} {...properties}>
      <path d="M 0 24 L 2.332 24 L 2.332 17.18 C 2.332 15.112 3.454 13.99 5.104 13.99 C 6.732 13.99 7.37 15.112 7.37 17.18 L 7.37 24 L 9.702 24 L 9.702 16.476 C 9.702 13.924 8.36 12.032 5.742 12.032 C 4.136 12.032 2.794 12.736 2.178 14.342 L 2.134 12.296 L 0 12.296 Z" />
    </svg>
  );
}
