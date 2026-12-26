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
  SHARADOX_NAME,
  SHARADOX_PRODUCT_ICON,
  SHARADOX_PRODUCT_NAME,
  SHARADOX_PRODUCT_TEXT,
} from "@sharadox/sharadox-brand-web-library/brand-drawing";
import { readColor } from "@sharadox/sharadox-brand-web-library/color-read";
import { readDrawing } from "@sharadox/sharadox-brand-web-library/drawing-read";
import { findProducts } from "@sharadox/sharadox-brand-web-library/product-find";

const brand = fileURLToPath(new URL("../../", import.meta.url));

test("the drawings are the brand's generated files as they are now (run pnpm brand-drawings after a change)", () => {
  const read = (path: string) => readDrawing(readFileSync(join(brand, path), "utf8"));
  expect(SHARADOX_LOGOTYPE).toEqual(read(BRAND_DRAWING_SOURCE.logotype));
  expect(SHARADOX_ICON).toEqual(read(BRAND_DRAWING_SOURCE.icon));
  expect(SHARADOX_NAME).toEqual(read(BRAND_DRAWING_SOURCE.name));
  for (const product of Object.keys(SHARADOX_PRODUCT_NAME) as (keyof typeof SHARADOX_PRODUCT_NAME)[]) {
    expect(SHARADOX_PRODUCT_NAME[product]).toEqual(read(BRAND_DRAWING_SOURCE.product[product]));
    expect(SHARADOX_PRODUCT_TEXT[product]).toBe(
      readFileSync(join(brand, "source", product, "name", "index.txt"), "utf8").trim(),
    );
  }
  for (const product of Object.keys(SHARADOX_PRODUCT_ICON) as (keyof typeof SHARADOX_PRODUCT_ICON)[]) {
    expect(SHARADOX_PRODUCT_ICON[product]).toEqual(read(BRAND_DRAWING_SOURCE.productIcon[product]));
  }
  const color = (path: string) => readColor(readFileSync(join(brand, path), "utf8"));
  for (const style of ["black", "white"] as const) {
    expect(SHARADOX_COLOR[style].brand).toBe(color(BRAND_COLOR_SOURCE[style].brand));
    expect(SHARADOX_COLOR[style].middleground).toBe(color(BRAND_COLOR_SOURCE[style].middleground));
  }
});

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
    name: "source/name/left-to-right/sans-serif/emphasis/emphasis/black/brand/index.svg",
    product: {
      design: "source/design/name/left-to-right/sans-serif/emphasis/emphasis/black/brand/index.svg",
      portfolio: "source/portfolio/name/left-to-right/sans-serif/emphasis/emphasis/black/brand/index.svg",
      account: "source/account/name/left-to-right/sans-serif/emphasis/emphasis/black/brand/index.svg",
      calendar: "source/calendar/name/left-to-right/sans-serif/emphasis/emphasis/black/brand/index.svg",
      credentials: "source/credentials/name/left-to-right/sans-serif/emphasis/emphasis/black/brand/index.svg",
    },
    productIcon: {
      calendar: "source/calendar/glyph/rounded/inherit/brand/index.svg",
      credentials: "source/credentials/glyph/rounded/inherit/brand/index.svg",
    },
  });
  expect(SHARADOX_ICON).toMatchObject({ width: 32, height: 32 });
  expect(SHARADOX_LOGOTYPE.height).toBe(32);
  expect(SHARADOX_LOGOTYPE.width).toBeGreaterThan(100);
  expect(SHARADOX_LOGOTYPE.paths).toContainEqual({ ...SHARADOX_ICON.paths[0], evenOdd: true });
  // The icon and the eight letters of the name.
  expect(SHARADOX_LOGOTYPE.paths).toHaveLength(9);
});

test("the names are drawn on the logotype's grid: the Sharadox name is the logotype's, 40 after its start", () => {
  expect(SHARADOX_NAME.height).toBe(32);
  expect(SHARADOX_PRODUCT_NAME.design.height).toBe(32);
  // The logotype is the icon (32), a gap of 8, then the name.
  expect(SHARADOX_LOGOTYPE.width).toBeCloseTo(40 + SHARADOX_NAME.width, 6);
  expect(SHARADOX_NAME.paths).toHaveLength(8);
  // "Design": six letters; "Portfolio": nine; "Account": seven; "Calendar": eight; "Credentials": eleven.
  expect(SHARADOX_PRODUCT_NAME.design.paths).toHaveLength(6);
  expect(SHARADOX_PRODUCT_NAME.portfolio.height).toBe(32);
  expect(SHARADOX_PRODUCT_NAME.portfolio.paths).toHaveLength(9);
  expect(SHARADOX_PRODUCT_NAME.account.height).toBe(32);
  expect(SHARADOX_PRODUCT_NAME.account.paths).toHaveLength(7);
  expect(SHARADOX_PRODUCT_NAME.calendar.height).toBe(32);
  expect(SHARADOX_PRODUCT_NAME.calendar.paths).toHaveLength(8);
  expect(SHARADOX_PRODUCT_NAME.credentials.height).toBe(32);
  expect(SHARADOX_PRODUCT_NAME.credentials.paths).toHaveLength(11);
});

test("every product or main section the configuration declares (a phrase <key>/name) has its drawing and text", () => {
  const configuration = JSON.parse(readFileSync(join(brand, "source/generator/input/index.json"), "utf8")) as {
    phrases: { name: string }[];
  };
  expect(Object.keys(SHARADOX_PRODUCT_NAME)).toEqual(findProducts(configuration));
  expect(Object.keys(SHARADOX_PRODUCT_TEXT)).toEqual(findProducts(configuration));
  expect(SHARADOX_PRODUCT_TEXT).toEqual({
    design: "Design",
    portfolio: "Portfolio",
    account: "Account",
    calendar: "Calendar",
    credentials: "Credentials",
  });
});

test("the products' header icons: one per icon folder <key>/glyph, rounded, 32 by 32 like the Sharadox icon", () => {
  expect(BRAND_DRAWING_SOURCE.productIcon).toEqual({
    calendar: "source/calendar/glyph/rounded/inherit/brand/index.svg",
    credentials: "source/credentials/glyph/rounded/inherit/brand/index.svg",
  });
  for (const drawing of Object.values(SHARADOX_PRODUCT_ICON)) {
    expect(drawing).toMatchObject({ width: 32, height: 32 });
    expect(drawing.paths).toHaveLength(1);
  }
});
