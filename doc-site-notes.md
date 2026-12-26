# Docs site notes

How `apps/docs` works inside. The file list is in [README.md](README.md), and the conventions
for a component's spec, preview, words and tests are in
[COMPONENT_NOTES.md](COMPONENT_NOTES.md); this is the machinery those sit on.

## One store per page, four ways in

A component page has exactly one piece of state: a mobx-state-tree model built from the doc
spec by `playground.ts`. Each prop in the spec becomes a typed, optional field whose default is
the spec's `example` if it has one, else the store's own default, so the playground starts
where the component starts.

Everything that can change the preview goes through that model, and nothing keeps its own copy:

| Way in | Action |
| --- | --- |
| The options form | `set(key, raw)` — coerces against the prop's type; refuses a value that doesn't fit and changes nothing |
| A preset | `applyPreset(id)` — resets to defaults first, so a preset is a whole state, not a patch |
| The code window | `applyCode(code)` — see below |
| The page URL | `loadQuery(search)`, on first render |
| Mods panel | `setMod(name, value)` — only `--` names; an empty value deletes the override |

`DocPage.setupPlayground` holds an `onSnapshot(playground)` that does two things on every
change: `writeUrl!` and `imba.commit!`. So the URL is a side effect of the state, not another
input, and `query` carries only what isn't default (`isDefault(key)` compares against the same
starting value), which keeps shared links short and makes "reset" visible in the address bar.

`set` and `applyCode` both clear `preset`, so the preset select stops claiming a preset you've
since edited.

## An edit in the code window, step by step

1. **Monaco → a `change` event.** `CodeEditor` (`src/editor/code-editor.imba`) subscribes to
   `editor.onDidChangeModelContent`, debounces 250 ms, then `flush!` emits `change` with
   `editor.getValue!`. `onDidBlurEditorText` flushes a pending edit at once, so clicking away
   never loses one.
2. **`DocPage.applyCode`** passes it straight to `playground.applyCode(code)`.
3. **`parseCode` reads the snippet back** (`src/docs/parse.ts`). It starts from
   `defaults(spec)` — the code is the whole state — then takes values from the
   `create<Tag>Store({…})` call arguments, attributes on the tag, the text content, and one
   `[--custom-property:value …]` style block. Each literal is coerced against that prop's type.
   Literals only: strings, `yes`/`no`/`true`/`false`, numbers, `null`, and a bare flag (= `yes`).
   An unknown prop is a warning; a value that doesn't fit is an error; naming the same prop
   twice is a warning.
4. **The playground commits or refuses.** On `ok`, `applySnapshot(self.values, result.values)`
   and `self.mods.replace(result.mods)`. If it isn't ok **the state is left exactly as it was**
   and only `errors`/`warnings` are set — which is why half-typed code never blanks the preview.
5. **The snapshot fires the re-render** (`onSnapshot` → `writeUrl!` + `imba.commit!`), and
   `DocPage` renders `<{Preview} values=playground.valueMap styleText=styleText>`.
6. **The preview drives the real store** — `store.update(values)` on an actual component store,
   the same call an app would make.
7. **And back again.** `playground.code` is a view over `generateCode(spec, valueMap, modMap)`,
   which `DocPage` feeds to the editor as `value`.

Two guards keep step 7 from fighting step 1. `#applying` suppresses the `change` event while
the tag writes text *into* Monaco, and `syncValue` (called from `rendered`) writes a new `value`
only when there's no pending debounce, the editor doesn't have focus, and the text actually
differs. Without them, every keystroke would race the regenerated code.

Errors and warnings reach you as squiggles: `DocPage.issues` tags them with a severity, and
`syncIssues` turns them into Monaco markers, clamped to a line the model actually has.

## The preview contract

