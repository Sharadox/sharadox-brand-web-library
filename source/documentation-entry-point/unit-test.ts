// @vitest-environment node
import { globSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { expect, test } from "vitest";

const repository = fileURLToPath(new URL("../../", import.meta.url));

test("the documentation (typedoc.json) reads every component, however deep its folder", () => {
  const { entryPoints } = JSON.parse(readFileSync(`${repository}typedoc.json`, "utf8")) as { entryPoints: string[] };
  const documented = new Set(entryPoints.flatMap((pattern) => globSync(pattern, { cwd: repository })));
  // `<thing>/entry/index.ts` are scripts a package script runs (`pnpm brand-drawings`), not modules to document.
  const modules = globSync("source/**/index.{ts,tsx}", { cwd: repository, exclude: ["source/**/entry/index.ts"] });
  expect(modules.length).toBeGreaterThan(0);
  expect(modules.filter((module) => !documented.has(module))).toEqual([]);
});
