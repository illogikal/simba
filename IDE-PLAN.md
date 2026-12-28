# A page builder in the browser

Building a site out of the components, with your own components, assets, data, a real editor,
recorded sessions and more than one person editing at once.

This is a plan, not a decision. Where it names a dependency or a shape, that is a recommendation
with its reason beside it, so the reason can be argued with.

## Decided

| | | Consequence |
| --- | --- | --- |
| **A site**, not a page | Pages, routes, shared layouts | The document root holds pages; a layout needs an *outlet* node |
| **No breakpoints** | One value per prop | The components stay responsible for being responsive. Much the simplest prop schema |
| **Repeaters and fetched data** | A node can repeat over a list; a list can come from a URL | A second node kind, a dataset store, and **the sandbox is needed early, not late** |
| **Its own app** | `apps/ide` beside `apps/docs` | Keeps the docs build lean; the component manifest must be shared between them |
| **No audio** in recordings | Code and cursor only | The recording is the update log and nothing else — no second track to synchronise |
| **Export does not build** yet | A readable zip | Shaped so a `package.json` and a build can be added without changing the generator |
| **Fixed routes** now, parameters later | `route` is a plain string | Bindings must carry a scope from day one, so `route.*` slots in without a migration |
| **Keys resolved outside the document** | `$API_KEY`, held locally | A secrets store that is *not* part of the Yjs doc — and fetching moves to the editor |
| **Cached sample, with refresh** | The canvas never fetches on its own | Refresh is deliberate; the sample is the editing surface and the field-picker source |
| **Named slots** in layouts | `header`, `sidebar`, `main` | A page has several roots, one per slot — and the canvas cannot use Imba's own slots to do it |
| **A route table**, no router yet | The zip lists routes | The router arrives with the `package.json`, not before it |
| **MST is the app's store; Yjs is the project's** | The line is content versus everything else | No bridge between them — MST holds ids, not nodes |

## What already exists

Four of the five hard parts are built, which is why this is worth doing now rather than later.

| Piece | Where | State |
| --- | --- | --- |
| Code editor | `apps/docs/src/editor/` | Monaco, its own lazily-loaded bundle, Imba grammar, language config, two themes, error squiggles, debounced `change`, and it holds back `value` while focused so it never fights the typing |
| Component catalogue | `tools/docs-registry.ts`, `docs.generated.ts` | Every component has a `DocSpec`: typed props, enums, defaults, samples, presets |
| Property controls | `apps/docs/src/docs/props-form.imba` | A control per prop type, including sectioned multi-select over long lists |
| Dynamic rendering | `<{Tag}>` throughout | `doc-page`, `preview`, `showcase` already render a component held in a variable |
| Code round trip | `codegen.ts`, `parse.ts` | Values to an Imba snippet and back, with errors and warnings — for one tag |
| Styling | theme studio | Global, persisted, importable, exportable, with undo |
| Composition, proven | `apps/docs/src/showcase/` | Eleven whole screens, and `sources.generated.ts` already holds every template's files as data |

Two things do not exist and are the real work: **a sandbox** (there is no `iframe` anywhere in the
app) and **anything shared between people** (no server routes beyond static files, no CRDT).

## The one decision that changes everything else

Of the things asked for, four are usually treated as separate features:

- undo and redo
- recorded sessions you can pause, edit and fork
- sharing a site with someone
- two people editing at once

They are the same feature. All four are a question of *how a change to the document is
represented*. If a change is an opaque "the tree is now this", you get none of them without
building each one. If a change is a small, ordered, mergeable fact about the document, you get all
four from one structure:

- **undo** is reverting the last facts you authored
- **a recording** is the fact log with timestamps — replaying it *is* the screencast, and because
  each frame is a real document you can stop at any point and keep editing, which is exactly
  Scrimba's trick
- **sharing** is sending the log
- **collaboration** is two logs merging without a referee

