# An app-wide store for the docs site

One MST store that survives navigation, and a way for tags to read it without wiring anything.

To be built before the IDE (see IDE-PLAN.md), because the IDE needs the same mechanism and it is
better proven here first, on an app that already works.

## Decided

| | |
| --- | --- |
| `reactive(Tag)` lives in `lib/store-tag.ts` | Exported beside `connectStore`, which calls it. One mechanism for the library, the docs app and later the IDE |
| The route is **mirrored** now, owned later | `imba.router` stays the navigator; reads centralise on the store so ownership is a one-file change |
| Theme overrides: **pointer in, document out** | The store holds `activeId`; the theme document stays its own singleton with its own undo |
| Page stores that should persist are **absorbed** | Palette and playground values move into the store; their typed models stay page-scoped |

## The problem today

Three stores, three lifetimes, and nothing that outlives navigation except one singleton:

| Store | Where | Lifetime |
| --- | --- | --- |
| `themeOverrides` | `docs/theme-overrides.store.imba` | Module-level const — survives navigation and reload |
| `playground` | built in `doc-page.imba`'s `setupPlayground` | Per component spec; disposed in `unmount`. State round-trips through the URL |
| `studio` | `ColorStudioPage`'s field initializer | Rebuilt every visit, because `app.imba` renders `<{Page} key=path>` and a changed key rebuilds the tag |

`app.imba` holds no store at all: `imba.router` is the navigation state, `navQuery` and `guidePages`
are plain tag fields, and `imba.router.pathname` is read directly in half a dozen places.

Two of those lifetimes are deliberate. The third — `studio` — is not a decision, it is a consequence
of a field initializer meeting a changing `key`. That distinction is the thing most likely to be
mistaken for state loss, and it is why this document starts with the mechanism rather than the shape.

## `reactive(Tag)`: half of `connectStore`, extracted

`connectStore(Tag, Model)` does two separable things:

1. **Wraps `render` in a mobx `Reaction`**, so whatever the render reads re-renders the tag when it
   changes — store fields, views, volatile state. Entirely generic: it tracks *any* observable read
   during the render, not only the tag's own store.
2. **Defines `store` and one accessor per model field** on the prototype, so `<Button variant='danger'>`
   and `<Button store=s>` both work.

Only the second is component-specific, and it is the reason `connectStore` is the wrong tool for an
app store: every slice of the app store would become a property on every tag that connected. The
first is exactly what app-wide state needs, and it is already written.

```ts
// lib/store-tag.ts

/** Renders the tag under a mobx Reaction: anything observable it reads re-renders it. */
export function reactive(Tag: { prototype: any; name?: string }) {
  const proto = Tag.prototype;
  if (proto[REACTIVE]) return;        // idempotent — see below
  proto[REACTIVE] = true;
  // …the Reaction wrapping of render, and the dispose in unmount, exactly as today…
}

export function connectStore(Tag, model) {
  reactive(Tag);                       // same behaviour as now
  // …store property and field accessors, unchanged…
}
```

**The guard is not a detail.** Today `connectStore` captures `proto.render` and reassigns it on every
call, so a second application wraps the wrapper — which is the already-recorded trap about never
calling it on a subclass of a connected tag (COMPONENT_NOTES.md). Making `reactive` idempotent fixes
that class of bug for both functions rather than documenting it again.

### What it replaces

A docs page becomes:

```imba
import { reactive } from 'simba/lib/store-tag'
import { app } from '../app.store'

export tag ThemePage
	def render
		<self> app.sidebar.query        # reads it; re-renders when it changes

reactive(ThemePage)
```

and these disappear:

```imba
#off = onSnapshot(themeOverrides) do imba.commit!      # theme-panel.imba
def unmount
	#off..call!
```

That is not only less code. A hand-written `onSnapshot` fires on **snapshot** changes only, so a
change to a view or to volatile state does not re-render — the Reaction catches both. Every manual
subscription in the docs app is a latent instance of that bug.

## The store

`apps/docs/src/app.store.imba`, beside `app.imba`, following the shape `createThemeOverrides`
already established — a factory for tests, a singleton for the app:

```imba
export def createAppStore storage = pageStorage!
	# …read the persisted slices, create, wire persistence…

# One store for the whole site.
export const app = createAppStore()
```

A bare module singleton is hostile to tests; the factory is what makes it testable, and the repo has
already solved this once. Copy it rather than reinvent it.

```
AppStore
├── route      path, and the derived docId / guide for the current path
├── nav        the component search box, the sidebar filter and its highlight
├── theme      activeId — a pointer, nothing more (see below)
├── colors     the palette, absorbed from ColorStudioPage
├── specs      remembered playground values, by spec id (see below)
└── ui         language, and whatever else is genuinely app-wide
```

### Route: mirrored, not owned

`imba.router` stays the navigator. The store listens and copies:

```imba
imba.router.on('change') do app.route.went(imba.router.pathname)
```

Two things know the route, which is the cost. The benefit is that nothing about `route-to`, the
sidebar's `value=`, or `router.go` changes in this piece of work.

What makes ownership cheap later is **centralising the reads now**. `app.imba` currently calls
`imba.router.pathname` in six-plus places, and `docIdForPath` / `GUIDES.find` beside several of them.
Those become views on the store — `app.route.path`, `app.route.docId`, `app.route.guide` — so the day
navigation moves into a store action, one file changes instead of six call sites.

