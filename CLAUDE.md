# simba

Imba components styled by Adobe Spectrum CSS, each with a mobx-state-tree store, plus a
docs site (apps/docs) in 5 languages. The architecture is in README.md.

**Before building or changing a component, read COMPONENT_NOTES.md**: the recipe, the
conventions, which test catches what, and the pitfalls hit so far.

**Before changing the docs site itself, read doc-site-notes.md**: the playground store every
page runs on, the code window's round trip, routing and chunks, Monaco, the variables pages,
theme overrides, and the pitfalls hit there.

## Commands

- `bun run new <name> [--spectrum <package>]`: scaffold a component (its words go into all 5
  locales in English: translate them).
- `bun run types` / `bun run styles` / `bun run registry`: regenerate the types, the Spectrum
  styles and the component lists (each has `--check`, run by `lint`).
- `bun run check`: lint + typecheck + unit tests.
- `bun run build && bun run e2e`: browser tests against the built site. Always rebuild first.
- `bun run test:package`: packs the library and builds a fresh app with it.
- `bun run test:scaffold`: scaffolds a component in a copy of the repo and runs check, build
  and its browser tests.
- `bunx biome format --write apps packages e2e`: fixes formatting failures.

## Rules

- Don't edit `TODO.md` unless asked.
- Write the pull request description to `pr-body.md` (git-ignored), for the change.
- Files under `.github/` are added by the user; don't write them.
- Generated files (`*.d.imba.ts`, the part of `*.styles.imba` above "Local styles", snapshots):
  regenerate them, never hand-edit. Grep large generated files instead of reading them whole.
- Every visible docs string goes through `t()`, in all 5 locales (en, de, es, ja, zh) with the
  same keys and placeholders; edit them with one script, not by hand.
- When syncing to the user's Mac, hash-check its copies against the last synced commit before
  overwriting; a mismatch means the user edited it, so merge.