So: **make the document a CRDT from the first commit.** Concretely, [Yjs](https://yjs.dev) — a
`Y.Map` per node, a `Y.Array` for children, `Y.Text` for any code file.

This is the one thing in this plan that cannot be deferred. Retrofitting a CRDT onto a
mobx-state-tree document is not a refactor, it is a rewrite of every action, every view and every
test that touches the tree. Everything else here can be built in any order.

What it costs: the theme studio's `UndoManager` pattern does not carry over. `Y.UndoManager` takes
its place, with the same shape — scoped to an origin, so your undo does not undo someone else's
work, which is the behaviour you want anyway and which `mst-middlewares` cannot express.

What it does not cost: MST stays exactly where it is. Nothing about `connectStore` changes.

### The line between the two stores

**MST is the store for the whole app. The Yjs document holds one thing: the project** — the site,
its pages and what is on them.

That boundary is what makes this cheap, and it is worth being exact about why. The usual difficulty
with "MST plus a CRDT" is keeping a typed tree and a merging tree in step: patches translated both
ways, loops prevented by origin tagging, and document models forced to be permissively typed
because a merge can produce a state `types.model` would refuse. None of that arises here, because
**MST never holds page content**. It holds *ids*. The canvas reads the Yjs document directly, and
asks the MST store only which page is open and what is selected.

There is no binding to write, no bridge to maintain, and no second source of truth. The two stores
hold disjoint things.

| In MST — per person, per session, never shared | In the Yjs project — the site itself |
| --- | --- |
| Which project is open, which page, what is selected | `pages`, `layouts`, `datasets`, `theme` |
| Panel and tab state, filters, the palette | Every node: `component`, `repeat`, `slot` |
| Fetch status: in flight, failed, last refreshed | Dataset definitions, `$NAME` references and all |
| Object URLs resolved from asset blobs | The asset manifest: id, name, type |
| Collaborator presence and cursors (later, over awareness, not the doc) | `sample`, so every editor sees the same shape |

Three placements are worth justifying, because each could plausibly go the other way:

- **`sample` is in the project, not MST.** It is what the field pickers read, so putting it in the
  document means a collaborator binding a prop sees the same shape without fetching anything. The
  *status* of a fetch is per-person and stays in MST.
- **Asset blobs are in IndexedDB, their manifest in the project.** A reference has to resolve for
  everyone; the bytes are local until there is a backend.
- **Secrets are in neither.** A separate local store, as above — in the project they would be in
  the update log, and in MST they would have no reason to be.

`Y.UndoManager` therefore scopes itself correctly without being told to: it covers the project, so
changing a filter or selecting a node is not undoable, and editing the site is.

**The app store has to be a module-level singleton, following `themeOverrides`.** The docs app
holds both patterns and they look alike at the call site: `themeOverrides` is a module-level const
created once on import, and survives navigation; `ColorStudioPage`'s `studio` is a tag field
initializer, and does not, because `app.imba` renders `<{Page} key=path>` and a changed key rebuilds
the tag. A root store written as a tag field would be silently reset on every navigation and read
as lost state rather than a lifetime bug.

### Local now, server later

`y-indexeddb` persists the document locally today. `y-websocket` adds collaboration and sharing
later without touching the document model — the same updates over a different transport. That is
the whole reason to choose this now: "local now, backend later" and "realtime collaborative
editing" are only compatible if the data model is built for merging from the start.

## Architecture

```
┌──────────────────────── apps/ide (your origin) ────────────────────────┐
│  pages    palette    canvas          inspector    data    files        │
│  routes   manifest   <{Tag}> tree    props-form   sets    Monaco       │
│                         ▲                                              │
│     MST ── app state ───┤   open project, active page, selection,      │
│     (ids only)          │   panels, filters, fetch status, presence    │
│                         │                                              │
│                         │  the project: a Yjs doc                      │
│                         │  pages, layouts, nodes, datasets, assets     │
│                         ▼                                              │
│   y-indexeddb (now)     y-websocket (later)     zip export             │
└────────────────────────────────┬───────────────────────────────────────┘
                                 │  postMessage: document, assets, data
                  ┌──────────────▼──────────────┐
                  │  sandbox: a sandboxed iframe │
                  │  fetches, compiled code,     │
                  │  and the running site        │
                  └──────────────────────────────┘
```

Two renderers, and this is the part to keep honest: the canvas renders the tree in the editor's own
origin, using components already loaded there, so direct manipulation is immediate and nothing
needs compiling. The sandbox runs anything that is *code* — a fetch, a custom component. A static
page never starts the sandbox at all.

## The document

```ts
type Site = {
  pages: Page[];
  layouts: Layout[];
  datasets: Dataset[];
  theme: ThemeOverrides;      // the theme studio's shape, travelling with the site
};

type Layout = {
  id: string; name: string;
  slots: string[];                    // 'header', 'sidebar', 'main'
  root: Node;                         // containing one slot node per name
};

type Page = {
  id: string; name: string; route: string;   // a plain string today; parameters later
  layout?: string;
  roots: Record<string, Node>;        // one tree per slot the layout declares
};
```

Three node kinds, which is the significant change from a pure component tree — the renderer becomes
a switch on `kind` rather than a tag lookup:

```ts
type Node =
  // a component from the library, or one of yours
  | { kind: 'component'; id: string; component: string;
      props: Record<string, PropValue>; children: Node[] }

  // rendered once per item in a dataset; `child` is the template
  | { kind: 'repeat'; id: string; dataset: string; path?: string; child: Node }

  // layouts only: where a page's tree for that name goes
  | { kind: 'slot'; id: string; name: string };
```

**The canvas cannot use Imba's own slots for this, and that is not a limitation to discover at
stage 4.** Imba resolves `<slot name=…>` at compile time, which this repo has already recorded in
COMPONENT_NOTES.md. A layout whose slot names come from a document is not known to the compiler, so
the canvas resolves slots itself: rendering a `slot` node means looking up `page.roots[name]` and
rendering that tree. Codegen is the opposite case — it runs at generation time with the names in
hand, so the Imba it emits can use real slots with literal names.

`id` is stable for the node's life, so it can be a render key, a selection, an undo target and a
collaborator's cursor without any of them disagreeing. Never reused, never derived from position.

Stored as a `Y.Map` per node with a `Y.Array` of child ids, rather than a nested structure: moving
a node between parents is then two array edits that merge cleanly, where a nested move is a delete
and an insert that can duplicate under concurrent edits.

**Props reuse the existing spec wholesale.** The inspector is `props-form` pointed at the selected
node, so every control already works — including the structured-string props (`ComboBox`'s
`options`, `AddressForm`'s `fields`) that it already special-cases. No new controls, except one:
inside a repeater a prop can hold a binding rather than a literal.

```ts
type PropValue = Literal | { bind: string };   // 'item.title' — always scoped
```

**The scope prefix is not decoration.** Routes are fixed strings today and take parameters later,
so there will be a second thing a prop can bind to. If bindings start as bare paths and gain a
scope when `/product/:id` arrives, every binding in every saved document has to be rewritten. With
`item.` there from the first commit, `route.id` is a new scope and nothing migrates.

## Data

```ts
type Dataset = {
  id: string; name: string;
  source:
    | { kind: 'inline'; json: unknown }
    | { kind: 'fetch'; url: string; headers?: Record<string, string> };
                      // values may contain $NAME — never a literal secret
  sample: unknown;    // cached from the last successful fetch; the editing surface
};
```

`sample` is the part that is easy to leave out and painful to add later. The inspector needs a
*shape* to offer field pickers — so that binding a prop is choosing `title` from a list rather than
typing `item.title` and hoping. Caching the last successful response gives the editor that shape
without a live fetch on every load, keeps the canvas working offline, and means editing a
data-bound page never touches an API.

Secrets live in a **separate local store that is not part of the Yjs document** — IndexedDB,
per-browser, never synced, never in an update and therefore never in a recording or a
collaborator's copy. The document refers to `$API_KEY`; the store resolves it at the moment of a
fetch. The separation has to be structural rather than a convention, because anything that is in
the document is in the log, and the log is the sharing mechanism.

### Where the fetch happens, and why it is not the sandbox

The obvious place to fetch is the sandbox, since that is where "code" runs. It is the wrong place,
for two reasons that only became clear once keys moved out of the document:

- **The sandbox has no usable origin.** Without `allow-same-origin` its requests carry
  `Origin: null`, which most third-party APIs reject outright. The editor is a real origin, so its
  requests carry a real one — and a great many APIs that would refuse the sandbox will accept it.
- **The sandbox is where untrusted code runs.** Tier-2 components are compiled from whatever
  someone typed. A key delivered into the sandbox is a key that user code can read. Keeping
  fetching in the editor means credentials never enter the origin that runs other people's code.

So: **the editor fetches, resolves `$NAME` from the local store, caches the result in `sample`, and
passes the sandbox plain data.** The sandbox renders; it has no network duties and no credentials.

The cost is honest: tier-2 code cannot fetch for itself. It receives data from the document like
everything else. If that proves too limiting, the fix is a bridge message the editor performs on
its behalf — which also makes every request a user component makes visible and auditable, rather
than invisible inside an iframe.

CORS does not disappear. An API that allows no browser origin still needs a proxy, and that remains
the first thing a backend is genuinely required for. But it stops being the thing that makes
fetched data unusable before the server exists.

## Already built, and worth reaching for

Things in this repo that the IDE will want, so they are not invented twice. All of them exist and
are tested; none was written for the IDE.

**`simba/dom`** — `isImbaElement`, `imbaHost`, `ancestorsOf`, `componentIdOf`, `roundByDPR`,
`sideWithin`, `pointIn`. Built for the stage tools (STAGE-TOOLS-PLAN.md) and they answer the
canvas's constant questions: what is under the cursor, which component owns it, how to draw a
selection outline that lands on a device pixel, which side a label faces inside a scrolled panel.
`ancestorsOf(node, isImbaElement)` with `componentIdOf` is a selection breadcrumb — "Card, Flex,
Button" — which every builder has.

**`simba/wait`** — `waitForCondition` answers rather than throwing on a timeout, which is exactly
the sandbox watchdog this plan describes: a frame that may simply never reply. `waitForStable`
waits for a reading to settle, which is what a canvas that renders in waves needs before anything
measures it.

**`flatten` / `nest` / `merge`** in `apps/docs/src/i18n/overrides.ts` — a tree to dotted paths and
back. The document here is a tree, and addressing a node by path or diffing two documents is the
same operation. They are i18n-shaped only by where they live.

**`cssVars.resolve(element, name)`** in `simba/css-vars` — what a custom property actually computes
to on a given element. The reason it matters here is not plumbing: an inspector that reports
`padding 8px (--spectrum-button-padding-y)` tells a reader something only this project's inspector
could, and raw pixels do not.

**The theme studio's whole shape** — base values, a store of overrides, a lookup that prefers the
override, an exporter that writes them back, and a hash of the source each override was written
against so a stale one can be found. That is the document model this plan needs, already proven
twice: once for CSS variables, once for translations.

### Not built, and worth considering

- **LZ compression plus base64** (`pack_store` in `imba-spectrum`'s `support.imba`) for putting a
  small document in a URL. A Yjs update is binary, and a share link before any backend exists is
  precisely the case. Nothing needs it yet.
- **The `_json` suffix and the `true`/`false`/`yes`/`no` coercion** from
  `@setPropsFromImbaDataProps`, described below.
- **`MutationObserver`, a dozen lines of it**, if the canvas ever needs "when an element matching
  this appears". `imba-spectrum` uses `sentinel-js` for that; a third-party package at v0.0.7 is
  not worth it for a repo this dependency-light.

## Prior art for a page described as data

`imba-spectrum`'s `src/lib/config.imba` has `@setPropsFromImbaDataProps`, a decorator that reads
`data-imbaProps_*` off an element's dataset and applies them as props, coercing `true`/`false`/
`yes`/`no` and parsing a `_json` suffix. That is this plan's stage 2 problem in miniature — a tag
taking its props from data rather than from markup — solved once already, for server-rendered HTML.

Worth reading before writing the renderer. Not worth porting as it stands: it rewrites `mount` for
every element through a decorator, and this plan's renderer reads from a document rather than from
the DOM. The useful parts are the coercion rules and the `_json` convention.

## The runtime manifest

`tools/docs-registry.ts` writes generated *modules*, which a build consumes. The IDE needs the same
facts at runtime, and it is now a separate app, so it cannot simply import the docs app's internals.

Add one output: `manifest.generated.json`, built from the same `DocSpec`s the other outputs use —
which components exist, which props each takes, which accept children, which sample to drop in when
one is placed. Fetched once, cached, consumed by both apps.

The important part is that it is generated by the same tool, from the same source, as the rest. A
hand-maintained second list of components would be wrong within a week.

The loader for the actual tags is already `previews.generated.imba`'s pattern: a map of id to
`import()`. The canvas uses the same approach against the components themselves.

## Your own components

Two tiers, because they are different amounts of work and the first covers most of what the phrase
usually means.

**Tier 1 — a saved subtree.** A user component is a named tree plus a prop schema in the same
`DocSpec` shape the built-ins use. Instances are `custom:<id>` nodes; editing the definition updates
every instance. No compiler, no sandbox, and it lands in the palette and the inspector with no
special cases because it has the same shape as everything else. This is how Figma components work.

**Tier 2 — written in Imba.** The escape hatch, for what a tree cannot express: a component with
logic of its own, or a store.

This is viable, and measured rather than assumed:

- `imba/compiler` bundles for the browser with esbuild at **912 KB** — no node-only dependency
  pulled in, despite `imba`'s own deps including `chokidar` and `esbuild`.
- It **runs** in a browser and compiles a tag correctly: a four-line tag in, 1,199 characters of JS
  out, zero errors.
- Lazily loaded, like Monaco already is. A site with no custom code never pays for it.

The work it needs is not the compiler, it is **resolving what the compiler emits**. Its output
begins:

```js
import {__init__$, register$} from 'imba/runtime';
```

So compiled code must find `imba/runtime`, and `simba/button` and the rest, at runtime. An
[import map](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/script/type/importmap) in the
sandbox document, pointing those specifiers at the already-built bundles, is the clean way; blob
URLs with rewritten imports is the fallback if the map proves awkward.

## The sandbox

"Only me and the team, but sandboxed as if public" is the right instinct — not because a colleague
is a threat, but because an unsandboxed editor loses the document on the first runaway loop, and
because "we will add the sandbox before anyone else uses it" never happens.

- A `sandbox` iframe with `allow-scripts` and **not** `allow-same-origin`, so code gets an opaque
  origin: no access to your DOM, your IndexedDB or your localStorage. These two together are what
  makes it a sandbox; `allow-scripts` with `allow-same-origin` is no sandbox at all.
- Served from a **separate origin** if one is ever available, so a CSP violation in it cannot reach
  the editor. Until then the opaque origin does most of the work.
- A narrow `postMessage` protocol: the editor sends the document, asset URLs and already-fetched
  dataset contents in; the sandbox sends rendered size, console lines and errors out. No
  credentials cross, and nothing structural does either.
- A watchdog: if a render does not report back within a second or two, assume a loop, tear the
  iframe down and say so in the console pane. Without this one bad `while` ends the session.

## Assets

No backend, so: **IndexedDB**, not localStorage — 5 MB is localStorage's ceiling and the theme
store already lives there. Blobs keyed by id, referenced in props as `asset:<id>`, resolved to
object URLs at render time and revoked when the page closes.

Export writes a zip: the generated Imba, the assets beside it, and a manifest. Read-only for now,
but the generator should keep the file list and the content separate, so adding a `package.json`
and a build later is a new emitter rather than a rewrite.

When a backend arrives, `asset:<id>` resolves to a URL instead of a blob and nothing else changes —
which is the reason for the indirection rather than storing URLs in props.

## Recorded sessions

Nearly free, given the CRDT, and worth being precise about what it is: a Yjs document's updates are
an ordered byte stream. Appending `(timestamp, update)` to a log gives a recording; applying them in
order to an empty document replays it. Because every intermediate state is a real document rather
than a video frame, pausing and editing is not a feature to build — it is what the thing already is.

No audio track, so there is nothing to synchronise and no second clock — the log is the whole
recording.

The one honest caveat: the log grows with every keystroke. It needs compaction — periodic snapshots,
and dropping the fine-grained updates behind them — before a long session becomes a slow load.

## What to build, in order

Each stage ends with something that works. The early ones are chosen to prove the model is sound
before much is built on it; the sandbox has moved early, because fetched data needs it.

**0. Prove the model.** Take one Showcase template, express it as a node tree, render it with
`<{Tag}>`, and compare against the hand-written version. A day. If it does not come out identical,
everything downstream is wrong and it is cheap to find out now.

**1. The project document.** Yjs, the schema above, `y-indexeddb`, `Y.UndoManager`, and the MST app
store beside it holding ids only. No UI beyond a tree view and the existing `props-form`. The
foundation everything assumes, and the only stage that is hard to change later.

**2. The app.** `apps/ide`, the shared `manifest.generated.json`, the component loader, the shell.

**3. Canvas and inspector.** Select, drop, drag to reorder, delete, nest where the spec allows
children. Keyed by node id throughout.

**4. Pages, routes and layouts.** The slot node and the editor's own slot resolution, a page list,
navigation between pages in the editor.

**5. Code out.** Generalise `codegen.ts` from one tag to a tree, then to a site. The export is now
useful even with nothing else built.

**6. Tier 1 custom components.** Saved subtrees with their own props.

**7. Assets.** IndexedDB, `asset:<id>`, zip export.

**8. The sandbox, empty.** An iframe rendering a static site, with the message protocol and the
watchdog. Built before anything needs it, so the first fetch is not also the first test of the
sandbox.

**9. Datasets and repeaters, inline only.** JSON typed into the document, the repeat node, bindings
in the inspector. No network, so no CORS and no secrets yet — and the whole binding model gets
proven without them.

**10. Fetched data.** URLs, the local secrets store, `$NAME` resolution, the refresh button and the
sample cache — all in the editor. Errors surfaced in the console pane. Where the CORS question gets
its real answer, API by API.

**11. Tier 2.** The compiler, the import map, files and tabs in Monaco, errors mapped back to lines.

**12. Recording.** The update log, playback, compaction.

**13. Collaboration.** `y-websocket`, presence, cursors. The document already supports it; this is
transport and UI.

Stages 0 to 9 need no server. Stage 13 needs one but changes nothing built before it.

## What could go wrong

- **`<{Tag}>` and reordering.** A generic renderer that moves nodes will reuse the wrong element
  unless every node is keyed by its id. This repo has already been bitten by exactly this, in a
  `<select>` that would not reset — see COMPONENT_NOTES.md.
- **`connectStore` wraps `render` on every call.** A generic renderer must not wrap a connected tag
  a second time. Also in COMPONENT_NOTES.md, with what it costs.
- **CORS, as above.** Much less painful now that the editor fetches rather than the sandbox, but
  still the thing most likely to make stage 10 take longer than its estimate, and still API by API.
- **A secret leaking into the document.** The store being structurally separate is what prevents
  it; a convenience that writes a resolved value back into a dataset would quietly undo that, and
  it would be invisible until a recording were shared.
- **Page content drifting into MST.** The reason there is no bridge to write is that MST holds ids
  and nothing else. The first MST model that caches a node's props to save a lookup creates the
  second source of truth the boundary exists to prevent — and it will look like a harmless
  optimisation. Worth a note in COMPONENT_NOTES.md, and worth a test that the app store's snapshot
  contains no node content.
- **The manifest drifting from the components.** Only safe while generated by
  `tools/docs-registry.ts` from the same specs. A second source of truth is the failure mode — and
  now that two apps consume it, the temptation to keep a local copy is real.
- **Log growth.** Recording everything is cheap per keystroke and expensive per hour. Compaction is
  not optional, and it is easier to design in than to add.
- **Imba's compiler is alpha.** `2.0.0-alpha.254`. It compiles correctly in a browser today; worth
  pinning the version the IDE loads separately from the one the repo builds with, so an upgrade
  cannot break saved sites.
- **Two renderers disagreeing.** The canvas renders in your origin, the sandbox in an iframe. Any
  difference is a bug a user finds and nobody reproduces. Worth a test that renders one document
  both ways and compares.

## Open questions

Nothing blocks stage 0. What remains has a default taken, so silence is a valid answer.

- **How the canvas handles clicks.** Live components mean clicking a Button fires the Button.
  Default: a transparent hit layer for selection and drag, and a preview toggle that turns it off.
- **Accessibility warnings.** Default: a lint panel reading the same specs — a Button with no
  accessible name, a field with no label. Cheap, because the specs already know what is required.
- **Named versions.** Default: the recording plus an explicit snapshot, since compaction discards
  fine-grained history anyway.
- **Permissions in collaboration.** Default: none — anyone with the link edits. Right for a team,
  wrong for public. Revisit with the backend.
