import { expect, test } from "vitest";
import { findProductIcons } from "@sharadox/sharadox-brand-web-library/product-icon-find";

test("the products with a header icon: every icon folder named <key>/glyph, in order", () => {
  expect(
    findProductIcons({ icon: { folders: ["calendar/icon", "calendar/glyph", "credentials/glyph", "other/thing"] } }),
  ).toEqual(["calendar", "credentials"]);
  expect(findProductIcons({ icon: {} })).toEqual([]);
  expect(findProductIcons({})).toEqual([]);
});
