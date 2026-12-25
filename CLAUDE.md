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
- `bun run types` / `bun run styles` / `bun run registry` / `bun run ui-icons` /
  `bun run illustrations`: regenerate the types, the Spectrum styles, the component lists,
  Spectrum's UI icons and Adobe's illustrations (each has `--check`, run by `lint`).
- `bun run icons:split <sprite> <out>`: turns an SVG sprite into one file per icon, to host.
- `bun run check`: lint + typecheck + unit tests.
- `bun run build && bun run e2e`: browser tests against the built site. Always rebuild first.
- `bun run e2e:focus <component…>` / `--changed`: the browser tests for a few components and
  whatever imports them, which is a minute or two rather than twenty. `--update` writes their
  snapshots back; `--full` runs the whole suite twice, updating and then verifying. See the
  testing rules below.
- `bun run test:package`: packs the library and builds a fresh app with it.
- `bun run test:scaffold`: scaffolds a component in a copy of the repo and runs check, build
  and its browser tests.
- `bunx biome format --write apps packages e2e`: fixes formatting failures.

## Working with the user

- **A batch is agreed before it is built.** Ask whatever questions the work turns on — how
  something should behave, which of two readings is meant, what a new prop is called — and wait
  for the answers before starting. Scoping questions are cheaper than a rebuilt batch.
- **Never commit or stage anything.** Finished files are written to the user's Mac and left
  uncommitted and unstaged, with a note of what changed; the user commits.
- When a batch is done, write the pull request description to `pr-body.md` and add what was
  learnt to `COMPONENT_NOTES.md` (or `doc-site-notes.md` for the docs site) — the pitfalls and
  the reasons, not a list of the changes.

## Testing a change

- **While working, run only what the change can reach**: `bun run e2e:focus --changed`, or name
  the components. It pulls in whatever imports them, so a change to the swatch brings the swatch
  group and the drop zone with it. A change to a component's docs page focuses on that component
  too; a change to anything shared — `lib/`, the theme, the docs harness, the locales, `e2e/`,
  `tools/` — can land anywhere, so it refuses to focus and asks for the whole suite.
- **End the batch with the whole suite**: `bun run e2e:focus --full`. A focused run only sees the
  tests that name the components it was given, so it cannot see a new test that covers one
  without naming it. One full run before syncing is what covers that.
- **Snapshots live in two places.** Each component's layout and colours are one file per
  component: `e2e/snapshots/layout/<id>.json` and `e2e/snapshots/colors/<id>.json`
  (`e2e/file-snapshot.ts`). A run rewrites only the files of the tests it ran, so a filtered
  update can't lose the others. Colour files list each colour row once, with the presets and
  themes it appears in. The Button's two snapshots are still in bun's own
  `e2e/__snapshots__/smoke.test.ts.snap`.
- **Never filter an update of bun's snapshot file.** `bun test e2e -t <pattern>
  --update-snapshots` rewrites `smoke.test.ts.snap` with only the tests that ran, and the rest
  are gone. Use `bun run e2e:focus <id> --update`: it guards both kinds, and puts them back if
  the run didn't cover what it should. Copy `e2e/__snapshots__/` and `e2e/snapshots/` before
  any other run that writes snapshots; a run killed halfway leaves them half-written.
- A snapshot file whose component has no presets any more fails "every snapshot file belongs
  to a component with presets": delete the file it names.
- `bun run check` is eight seconds for 824 tests — there is nothing to gain by narrowing it.
- Read the pass and fail counts from a file, not through `tail`: a pipeline reports the exit code
  of the last command in it, so `bun test … | tail` says 0 while tests are failing.

## Rules

- **Never draw an icon by hand.** No invented `<path d='M…'>` chevrons, crosses, checkmarks,
  dashes, asterisks, stars or magnifiers, at any size, however small. A mark a component draws
  on itself comes from Spectrum's UI icon set (`uiIcon('ChevronDown100')` in
  `lib/ui-icons.generated.ts`, drawn as `<path d=part.d>` with the matching
  `.spectrum-UIIcon-*` class); a picture comes from an icon pack through `<Icon name=…>`; an
  illustration comes from `illustrations.generated.ts`. `tag-source.test.ts` fails on anything
  else, and its allowlist is for Spectrum's own shapes (the loupe, the popover tip, the slider
  ramp, the asset drawings), not for new marks.
- Icons are open-ended: packs are registered at runtime (`registerIconPack`), names may say
  which pack they come from (`acme:Rocket`), and nothing may assume Spectrum is the only set.
- Don't edit `TODO.md` unless asked.
- Write the pull request description to `pr-body.md` (git-ignored), for the change.
- Files under `.github/` are added by the user; don't write them.
- Generated files (`*.d.imba.ts`, the part of `*.styles.imba` above "Local styles", snapshots):
  regenerate them, never hand-edit. Grep large generated files instead of reading them whole.
- Every visible docs string goes through `t()`, in all 5 locales (en, de, es, ja, zh) with the
  same keys and placeholders; edit them with one script, not by hand.
- When syncing to the user's Mac, hash-check its copies against the last synced commit before
  overwriting; a mismatch means the user edited it, so merge.
- **Don't write to the Mac while a pull request is open.** `bun run pr` commits the working tree
  to a `pr/<date>-<slug>` branch, and the PR is squash-merged, which rewrites that commit on
  main. A second batch written into the tree and committed onto the same branch then carries a
  commit whose content is already on main under another hash, and the PR conflicts for reasons
  that have nothing to do with the code. Keep finished work in the cloud workspace until the
  open PR has landed, then sync against the new main.
