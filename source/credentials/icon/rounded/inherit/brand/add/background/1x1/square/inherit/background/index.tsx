import type { SVGProps } from "react";

/**
 * `source/credentials/icon/rounded/inherit/brand/add/background/1x1/square/inherit/background/index.svg` as inline SVG. Named `label` for assistive technology (hidden from it
 * without one); other properties go to the `<svg>` (a `className`, a size).
 *
 * @example
 * <CredentialsIconRoundedInheritBrandAddBackground1x1SquareInheritBackground label="credentials" className={styles.image} />
 */
export function CredentialsIconRoundedInheritBrandAddBackground1x1SquareInheritBackground({
  label,
  ...properties
}: SVGProps<SVGSVGElement> & { label?: string }) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg
      viewBox="0 0 1080 1080"
      fillRule="evenodd"
      stroke="none"
      strokeWidth="0"
      style={{ fill: "light-dark(rgb(0 0 0), rgb(255 255 255))" }}
      {...named}
      {...properties}
    >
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
        d="M 4 13 L 9 13 L 9 1 A 1 1 0 0 1 10 0 L 22 0 A 1 1 0 0 1 23 1 L 23 13 L 28 13 A 1 1 0 0 1 29 14 L 29 31 A 1 1 0 0 1 28 32 L 4 32 A 1 1 0 0 1 3 31 L 3 14 A 1 1 0 0 1 4 13 Z M 13 4 L 19 4 L 19 13 L 13 13 Z M 6 16 L 26 16 L 26 29 L 6 29 Z M 10.749919887079 16.5 L 21.279542362152 16.5 A 0.720457637848 0.720457637848 0 0 1 22 17.220457637848 A 0.720457637848 0.720457637848 0 0 1 21.737431811024 17.776691815641 L 16.58154296875 22.02099609375 L 21.780353550421 27.219806675421 A 0.749919887079 0.749919887079 0 0 1 22 27.750080112921 A 0.749919887079 0.749919887079 0 0 1 21.250080112921 28.5 L 10.720457637848 28.5 A 0.720457637848 0.720457637848 0 0 1 10 27.779542362152 A 0.720457637848 0.720457637848 0 0 1 10.262568188976 27.223308184359 L 15.41845703125 22.97900390625 L 10.219646449579 17.780193324579 A 0.749919887079 0.749919887079 0 0 1 10 17.249919887079 A 0.749919887079 0.749919887079 0 0 1 10.749919887079 16.5 Z M 12.560546875 18 L 19.70458984375 18 L 16.47900390625 21.91845703125 Z M 15.52099609375 23.08154296875 L 19.439453125 27 L 12.29541015625 27 Z"
        transform="translate(270 270) scale(16.875)"
      />
    </svg>
  );
}
