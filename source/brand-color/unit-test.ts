// @vitest-environment node
import { expect, test } from "vitest";
import { SHARADOX_COLOR } from "@sharadox/sharadox-brand-web-library/brand-drawing";
import { brandColor } from "@sharadox/sharadox-brand-web-library/brand-color";

test("inherit follows the color scheme where it is drawn: the white style on light, the black style on dark", () => {
  expect(brandColor()).toBe(`light-dark(${SHARADOX_COLOR.white.brand}, ${SHARADOX_COLOR.black.brand})`);
  expect(brandColor("inherit", "middleground")).toBe(
    `light-dark(${SHARADOX_COLOR.white.middleground}, ${SHARADOX_COLOR.black.middleground})`,
  );
});

test("black and white are the brand's fixed color styles; current is the text's color", () => {
  expect(brandColor("black")).toBe(SHARADOX_COLOR.black.brand);
  expect(brandColor("white", "middleground")).toBe(SHARADOX_COLOR.white.middleground);
  expect(brandColor("current")).toBe("currentColor");
  expect(brandColor("current", "middleground")).toBe("currentColor");
});
