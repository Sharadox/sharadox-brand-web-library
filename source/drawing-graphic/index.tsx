import type { CSSProperties } from "react";
import { classNames } from "@sharadox/web-library/class-name";
import type { DrawingGraphicProperties } from "@sharadox/sharadox-brand-web-library/drawing-graphic/type";
import styles from "./index.module.scss";

/**
 * A drawing as inline SVG, one em high (its width in proportion), filled in `color` (any CSS color, through the
 * custom property `--sharadox-brand-color` and a zero-weight rule, so a `className` still wins). Its size attributes
 * give way to any CSS. Named by `label`, or hidden from assistive technology when the label is empty.
 *
 * @example
 * <DrawingGraphic drawing={SHARADOX_ICON} label="Sharadox" color={brandColor()} />
 */
export function DrawingGraphic({
  drawing: { width, height, paths },
  label,
  color,
  className,
}: DrawingGraphicProperties) {
  const named = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${width} ${height}`}
      width={`${width / height}em`}
      height="1em"
      fill="currentColor"
      focusable="false"
      className={classNames(styles.drawing, className)}
      style={{ "--sharadox-brand-color": color } as CSSProperties}
      {...named}
    >
      {paths.map(({ d, x, y, evenOdd }, index) => (
        <path
          key={index}
          d={d}
          transform={x || y ? `translate(${x} ${y})` : undefined}
          fillRule={evenOdd ? "evenodd" : undefined}
        />
      ))}
    </svg>
  );
}