### Theme: the pointer, not the document

`app.theme.activeId` and nothing else. `themeOverrides` stays its own singleton.

The reasoning is the boundary drawn in IDE-PLAN.md: the app store holds app state, and a *document*
the user authors stays outside it. Theme overrides are a document — they have an undo stack, a
change log with timestamps, an export format with a file comment, and an import that reads it back.
None of which the route or a sidebar filter needs.

Nesting it was considered and has two real costs, recorded here so the question is not reopened from
scratch:

- **`UndoManager` attaches to the root of the tree it is in.** Nested under the app store it would
  record every app change — route, filter, language. Overridable with `targetStore` through
  `getEnv`, but then correct scoping becomes mandatory configuration that fails silently when
  wrong, where today it is free.
- **`maxHistoryLength` reaches `UndoManager` through `getEnv`, and an env is per-tree, fixed at
  root creation.** Nesting puts theme-specific keys in the app's environment.

Plus: one snapshot watcher over a combined tree rewrites the whole theme payload — themes, 25
history entries and all — on every sidebar keystroke, so the slice would need its own watcher
anyway; and `createThemeOverrides(null)`, which the seven describes in
`apps/docs/test/theme-overrides-store.test.ts` rely on, would become `createAppStore(null).theme`,
since an MST node belongs to exactly one tree and cannot be built detached and attached later.

When the IDE arrives, themes and projects are then handled alike: a document, with the app store
holding only which one is open.

### Absorbing the page stores

**The palette is easy.** `app.colors.palette`, and `ColorStudioPage` reads it. The store already
persists to its own key; that key moves into the app store's persisted set.

**The playground is not, and the reason is worth stating.** `playgroundModel(spec)` builds *a
different model type per component* — the fields depend on that spec's props. So playground state
cannot be a `types.map` of one model: MST maps hold a single type.

The resolution keeps the typed model where it is and persists only the values:

```imba
# in the store
specs: types.map(types.frozen())     # spec id → the playground's last snapshot
```

`doc-page` keeps building its own typed `playgroundModel(spec)` store, and hydrates it from
`app.specs.get(spec.id)`. Nothing about the typed model, `applyCode`, or the generated props changes.

**Precedence on load matters, and should be written down before it is guessed at:**

1. the URL's query, when there is one — a shared link must win, or a link does not mean what it says
2. the remembered snapshot for that spec
3. the spec's defaults

## Other features worth having

**Persistence declared per slice, not hand-rolled per store.** Today each store repeats its own
try/catch localStorage dance. The factory should take a list of which slices persist and under which
key, and wire one watcher per persisted slice — `route` and transient `nav` state persist nothing,
`colors`, `specs`, `theme.activeId` and `ui.language` persist. Per-slice watchers rather than one
tree-wide watcher, so a keystroke in one slice does not rewrite another.

**The URL treated as a peer of storage.** `doc-page` already round-trips playground state through
query params with `writeUrl!` and `loadQuery`. If a slice can declare that it syncs to the URL, that
machinery stops being bespoke — and it is the same mechanism the IDE will want for sharing a project.

**`storeWarnings` reuse**, so a typo'd slice key warns in development the way a typo'd prop already
does.

**`globalThis.document` guards**, as `createThemeOverrides` does, since there is a server-render path
(`reflectAria`, `server-dom.ts`).

**No `reset()` on the app store.** `storeActions`' `reset` is `applySnapshot(store, {})`; on a root
store that is a reset of everything at once, which nothing needs and something will eventually call
by accident.

## Order of work

1. **`reactive(Tag)` extracted**, `connectStore` calling it, idempotency guard added. No behaviour
   change; the full suite should pass untouched. Land this alone.
2. **The store, with `route` and `nav` only.** Centralise `app.imba`'s route reads onto views.
3. **`reactive` applied to the docs pages**, deleting the manual `onSnapshot`/`unmount` pairs.
4. **`theme.activeId`**, and `themeOverrides` left otherwise alone.
5. **`colors.palette` absorbed**, `ColorStudioPage`'s field initializer removed.
6. **`specs` absorbed**, with the precedence above and a test per rung of it.
7. **Declared persistence**, replacing the per-store storage code.

Stages 1 to 3 are the valuable half: they remove a bug class and give the IDE its mechanism. Stages 5
to 7 are tidying that can wait if something more interesting appears.

## What could go wrong

- **Double-wrapping.** The idempotency guard is the fix, and it needs a test that applies `reactive`
  twice and asserts one render per change.
- **A page tag getting both `reactive` and `connectStore`.** The guard covers it; worth asserting.
- **Two things knowing the route.** Mirroring's cost. Contained as long as reads go through the
  store's views and nothing reads `imba.router.pathname` directly again — worth a lint note.
- **Over-rendering.** A Reaction re-renders a tag when *anything* it read changes, so a page that
  reads a broad view re-renders more than one that reads a narrow field. Views should stay narrow.
- **The singleton in tests.** Anything importing `app` rather than taking a store gets the shared
  instance. Pages should read the singleton; anything with tests should take it as a prop or
  construct via the factory.
- **Absorbing too much.** The point is state that must outlive navigation. A page's transient state
  — a dialog being open, a hovered row — belongs on the tag, and moving it into the app store makes
  navigation leak state between visits rather than preserving anything useful.
