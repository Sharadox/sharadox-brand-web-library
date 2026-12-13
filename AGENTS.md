# sharadox-brand-web-library: agent guide

The guide for any agent (or person) working in this repository. It is vendor-neutral: an agent product that looks for
another file name gets a local, uncommitted file pointing here (for Claude Code, a git-ignored `CLAUDE.md` containing
`@AGENTS.md`).

## What it is for

The Sharadox brand on websites: the logotype, the icon and the credit line every site Sharadox makes carries
("Website by" + the logotype, linking to sharadox.com), as React components always in the Sharadox brand color of the
place's color style (`light-dark()` from the CSS `color-scheme`; see the README). The shapes
come from the [sharadox-brand](https://github.com/Sharadox/sharadox-brand) repository (`../sharadox-brand` in the
workspace), whose generated files are its source of truth.

## Layout

- `source/`: the code, one thing per folder named after it (`index.ts(x)`, with `type.ts`, `index.module.scss`,
  `unit-test.ts(x)` beside it); imports use the package name (`@sharadox/sharadox-brand-web-library/…`), never `@/`
  - `sharadox-logotype/`, `sharadox-icon/`, `sharadox-credit/`: the components
  - `brand-drawing/`: the drawings, **generated** by `brand-drawing/entry` (`pnpm brand-drawings`); never edit it by
    hand
  - `drawing-read/` (reads a brand SVG), `drawing-svg/` (writes one), `drawing-graphic/` (inline SVG),
    `brand-folder-find/` (finds the brand checkout)
- `source/license/`: the license texts, `portuguese.md` (binding) and `english.md` (translation)
- `.github/`: continuous integration, publishing and Dependabot, written by the tool's `workflow-sync` from
  `Sharadox/git-hub-action-library` (do not edit by hand)
- `CHANGELOG.md`, `LICENSE.md` (the license hub), `README.md`, `SECURITY.md`, `llms.txt`
- `package.json`, `vitest.config.ts` (100% coverage), `eslint.config.mjs`, `prettier.config.mjs`, `tsconfig*.json`,
  `typedoc.json`: the shared configurations

## Commands

- **Install:** `pnpm install` (pnpm is pinned in `package.json`; Node is the current LTS).
- **Test:** `pnpm test:unit` (Vitest, 100% coverage).
- **Build:** `pnpm build`.
- **Lint:** `pnpm lint`, `pnpm type-check`, `pnpm format:check` (`pnpm format` fixes it).
- **Drawings:** `pnpm brand-drawings` writes `source/brand-drawing/index.ts` again from the `sharadox-brand` checkout
  beside this one (the workspace's, also from a worktree). Run it after the brand's logotype or icon changes; the test
  `brand-drawing/unit-test.ts` fails while they disagree (it is skipped where there is no brand checkout, as in
  continuous integration, so run the tests in the workspace before shipping).
- **Every quick check at once:** `pnpm verify` (Turborepo, cached). The tool's `ship` runs it before anything is
  pushed.

The workspace's `sharadox` program (`node ../sharadox-tool/source/command/entry/index.ts <command>`) runs the branch
flow: `worktree-create`, `ship`, `check`, `merge`, `bump`, `chain`.

## Rules

Read the [workspace guide](https://github.com/Sharadox/sharadox-tool/blob/index/AGENTS.md)
(`../sharadox-tool/AGENTS.md` in the workspace) first: its rules are never broken. The ones that matter most here:

- **Test first:** write the test, see it fail for the right reason, then write the code. 100% coverage; Vitest uses
  `test()`, not `it()`.
- **Worktrees and the branch flow:** work in `~/source/.worktree/sharadox-brand-web-library/<feature>.development`
  (`sharadox worktree-create sharadox-brand-web-library <feature>`), then `ship`, `check`, `merge` into
  `development`. Never push to `index` or `development`; `index` only when the owner asks.
- **The brand is the source:** never draw or change a shape here; change the brand (its inputs or the generator, in
  their repositories), then run `pnpm brand-drawings`. The logo is always in the brand color (owner's rule,
  2026-12-13): `brandColor()` from the brand's own `black`/`white` color styles, chosen by the CSS `color-scheme` where
  it is drawn; never a site's accent. `colorStyle` (`black`, `white`, `current`) only where the owner approved it.
- **Names:** American English, no abbreviations, kebab case; "styles", never "themes"; one thing per folder.
- Component defaults sit in `:where()` so a passed `className` wins; never import global CSS. Links leaving a site go
  through web-library's `newTab()`.
- Every export has JSDoc with an example and is in the README and `llms.txt`; every version has its `CHANGELOG.md`
  entry (`sharadox bump`).
- **Secrets:** never printed, never committed. Nothing that costs money without the owner's yes.
- **npm:** a public package published through npm Trusted Publishing from `publish.yml`. The owner published (or
  publishes) the first version by hand and added the trusted publisher; after that every `<feature>.development` push
  publishes a prerelease and every `v<version>` tag on `index` a release.
- **License:** Sharadox Verifiable Source License (Licença de Código Verificável Sharadox), written by the tool's
  `license-update`: `LICENSE.md` is the only license file at the root; the texts are in `source/license/`. The
  repository is public; the brand grants no rights.

## Specialist agent

An agent opened in this repository is its **specialist**. It takes work from the **orchestrator**, the agent at the
workspace root that follows the workspace guide, and:

1. plans the work here and sends the orchestrator, in one round, anything only the owner can answer;
2. may split the work among **doer** agents, each in its own `<feature>.development` worktree, test first;
3. reviews their work against this file and the workspace guide and ships it with the tool (`ship`, `check`,
   `merge`);
4. reports back: what changed, the pull requests and their checks, and anything left for the owner.

It changes only this repository: work another repository needs (the brand's shapes, the sites using the components)
goes back to the orchestrator.
