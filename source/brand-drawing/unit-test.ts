// @vitest-environment node
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { expect, test } from "vitest";
import {
  BRAND_DRAWING_SOURCE,
  SHARADOX_ICON,
  SHARADOX_LOGOTYPE,
} from "@sharadox/sharadox-brand-web-library/brand-drawing";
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
  },
);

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
