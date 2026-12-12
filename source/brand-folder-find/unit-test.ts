// @vitest-environment node
import { mkdirSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { expect, test } from "vitest";
import { findBrandFolder } from "@sharadox/sharadox-brand-web-library/brand-folder-find";

test("finds the sharadox-brand checkout beside a folder or beside any folder above it", () => {
  const workspace = mkdtempSync(join(tmpdir(), "brand-folder-find-"));
  mkdirSync(join(workspace, "sharadox-brand", "source", "icon"), { recursive: true });
  const worktree = join(workspace, ".worktree", "sharadox-brand-web-library", "brand.development");
  mkdirSync(worktree, { recursive: true });
  expect(findBrandFolder(join(workspace, "sharadox-brand-web-library"))).toBe(join(workspace, "sharadox-brand"));
  expect(findBrandFolder(worktree)).toBe(join(workspace, "sharadox-brand"));
});

test("finds nothing when there is no sharadox-brand checkout up to the root", () => {
  const lonely = mkdtempSync(join(tmpdir(), "brand-folder-find-"));
  expect(findBrandFolder(lonely)).toBeUndefined();
});
