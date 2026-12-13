// @vitest-environment node
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import type { FunctionComponent, SVGProps } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { checkBrand, CHECKSUM_FILE } from "@sharadox/brand-generator-web-library/brand-check";
import { componentName } from "@sharadox/brand-generator-web-library/component-write";

type Asset = FunctionComponent<SVGProps<SVGSVGElement> & { label?: string }>;

const repository = fileURLToPath(new URL("../../", import.meta.url));

test("every generated file is exactly as generated (source/generator/checksum.txt)", () => {
  expect(checkBrand(repository)).toEqual({ missing: [], changed: [], unlisted: [] });
});

test(
  "every generated SVG has its component, drawing the same elements, named or hidden",
  { timeout: 300_000 },
  async () => {
    const svgs = readFileSync(join(repository, CHECKSUM_FILE), "utf8")
      .split("\n")
      .map((line) => line.slice(66))
      .filter((path) => path.endsWith("/index.svg"));
    expect(svgs.length).toBeGreaterThan(0);
    for (const svgPath of svgs) {
      const path = join(repository, "source", `${svgPath.slice(0, -"svg".length)}tsx`);
      const module = (await import(path)) as Record<string, Asset>;
      const folder = svgPath.split("/").slice(0, -1);
      const Component = module[componentName(folder)]!;
      expect(Component, path).toBeTypeOf("function");
      const svg = readFileSync(join(repository, "source", ...folder, "index.svg"), "utf8");
      const named = renderToStaticMarkup(<Component label="Sharadox" />);
      const hidden = renderToStaticMarkup(<Component />);
      const count = (text: string) => text.match(/<(path|rect|circle|line|g)\b/g)?.length;
      expect(count(named), path).toBe(count(svg));
      expect(named).toContain('role="img" aria-label="Sharadox"');
      expect(hidden).toContain('aria-hidden="true"');
    }
  },
);
