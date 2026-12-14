import type { SVGProps } from "react";

/**
 * `source/p/left-to-right/sans-serif/emphasis/uppercase/black/brand/add/template/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <PLeftToRightSansSerifEmphasisUppercaseBlackBrandAddTemplate label="p" className={styles.image} />
 */
export function PLeftToRightSansSerifEmphasisUppercaseBlackBrandAddTemplate({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 11.88 32" {...named} {...properties}>
      <path
        d="M 0 24 L 2.86 24 L 2.86 18.368 L 6.05 18.368 C 9.702 18.368 11.88 16.476 11.88 13.352 C 11.88 10.25 9.702 8.38 6.05 8.38 L 0 8.38 Z M 2.86 15.882 L 2.86 10.866 L 5.918 10.866 C 7.876 10.866 8.932 11.724 8.932 13.352 C 8.932 15.024 7.854 15.882 5.918 15.882 Z"
        fill="rgb(255 255 255)"
        stroke="none"
        strokeWidth="0"
      />
      <g fill="none" stroke="rgb(0 255 255)" strokeWidth="0.05">
        <g>
          <line x1="0" y1="24" x2="11.88" y2="24" />
          <line x1="0" y1="16" x2="11.88" y2="16" />
          <line x1="0" y1="8" x2="11.88" y2="8" />
        </g>
        <rect x="0" y="0" width="11.88" height="32" rx="0" ry="0" />
      </g>
    </svg>
  );
}
