// @vitest-environment node
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { expect, test } from "vitest";
import {
  BRAND_COLOR_SOURCE,
  BRAND_DRAWING_SOURCE,
  SHARADOX_COLOR,
  SHARADOX_ICON,
  SHARADOX_LOGOTYPE,
} from "@sharadox/sharadox-brand-web-library/brand-drawing";
import { readColor } from "@sharadox/sharadox-brand-web-library/color-read";
import { findBrandFolder } from "@sharadox/sharadox-brand-web-library/brand-folder-find";
import { readDrawing } from "@sharadox/sharadox-brand-web-library/drawing-read";

const brand = findBrandFolder(fileURLToPath(new URL("../../", import.meta.url)));

// Continuous integration has no sharadox-brand checkout beside this one; every workspace has.
test.skipIf(!brand)(
  "the drawings are the brand's files as they are now (run pnpm brand-drawings after a change)",
  () => {
    const read = (path: string) => readDrawing(readFileSync(join(brand!, path), "utf8"));
    expect(SHARADOX_LOGOTYPE).toEqual(read(BRAND_DRAWING_SOURCE.logotype));
    expect(SHARADOX_ICON).toEqual(read(BRAND_DRAWING_SOURCE.icon));
    const color = (path: string) => readColor(readFileSync(join(brand!, path), "utf8"));
    for (const style of ["black", "white"] as const) {
      expect(SHARADOX_COLOR[style].brand).toBe(color(BRAND_COLOR_SOURCE[style].brand));
      expect(SHARADOX_COLOR[style].middleground).toBe(color(BRAND_COLOR_SOURCE[style].middleground));
    }
  },
);

test("the colors are the brand's black and white color styles: white drawings on black, black on white", () => {
  expect(SHARADOX_COLOR).toEqual({
    black: { brand: "#ffffff", middleground: "#a1a1a1" },
    white: { brand: "#000000", middleground: "#5e5e5e" },
  });
  expect(BRAND_COLOR_SOURCE.black.brand).toBe(
    "source/logotype/left-to-right/left-to-right/sans-serif/emphasis/emphasis/rounded/black/brand/index.svg",
  );
  expect(BRAND_COLOR_SOURCE.white.middleground).toBe(
    "source/description/english/left-to-right/sans-serif/text/uppercase/white/middleground/index.svg",
  );
});

test("the logotype is the rounded left-to-right one, the icon at its start, and both are 32 high", () => {
  expect(BRAND_DRAWING_SOURCE).toEqual({
    logotype: "source/logotype/left-to-right/left-to-right/sans-serif/emphasis/emphasis/rounded/black/brand/index.svg",
    icon: "source/icon/rounded/inherit/brand/index.svg",
  });
  expect(SHARADOX_ICON).toMatchObject({ width: 32, height: 32 });
  expect(SHARADOX_LOGOTYPE.height).toBe(32);
  expect(SHARADOX_LOGOTYPE.width).toBeGreaterThan(100);
  expect(SHARADOX_LOGOTYPE.paths).toContainEqual({ ...SHARADOX_ICON.paths[0], evenOdd: true });
  // The icon and the eight letters of the name.
  expect(SHARADOX_LOGOTYPE.paths).toHaveLength(9);
});
