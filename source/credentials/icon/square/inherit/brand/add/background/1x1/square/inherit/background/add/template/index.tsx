import type { SVGProps } from "react";

/**
 * `source/credentials/icon/square/inherit/brand/add/background/1x1/square/inherit/background/add/template/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <CredentialsIconSquareInheritBrandAddBackground1x1SquareInheritBackgroundAddTemplate label="credentials" className={styles.image} />
 */
export function CredentialsIconSquareInheritBrandAddBackground1x1SquareInheritBackgroundAddTemplate({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg viewBox="0 0 1080 1080" {...named} {...properties}>
      <g fillRule="evenodd" stroke="none" strokeWidth="0" style={{ fill: "light-dark(rgb(0 0 0), rgb(255 255 255))" }}>
        <rect
          x="0"
          y="0"
          width="1080"
          height="1080"
          rx="0"
          ry="0"
          style={{ fill: "light-dark(rgb(255 255 255), rgb(0 0 0))" }}
        />
        <path
          d="M 3 13 L 9 13 L 9 0 L 23 0 L 23 13 L 29 13 L 29 32 L 3 32 Z M 13 4 L 19 4 L 19 13 L 13 13 Z M 6 16 L 26 16 L 26 29 L 6 29 Z M 10 16.5 L 22 16.5 L 22 17.560546875 L 16.58154296875 22.02099609375 L 22 27.439453125 L 22 28.5 L 10 28.5 L 10 27.439453125 L 15.41845703125 22.97900390625 L 10 17.560546875 Z M 12.560546875 18 L 19.70458984375 18 L 16.47900390625 21.91845703125 Z M 15.52099609375 23.08154296875 L 19.439453125 27 L 12.29541015625 27 Z"
          transform="translate(270 270) scale(16.875)"
        />
      </g>
      <g fill="none" stroke="rgb(0 255 255)" strokeWidth="1.6875">
        <g transform="translate(270 270) scale(16.875)" strokeWidth="0.05">
          <g>
            <g>
              <g>
                <line x1="0" y1="9.372583" x2="32" y2="22.627417" />
                <line x1="0" y1="22.627417" x2="32" y2="9.372583" />
              </g>
              <g>
                <line x1="9.372583" y1="0" x2="22.627417" y2="32" />
                <line x1="9.372583" y1="32" x2="22.627417" y2="0" />
              </g>
              <g>
                <line x1="0" y1="0" x2="32" y2="32" />
                <line x1="0" y1="32" x2="32" y2="0" />
              </g>
            </g>
            <line x1="0" y1="16" x2="32" y2="16" />
            <line x1="16" y1="0" x2="16" y2="32" />
          </g>
          <g>
            <g>
              <rect x="8" y="10" width="16" height="12" rx="0" ry="0" />
              <rect x="10" y="8" width="12" height="16" rx="0" ry="0" />
              <circle cx="16" cy="16" r="8" />
              <rect x="8" y="8" width="16" height="16" rx="0" ry="0" />
            </g>
            <g>
              <rect x="0" y="4" width="32" height="24" rx="0" ry="0" />
              <rect x="4" y="0" width="24" height="32" rx="0" ry="0" />
              <circle cx="16" cy="16" r="16" />
              <rect x="0" y="0" width="32" height="32" rx="0" ry="0" />
            </g>
          </g>
          <rect x="0" y="0" width="32" height="32" rx="0" ry="0" />
        </g>
        <circle cx="540" cy="540" r="405" />
        <rect x="0" y="0" width="1080" height="1080" rx="0" ry="0" />
      </g>
    </svg>
  );
}
