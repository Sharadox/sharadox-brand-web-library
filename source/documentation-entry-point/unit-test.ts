// @vitest-environment node
import { globSync, readFileSync } from "node:fs";
import { dirname, join, matchesGlob } from "node:path";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { expect, test } from "vitest";

const repository = fileURLToPath(new URL("../../", import.meta.url));

test("the documentation reads every hand-written module, and leaves the generated components to the guide", () => {
  const { exclude } = JSON.parse(readFileSync(`${repository}typedoc.json`, "utf8")) as { exclude: string[] };
  // `<thing>/entry/index.ts` are scripts a package script runs (`pnpm brand-drawings`), not modules to document.
  const modules = globSync("source/**/index.{ts,tsx}", { cwd: repository, exclude: ["source/**/entry/index.ts"] });
  const generated = (module: string) => existsSync(join(repository, dirname(module), "index.svg"));
  const documented = (module: string) => !exclude.some((glob) => matchesGlob(module, glob));
  expect(modules.filter((module) => !generated(module) && !documented(module))).toEqual([]);
  expect(modules.filter((module) => generated(module) && documented(module))).toEqual([]);
  expect(readFileSync(`${repository}source/guide/index.md`, "utf8")).toContain("**Generated components:**");
});
