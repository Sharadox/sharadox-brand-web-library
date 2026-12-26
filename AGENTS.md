# sharadox-brand-web-library: agent guide

The guide for any agent (or person) working in this repository. It is vendor-neutral: an agent product that looks for
another file name gets a local, uncommitted file pointing here (for Claude Code, a git-ignored `CLAUDE.md` containing
`@AGENTS.md`).

## What it is for

The Sharadox brand, whole: its hand-drawn inputs and configuration (`source/generator/input/`), every asset generated
from them by brand-generator-web-library (`source/<item>/…`: SVG, PNG, favicon, PDF, text and a React component per
SVG), and the logotype, the icon and the credit line every site Sharadox makes carries ("Website by" + the logotype,
linking to sharadox.com), as React components always in the Sharadox brand color of the place's color style
(`light-dark()` from the CSS `color-scheme`; see the README). It replaces the `sharadox-brand` repository (archived
by the owner): its generated files were proven byte-identical, and `source/generator/checksum.txt` started as their
exact SHA-256 list.

## Layout

- `source/`: the code, one thing per folder named after it (`index.ts(x)`, with `type.ts`, `index.module.scss`,
  `unit-test.ts(x)` beside it); imports use the package name (`@sharadox/sharadox-brand-web-library/…`), never `@/`
  - `sharadox-logotype/`, `sharadox-icon/`, `sharadox-credit/`: the components
  - `generator/input/`: the hand-drawn inputs (never changed but by the owner's drawing) and `index.json`, the brand's
    whole configuration (brand-generator-web-library's AGENTS.md documents every key); `generator/checksum.txt`: the
    SHA-256 of every generated file
  - **generated** (never edit by hand; `pnpm brand-generate`): `icon/`, `logotype/`, `background/`, `name/`,
    `design/`, `portfolio/`, `account/`, `calendar/` and `credentials/` (names, and the product app icons `calendar/icon/`, `credentials/icon/`), `description/`, `email/`, `website/`, `text/separator/`, and the character folders (`a/`, `at-sign/`,
    `full-stop/`…), each folder with its files and `index.tsx`
  - `brand-asset-check/`: the test that every generated file matches the checksum list and every component draws its SVG
  - `product-find/`: the products and main sections the configuration declares (phrases `<key>/name`)
  - `product-icon-find/`: the products with a header icon (icon folders `<key>/glyph`)
  - `brand-drawing/`: the drawings, **generated** by `brand-drawing/entry` (`pnpm brand-drawings`) from the generated
    files; never edit it by hand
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
- **Generate:** `pnpm brand-generate` (Inkscape, ImageMagick and the Geist fonts in `/usr/share/fonts/OTF`; the server
  has them) rewrites every generated folder, the components, the checksum list and the drawings; `pnpm brand-generate
--no-image` skips the PNGs while iterating. Commit only after a full run. The skill `brand-library` in
  `sharadox-tool/agent/skill/` is the step-by-step. Continuous integration never regenerates: it checks the committed
  files against the checksum list.
- **Drawings:** `pnpm brand-drawings` writes `source/brand-drawing/index.ts` again from the generated files (part of
  `brand-generate`); the test `brand-drawing/unit-test.ts` fails while they disagree.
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
- **The inputs are the source:** never edit a generated file; change the inputs (the owner's drawings), the
  configuration, or the generator (brand-generator-web-library), then `pnpm brand-generate`. The logo is always in the brand color (owner's rule,
  2026-12-13): `brandColor()` from the brand's own `black`/`white` color styles, chosen by the CSS `color-scheme` where
  it is drawn; never a site's accent. `colorStyle` (`black`, `white`, `current`) only where the owner approved it.
- **Products and main sections:** each Sharadox product and each main section of a Sharadox site (Portfolio, a Blog
  later) declares its name once, here: its text in `source/generator/input/<key>/name/index.txt` and a phrase
  `<key>/name` in `index.json` (the key is the section's first path segment), then `pnpm brand-generate`. Its lockup,
  label, type and sharadox-web-library's header and share cards follow (README, "A product's or main section's name").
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

It changes only this repository: work another repository needs (the generator, the sites using the assets)
goes back to the orchestrator.
