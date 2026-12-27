// @vitest-environment node
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { expect, test } from "vitest";
import { findProducts } from "@sharadox/sharadox-brand-web-library/product-find";

const repository = fileURLToPath(new URL("../../", import.meta.url));
const configuration = JSON.parse(readFileSync(join(repository, "source/generator/input/index.json"), "utf8")) as {
  phrases: { name: string }[];
  icon: { folders?: string[] };
};

const appIcons = (configuration.icon.folders ?? []).filter((folder) => folder.endsWith("/icon"));

test("Sharadox Calendar and Sharadox Credentials have an app icon and a header icon of their own, beside their name", () => {
  expect(configuration.icon.folders).toEqual([
    "calendar/icon",
    "credentials/icon",
    "calendar/glyph",
    "credentials/glyph",
  ]);
  for (const folder of configuration.icon.folders ?? []) {
    expect(findProducts(configuration)).toContain(folder.split("/")[0]);
  }
});

test("every product icon is installable: each corner and color style at every size, its favicon and its padded square", () => {
  for (const folder of appIcons) {
    for (const corner of ["square", "rounded", "circle"]) {
      for (const style of ["black", "white"]) {
        const icon = join(repository, "source", folder, corner, style, "brand");
        for (const size of [16, 32, 48, 180, 192, 512]) {
          expect(existsSync(join(icon, `${size}x${size}.png`)), `${icon} ${size}`).toBe(true);
        }
        expect(existsSync(join(icon, "favicon.ico")), icon).toBe(true);
        expect(existsSync(join(icon, "index.svg")), icon).toBe(true);
        expect(existsSync(join(icon, `add/background/square/${style}/background/index.png`)), icon).toBe(true);
      }
      expect(existsSync(join(repository, "source", folder, corner, "inherit/brand/index.svg"))).toBe(true);
    }
  }
});
