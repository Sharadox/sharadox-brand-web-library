import type { SVGProps } from "react";

/**
 * `source/p/left-to-right/sans-serif/emphasis/uppercase/black/brand/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <PLeftToRightSansSerifEmphasisUppercaseBlackBrand label="p" className={styles.image} />
 */
export function PLeftToRightSansSerifEmphasisUppercaseBlackBrand({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 11.88 32" fill="rgb(255 255 255)" stroke="none" strokeWidth="0" {...named} {...properties}>
      <path d="M 0 24 L 2.86 24 L 2.86 18.368 L 6.05 18.368 C 9.702 18.368 11.88 16.476 11.88 13.352 C 11.88 10.25 9.702 8.38 6.05 8.38 L 0 8.38 Z M 2.86 15.882 L 2.86 10.866 L 5.918 10.866 C 7.876 10.866 8.932 11.724 8.932 13.352 C 8.932 15.024 7.854 15.882 5.918 15.882 Z" />
    </svg>
  );
}