A preview tag gets two props and nothing else: `values` (the playground's snapshot) and
`styleText` (the mods, as a CSS declaration string).

- **Copy `values` into the store only when they changed.** Compare `JSON.stringify(values)`
  against the last applied string. A component that changes its own store while running — a
  Button's click → pending → outcome flow — is reset by an unconditional `store.update` on an
  unrelated re-render.
- **`styleText` goes on the wrapper**, as an inline `style`, and reaches `.spectrum-<Tag>`
  by inheritance. That is why the `# ==== Mod hooks` blocks in the `.styles.imba` files *list*
  the hooks instead of declaring them: a declaration on the Spectrum element would shadow
  anything set above it, the wrapper included, and the Mods panel would quietly stop working.
- **A preview may drive a flow itself** rather than through `action=`, when the demo is meant
  to fail: ActionButton's preview calls `store.run` inside `try/catch`, because an unhandled
  rejection is console noise and a failing e2e test.

The stage around it: `background` is `auto` by default, which asks the spec's
`stage(values)` whether this state wants a light, dark or default canvas; `vision` applies one
of the `VISION_MODES` SVG filters (`vision.imba`) over the canvas for a color-vision check.

## Routing, chunks and titles

`app.imba` is the whole router. `GUIDES` lists the non-component pages in sidebar order, each
with a `load` thunk; a component path is recognised by `docIdForPath` (`/components/<id>`, and
only for an id in the generated list). Anything else is `NotFound`.

Each page's code is a chunk fetched when the page first opens. `load(key, start)` starts it
once and renders nothing meanwhile; if the fetch fails — flaky connection, or a deploy that
replaced the chunk — the page shows an error with a Retry button (`retry` drops the cached
promise so the next render starts a fresh attempt). `rendered` sets `document.title` from
`pageTitle`, so a route change is announced.

`<DocPage key=id>` and `<{Page} key=path>` carry a key on purpose: the key change is what
tears down the old page's state (and its `onSnapshot` disposer) instead of reusing it for the
next component.

## The registry

`bun run registry` writes `src/components/docs.generated.ts` and `previews.generated.imba` from
the folders in `src/components`, as two maps of lazy loaders. `registry.ts` and
`component-loader.imba` cache what has loaded (`loadedDoc` / `loadedComponent` answer
synchronously, for the render path), so the first download doesn't grow with every component.
`loadAllDocs()` is for the places that need every spec at once: the preview page and the tests.

## Monaco

Built as its own bundle (`monaco-<hash>/monaco.js` + `monaco.css`) by `tools/build.ts`, and
fetched the first time an editor is shown, so the ~3 MB editor never touches the first page
load. Only the core editor is included — `editor.api.js`, not `editor.main.js`, which would
register every built-in language — and the Imba grammar is registered by hand from
`imba/program` (`imba-language.imba`), with a matching dark theme.

Because the load is asynchronous, `mount` counts mounts (`#mounts`): a tag that is unmounted
and remounted while Monaco is in flight lets only the latest mount create an editor, and
`unmount` bumps the counter, clears the debounce, unsubscribes from the theme and disposes the
editor. The theme subscription is what re-themes an open editor when the site switches to dark.

## The three pages that list variables

`/variables`, `/colors` and `/theme` all answer questions about the same set of CSS variables,
and share their machinery:

- **`css-vars.ts`** collects every `--spectrum-*` declaration out of `document.styleSheets` at
  runtime — not from a build-time list — and groups it by the selector it was declared on
  (`groupOf`: `.spectrum` → global, `.spectrum--dark` → dark, and so on). Reading the live
  stylesheet means the pages can't drift from the CSS that actually shipped.
- **`component-usage.ts`** walks every rule of every stylesheet once and builds the graph of
  which components a variable reaches, through however many layers of aliasing
  (`--spectrum-button-background-color-default` → `--spectrum-accent-background-color-default`
  → `--spectrum-accent-color-900`). Most of Spectrum's ~2600 variables reach nothing simba
  ships, so `UsedBy` renders nothing at all rather than an empty label.
- **`theme-insight.ts`** answers "what does changing this actually do?": dependents first,
  component rules second, plus whether a chosen color can still be read.
- **`variable-row.imba`** is the one row shape all of them use — preview, name, where it is
  defined, value, what it inherits from, which components read it, whether it is overridden,
  and the row's own control. It exists because these were three different shapes showing three
  subsets of the same facts.

## A theme of your own

`theme-overrides.ts` holds overrides as `{ name, value, scope }`, scoped to both schemes
(`all` → `.spectrum`) or one of them, because a color that works on white rarely works on
black. Applying them puts **one `<style>` element after the bundled CSS**, so they win on order
rather than specificity, and the selectors repeat the class
(`.spectrum--light.spectrum--light`) to match the specificity Imba's `:not(._0)` gives simba's
own tokens. `exportImba` / `exportCss` write the whole set as one file: dropping that file into
an app restyles every simba component in it.

## Server and build

`server.ts` serves `/assets/*` from `public/assets`, the Spectrum workflow icons at
`/icons/<Name>.svg` with their names at `/icons/index.json` — which the icon picker reads
through the library's own `loadIconNames` (`icon-loader.ts`), not with a fetch of its own — and
falls back to `index.html` for any other path, with `/assets/app.js` and `/assets/app.css`
rewritten to the hashed names from `manifest.json`. Hashed assets are served
`immutable, max-age=31536000`; everything else is `no-cache`.

Live reload is a build id, not a watcher on the client: `tools/dev.ts` rebuilds and writes
`public/assets/build-id`, `server.ts` polls that file every 400 ms and pushes it over SSE at
`/__dev`, and `main.imba` reloads the page when the id it receives differs from the first one it
saw — only under `NODE_ENV=development`, so nothing of it ships.

`tools/build.ts` hashes every file by content, writes guide and component chunks under
`chunks/`, and skips the Monaco build in `--dev` unless it is missing or `--monaco` is passed —
it takes a few seconds, and nothing else does.

## Highlighting, twice

Code *samples* go through `highlight.ts`: a small, dependency-free, lossless highlighter —
joining the tokens' text back together returns the input exactly, so copying a sample stays
exact. It colors what helps reading a snippet, not a full grammar, and an unknown language
falls back to no highlighting rather than guessing. The code *editor* is the other case: it
uses Imba's own grammar through Monaco. Don't try to share them.

## Pitfalls hit here

- **Bulk-editing CSS with a regex deletes more than you think.** A block-removal pass once took
  out `.isn-Swatch > span, .isn-Var-swatch > span { position: absolute; inset: 0 }` — a rule
  shared by two pages — and left the orphaned selector attached to the next rule, which broke
  the swatches and the palette creator on `/colors` at the same time. If a rule is shared,
  write the e2e test before the cleanup, and prove the test fails with the bug reintroduced.
- **A prop's `example` is where every preset starts.** Avatar's presets all came out as linked
  photos because `src` and `href` had examples; a preset that is meant to show the absence of
  something needs the example gone, not overridden.
- **The preset grid merges defaults through a throwaway playground.** A preset usually names
  two or three props, so showing it needs the same merge the interactive card does — hence
  `createPlayground(spec)` + `applyPreset` per preset in `PresetGrid`, rather than rendering
  `preset.values` directly.
- **`/preview` keeps its view in the URL** (`?view=presets`), and the default view deletes the
  parameter instead of writing `view=cards`, so a plain link stays plain.

## The Showcase page

`/showcase` is eleven whole screens, one tab each: the seven templates from the old
imba-spectrum site (Login, Mail, Dashboard, Cards, Playground, Forms, Music) and four newer ones
(Checkout, File browser, Admin table, Settings). Each lives in its own folder under
`src/showcase/<name>/` as `<name>.imba` and `<name>.store.imba`, wired with `connectStore`
like a component, so a template can be read and copied on its own. The page itself
(`docs/pages/showcase.imba`) holds nothing but which tab is open, kept in `?tab=`, and turns its
strip into the overflow picker below 1100px.

- **Each template has a Preview and a Code tab** (`?view=code`). The Code tab shows the
  template's own `.imba` files in the site's Monaco editor, read-only, one file at a time, with a
  Copy button. The text comes from `src/showcase/sources.generated.ts`, written by
  `bun run registry` next to the line counts, and the page imports it only when a Code tab first
  opens, so the ~110 KB stays out of the page's own chunk. In tests, Monaco draws spaces as
  no-break spaces: normalise before comparing text.
- **"Implemented in N lines" is generated.** `bun run registry` counts the `.imba` lines in each
  template folder into `src/showcase/lines.generated.ts`, and `registry --check` in lint keeps it
  fresh. The folder has to exist before the registry runs.
- **Every word is in the locale files, demo data included** — names, subjects, album titles.
  `tools/showcase-locales.ts` writes `tools/showcase-locales/<lang>.ts` into the five locale
  files; edit the words there and re-run it. The other languages take names, addresses and album
  titles from `en.ts` rather than repeating them.
- **Icon names trip the "no page text" check** when written as `{ inbox: 'Email' }` or
  `cond ? 'Star' : 'StarFilled'`: a capitalised word after `: ` or `? ` reads as untranslated
  text. Write maps as `lookup('inbox=Email, drafts=FileText')` (`src/showcase/pretend.ts`) and
  pairs as `['Star', 'StarFilled'][+on]`.
- **A save that finds a problem throws a `ValidationError`.** Returning early from a Button's
  `action` counts as success, so the button says "Saved" over a form full of errors; the named
  error puts it back as it was while the fields say what to fix.
- **A breadcrumb that opens a folder in place is a button, not `href='#'`.** The router takes
  the link's click before the crumb's `@click.prevent` sees it.
- **Paging a sortable Table is the page's job.** The Table sorts the rows it was given, which is
  one page of them; the admin template sets `sortRows=no`, reads `sortColumn` and
  `sortDirection` from the Table's store, and sorts everything before slicing a page.
- **The pictures** are in `public/images/showcase/`, resized from the old site's assets; the
  Dashboard's chart is a placeholder until simba has a Chart (TODO.md).
