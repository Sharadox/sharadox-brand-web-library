import { existsSync } from "node:fs";
import { dirname, join } from "node:path";

/**
 * The `sharadox-brand` checkout beside `start` or beside any folder above it (a workspace keeps every repository side
 * by side, its worktrees deeper in `.worktree/`), or nothing when there is none: continuous integration has only this
 * repository.
 *
 * @example
 * findBrandFolder("/home/ubuntu/source/sharadox-brand-web-library"); // "/home/ubuntu/source/sharadox-brand"
 */
export function findBrandFolder(start: string): string | undefined {
  for (let folder = start; ; folder = dirname(folder)) {
    const brand = join(dirname(folder), "sharadox-brand");
    if (existsSync(join(brand, "source", "icon"))) return brand;
    if (dirname(folder) === folder) return undefined;
  }
}
