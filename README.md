# simba

The next version of **imba-spectrum**: Imba components styled by [Adobe Spectrum CSS](https://opensource.adobe.com/spectrum-css/), with a docs site where every component has a live preview, an options form, a two-way code editor, its API and Spectrum's `--mod-*` overrides.

Every component is three Imba files: the tag (`button.imba`), Spectrum's CSS copied into Imba (`button.styles.imba`) and a mobx-state-tree store that carries all of its data (`button.store.imba`).

The docs site has four guide pages, carried over from imba-spectrum:

| Page | What it does |
| --- | --- |
| `/get-started` | Install, compile, theme, icons, first button, stores, restyling |
| `/preview` | Every component on one page, with its presets and code |
| `/variables` | All ~3,500 Spectrum variables: search, kind filters, swatches, var() chains, shareable URL |
| `/colors` | Color studio: picker with opacity, formats, harmonies, colors from an image, saved palette, nearest Spectrum tokens |

It starts with the **Button** (plus the **Icon** and **ProgressCircle** it needs), the **docs page** and the **editor**. Everything else from imba-spectrum is still to be moved over, one component at a time.

It is a Bun workspace of two packages:

- **`packages/components`** (`simba`): the library. Its `dependencies` are only what the components need at runtime (Imba, mobx, mobx-state-tree, the workflow icons).
- **`apps/docs`**: the docs site. It depends on the library (`workspace:*`) and holds everything else: the docs pages, the editor (Monaco), the color studio's libraries, the server, and each component's docs spec and preview.

Imba is pinned to an exact alpha because each alpha can change the compiler's output. GitHub Actions runs `bun run check` and `bun run build` on every pull request (`.github/workflows/check.yml`).

It runs on the same toolchain as `framework-folder`: **Bun** (the version in `packageManager` in package.json; CI uses the same) + the Imba compiler plugin (`tools/imba-plugin.ts`), Biome and `bun test`.

```bash
bun install
bun run dev        # http://localhost:4444 — rebuilds on change and reloads the page
bun run test       # 71 unit tests (packages/ and apps/; `bun test` also works inside either folder)
bun run check      # biome + Imba globals + styles, types and registry up to date + typecheck + tests
bun run e2e        # browser smoke test of the built site (after `bun run build`; once: `bunx playwright install chromium`)
                   # includes a Button layout snapshot: `bun run e2e --update-snapshots` after an intended change
bun run new <name> # add a component: Spectrum package, styles, tag, store, docs, preview, types
bun run styles     # regenerate the .styles.imba files from the @spectrum-css packages
bun run types      # regenerate the .d.imba.ts types of the library's Imba modules
bun run registry   # regenerate the docs site's component list (docs + previews)
bun run test:scaffold  # check that `bun run new` still gives a working component (in a temp copy)
bun run test:package   # pack the library, install it in a fresh app outside the repo, build and render it
bun run package:pack   # the publishable tarball → dist/ (package:publish publishes it; CI does that on a v* tag)
bun run build      # production build of the docs → apps/docs/public/assets (hashed names + manifest.json)
bun run start      # serve the production build
bun run pr         # commit uncommitted changes and open a pull request (scripts/pr.zsh, needs `gh auth login`);
                   # TODO.md and paths in PR_KEEP_LOCAL are never committed
```

## What changed from imba-spectrum

| imba-spectrum | simba |
| --- | --- |
| Spectrum CSS converted by hand into Imba style files (`buttonStyles.imba`) | Same idea, `button.styles.imba`, but **generated** from the installed `@spectrum-css/*` package by `bun run styles`, checked for staleness by `bun run check`, and verified to give the same computed styles as Spectrum's own CSS. Upgrading Spectrum is `bun update` + `bun run styles`. |
| Props stored on each tag | One **mobx-state-tree store** per component (`button.store.imba`) carries all its data; pass your own (`<Button store=s>`) and change it from anywhere. |
| One page class per component (`buttonPage.imba`) with a hand-written options form and code template | One **doc spec** per component (`button.docs.ts`). The page, form, code, parser and URL state are all generated from it. |
| Code tab shows code | Code tab is **two-way**: edit the code and the preview and options follow; invalid code is underlined in the editor and the last valid state is kept. |
| Mod vars read from Markdown files | Mods come from the package's own `metadata.json`, show their live value and can be overridden (they appear in the code and the URL). |
| State lost on reload | The page URL holds every non-default value (`/components/button?variant=danger&size=L`), so a link reproduces the exact button. |
| `imba` CLI bundler | Bun bundler with the same Imba plugin as framework-folder. |

Kept from imba-spectrum: the Imba Monaco grammar and dark theme, the color-vision simulation filters, the theme switcher (now a mobx-state-tree store, saved in localStorage, with "System"), and the snake_case prop names.

## Layout

```
package.json                    workspace root: the scripts, Biome, TypeScript, Playwright
tools/                          every script: package.ts (pack/publish) · test-package.ts · imba-plugin.ts (re-exports the package's bun-plugin.ts) · preload.ts (Bun runs .imba) · spectrum-to-imba.ts (`bun run styles`)
                                · store-types.ts (`bun run types`) · docs-registry.ts (`bun run registry`) · new-component.ts
                                · check-imba-globals.ts · test-scaffold.ts
e2e/smoke.test.ts               browser smoke test of the built docs site
packages/components/            the library, `simba`
  src/
    index.imba                  everything: Button, Icon, ProgressCircle, theme, store helpers
    lib/store-tag.ts            store glue: `store` + one property per field on a tag, set/update/reset actions
    theme/
      theme.imba                tokens + page base (global css); re-exports theme-store.ts
      tokens.styles.imba        Spectrum tokens, generated
      theme-store.ts            mobx-state-tree store: light/dark/system, medium/large, ltr/rtl, Express → classes on <html>
    components/
      button/
        button.imba             the tag; re-exports everything from its store
        button.styles.imba      Spectrum button CSS (+ Express theme) as Imba, generated; the tag's own rules in its local section
        button.store.imba       ButtonStore: every field the button shows, plus derived views
        *.d.imba.ts             TypeScript types of the two Imba modules, generated
      icon/                     icon.imba · icon.styles.imba · icon.store.imba (also holds the loaded SVG) · icon-loader.ts
      progress-circle/          progress-circle.imba · progress-circle.styles.imba · progress-circle.store.imba
  test/                         stores, theme/icons, styles + conversion
apps/docs/                      the docs site
  server.ts                     Bun server: /assets, /icons/<Name>.svg, /icons/index.json, SPA fallback
  public/index.html
  tools/                        build.ts · dev.ts
  src/
    main.imba · app.imba        entry and shell (sidebar, routes)
    components/                 docs.generated.ts · previews.generated.imba (`bun run registry`)
    components/<name>/          <name>.docs.ts (props, presets, slots, events, mods: structure only) · <name>.preview.imba (renders the tag from playground values)
    i18n/                       index.ts (i18n-js setup, `t`, LOCALES) · locales/en.ts (every word the site shows)
    docs/
      spec.ts                   the DocSpec format, `defineDocs` (adds the spec's words from the locale) and value coercion
      rich.imba                 renders locale text with `code` and [links](/path)
      codegen.ts · parse.ts     values → Imba code, and Imba code → values
      playground.ts             mobx-state-tree store built from a spec (form, code, presets, URL)
      registry.ts               every documented component (list generated from src/components)
      doc-page.imba             the page: stage, presets, tabs
      pages/                    get-started · preview · variables (+ .store) · color-studio (+ .store)
      css-vars.ts · color-tools.ts  logic of the variables page and the color studio
      code-block.imba + highlight.ts (highlighted samples) · props-form.imba · icon-picker.imba (icon field with suggestions) · api-table.imba · mods-panel.imba · theme-switcher.imba · vision.imba · docs.css
    editor/                     code-editor.imba (Monaco tag) · monaco.ts (built separately) · imba-language (Monarch grammar from `imba/program`) · imba-dark-theme
  test/                         docs logic, pages, server
```

## Using a component

```imba
import { theme } from 'simba/theme'                 # the Spectrum tokens + the theme store
import { Button, createButtonStore } from 'simba/button'   # a component, with everything from its store

theme.apply!     # or put `spectrum spectrum--light spectrum--medium` on <html> yourself

# attributes: the tag keeps its own store

<Button @click=save> "Save"
<Button variant='danger' treatment='outline' icon='Delete'> "Delete"
<Button icon='Edit' hideLabel label='Edit'>
<Button pending> "Saving"
<Button href='/docs' variant='secondary'> "Docs"
<Button [--mod-button-border-radius:4px]> "Square-ish"

# or carry the data in a store you own, and change it from anywhere
const save = createButtonStore(label: 'Save', variant: 'accent')
<Button store=save @click=(save.setPending(yes))>
save.update(label: 'Saved', pending: no)      # the button re-renders

# attributes for the real <button> inside go through (name, value, form, title, aria-expanded,
# aria-controls, aria-haspopup, aria-pressed, aria-describedby, aria-current)
<Button aria-expanded=open aria-controls='menu-1'> "Menu"
<Button fullWidth type='submit'> "Create account"
```

`button.focus()` / `blur()` / `click()` reach the real button. A Button announces its outcome ("Sent", "Failed"), "Still sending…" and a rate limit's countdown to screen readers through a hidden live region next to the real button (a focused button's text change isn't announced by itself). Don't combine `type='submit'` with `action=`: one click would submit the form and run the action; in development the Button warns about it.

`import … from 'simba'` gives the theme, every store and the helpers, but no tags: a tag brings its CSS, so tags come one per component from `simba/<name>`, and an app's stylesheet only holds the components it imports. For a prototype, `import { Button, Icon, theme } from 'simba/all'` gives everything at once, with every component's CSS (Imba's CSS isn't tree-shaken, so unused components still count). Each component module re-exports everything from its store (`ButtonStore`, `createButtonStore`, `BUTTON_VARIANTS`, `internalPath` …), so import from the component, not from the `.store` file.

A Button with an `href` into the app (`/path`, `?query`, or a same-origin URL) that opens in the same tab renders `<a route-to=…>`, so the Imba router navigates without reloading. Other links (other sites, `mailto:`, `target='_blank'`) keep a plain `href`.

Icons are Spectrum workflow icons by name, fetched from `/icons/<Name>.svg` (served by `server.ts` from `@adobe/spectrum-css-workflow-icons`). Point them elsewhere with `setIconBaseUrl(url)`; `preloadIcons(['Save', 'Edit'])` fetches icons ahead so they don't pop in. Every SVG is cleaned against an allowlist before it reaches the page (drawing elements and geometry only: no scripts, event handlers, outside links or foreign content), so an icon server can't inject markup.

A ProgressCircle with `color='current'` is drawn in the surrounding text color (white on a photo, inside a button). With the system's "reduce motion" setting an indeterminate circle turns slowly instead of spinning.

## Component styles (`.styles.imba`)

Spectrum's CSS is copied into Imba by `tools/spectrum-to-imba.ts` (`bun run styles`). Each package becomes one file of `global css` rules beside the component:

```imba
# button.styles.imba (generated)
global css .spectrum-Button@focus-visible@after, .spectrum-Button.is-focused@after
	margin: calc((var(--mod-button-focus-ring-gap, var(--spectrum-button-focus-ring-gap)) + …) * -1)

global css @media(hover: hover)
	.spectrum-Button@hover
		background-color: var(--highcontrast-button-background-color-hover, …)
```

The converter keeps Spectrum's selectors, order and values. It only rewrites what Imba spells differently, or would change:

- `:hover :focus-visible :after …` → `@hover @focus-visible @after …`, `:not()` → `@not()`
- `transition: …` → its longhand properties (Imba turns the shorthand into its own tween system)
- `inset: 0` → `inset-block` + `inset-inline` (Imba's `inset` also sets `position: absolute`)

I checked the result in Chrome against Spectrum's own CSS: the same markup gives the same computed styles in every variant, size, state and theme. Don't edit the generated part; `bun run check` fails when it no longer matches the installed package. A component's own rules go in a **local section** at the end of the same file, which `bun run styles` keeps and the check ignores. Every component keeps all of its styles there; the tag files (`button.imba`, `icon.imba`, `progress-circle.imba`) have no `css` of their own:

```imba
# button.styles.imba
# … generated Spectrum rules …

# ==== Local styles of the Button tag (kept by `bun run styles`) ====
global css .isn-Button
	display: inline-flex
	vertical-align: middle

global css .isn-Button .spectrum-Button.is-pending
	cursor: default
```

Start every local selector with the tag's class (`.isn-Button`): that keeps the rules on that component and lets them override the Spectrum rules they refine.

Restyle through Spectrum's `--mod-*` custom properties (the docs page lists them) rather than by overriding `.spectrum-*` selectors.

The Button's local section also adds variants Spectrum doesn't have (`success`, `danger` and `info` on Spectrum's positive, negative and informative tokens, `warning` on its yellow scale; `light` and `dark` on its fixed static white and black colors, in place of the `staticColor` option; Spectrum's own `negative` is replaced by `danger`). A pending button keeps its own colors, slightly faded, with the spinner next to the label, instead of Spectrum's disabled grey and hidden label. With `action=` the Button runs a function on click and goes pending → success (`successLabel`, `successDuration`), or → error when it throws or runs past `timeout` (`errorLabel`, `errorDuration`; the function gets an `AbortSignal` for the timeout). `run` also retries network and 5xx errors (`retries`), shows a warning for a partial result (`{ warning }`), says "Still sending…" (`slowAfter`, `slowLabel`), counts down after a rate limit (`retryAfter` on the error, `waitLabel`), can be cancelled (`cancel()`), fails at once when offline, and passes an idempotency key for every attempt. The docs' Form submit guide shows every case in a form against a pretend server.

## Component stores (`.store.imba`)

Every component keeps all of its data in a mobx-state-tree store, and the tag only renders from it:

```imba
# button.store.imba
export const ButtonStore = types.model('ButtonStore', {
	variant: types.optional(types.enumeration('ButtonVariant', BUTTON_VARIANTS), 'accent')
	…
}).views(do(store)
	{
		get inert
			store.disabled or store.pending
		…
	}
).actions(do(store)
	{
		...storeActions(store)      # set(key, value) · update(values) · reset()
		setPending: do(value) store.pending = !!value
	}
)
```

- `<Button store=s>` uses your store; without one the tag creates its own. Either way every attribute (`variant=`, `label=` …) reads and writes the store. Put `store=` first when mixing them.
- The tag re-renders when anything its render reads changes, wherever the change comes from: store fields, views, and volatile state (a loaded icon), like mobx-react's `observer`.
- `set` / `update` ignore values the model doesn't accept (an unknown variant, a string for a boolean) and `null` restores the default, so the store always holds something Spectrum can draw. In development they say so in the console (`ButtonStore.variant can't be "negative" (one of "accent", …)`, `ButtonStore has no "sucessLabel"`); production builds, where the bundler replaces `process.env.NODE_ENV`, stay quiet. `storeWarnings.enabled` switches it.
- Derived values the template needs (`inert`, `isLink`, `accessibleLabel`, `announcement` …) are views on the store, so they are computed once and can be tested without a DOM (`packages/components/test/stores.test.ts`).
- Naming: everything is camelCase (`hideLabel`, `pendingLabel`, `isRoute`, `setPending`), in stores, tags, the docs specs and the URLs.
- `connectStore(Tag, Model)` in `packages/components/src/lib/store-tag.ts` wires a tag to its model: the `store` property, one property per field, and re-rendering whenever what the render reads changes (its render runs under a mobx `Reaction`). A component's tag file needs nothing else (its own `mount`/`unmount` still run).
- `export const createButtonStore = storeFactory(ButtonStore)` gives every component the same loose constructor.

## TypeScript types (`.d.imba.ts`)

TypeScript can't read Imba, so `bun run types` (tools/store-types.ts) writes a `<name>.d.imba.ts` next to each of the library's Imba modules, which TypeScript uses for `import … from './button.imba'` (`allowArbitraryExtensions`). It loads each module and describes what it exports: a model's fields become a `ButtonProps` interface (with the enum values as literal types), the instance gets the views and actions, `createButtonStore` takes loose values, constants become literal tuples. `bun run check` fails when they are out of date.

Views and actions whose type can't be read from a default instance (`null`, a function) state it in a comment at the end of their line:

```imba
get routePath # type: string | null
setPending: do(value) store.pending = !!value # type: (value: boolean) => void
```

## Theme store

`packages/components/src/theme/theme-store.ts` is a mobx-state-tree model (`ThemeModel`); `theme` is the page's instance, created by `createTheme()`.

```imba
import { theme } from 'simba/theme'

theme.apply!                  # writes classes + dir on <html> and keeps them in sync
theme.set('color', 'dark')    # 'light' | 'dark' | 'system'; also 'scale', 'dir', 'express' (same set/update/reset as the component stores)
theme.resolvedColor          # 'light' | 'dark' after resolving 'system'
theme.state                   # snapshot { color, scale, dir, express } — saved to localStorage
const off = theme.subscribe do(state) imba.commit!
```

`applyLanguage('ja')` sets `lang` on <html> and the `lang-cjk` class that switches Spectrum to its CJK typeface (Chinese, Japanese, Korean; `isCjkLanguage(code)` tells which). Call it when the app's language changes.

`createTheme(initial, storage)` makes another instance (pass `storage: null` for one that isn't saved). Invalid values are ignored, so a stale localStorage entry can't break start-up.

## Adding the next component

Read [COMPONENT_NOTES.md](COMPONENT_NOTES.md) first: the recipe, the conventions, the checklists and the pitfalls we've hit so far.

```bash
bun run new checkbox                          # package defaults to @spectrum-css/<name without dashes>
bun run new action-button --spectrum actionbutton
```

`tools/new-component.ts` installs the Spectrum package, adds it to `SOURCES`, generates `<name>.styles.imba` with a local section, writes the tag, the store, the docs spec and the preview, exports the tag from index.imba, and regenerates the docs registry and the types. The new component already has a docs page at `/components/<name>` and is covered by the style tests. `bun run test:scaffold` (also in CI) checks that this keeps working. Then:

1. Render Spectrum's markup in `<name>.imba` from `store`, and add the component's fields and views to `<name>.store.imba`.
2. Describe the fields in `apps/docs/src/components/<name>/<name>.docs.ts` and add presets, and their words under `components["<name>"]` in `apps/docs/src/i18n/locales/en.ts`. `apps/docs/test/specs-match-stores.test.ts` fails until every store field is documented with the same kind, enum options and default; `test/i18n.test.ts` fails until each has its description (and each new enum value its label in `docs.values`).
3. Add store tests to `packages/components/test/stores.test.ts`, then `bun run types && bun run check`.

## Docs site languages

The docs site's text goes through [i18n-js](https://github.com/fnando/i18n): no page text is written in the code (`test/i18n.test.ts` checks), only `t("area.key")`. English (`locales/en.ts`) is the only language so far and the fallback for anything untranslated. Code samples stay as written.

To add a language:

1. Copy `apps/docs/src/i18n/locales/en.ts` to `locales/<code>.ts`, type it `const de: Messages = {…}` and translate the values. Keep the keys, the `%{…}` placeholders, `one`/`other` plural forms, and the `code` and [link](/path) markup.
2. Add it to `LOCALES` in `i18n/index.ts`: `de: { name: "Deutsch", messages: de }`.

A language picker appears in the header once there are two. The choice is saved in localStorage; the first visit follows the browser's languages. The library itself has no dependency on this: its only built-in word, the Button's `pending`, is a store field (`pendingLabel`) apps set in their own language.

## Installing and publishing the library

The library is published to GitHub Packages as `@illogikal/simba` and installed under its plain name (`bun add simba@npm:@illogikal/simba`), so imports stay `simba/…`. The registry setup for bun, npm, pnpm and yarn, and the build plugin it ships (`simba/bun-plugin`), are on the docs site's **Get started** page (`apps/docs/src/docs/pages/get-started.imba`). To release: bump `version` in `packages/components/package.json`, merge, then push a tag `v<version>`; `.github/workflows/publish.yml` checks the tag matches, runs `bun run check` and publishes. `bun run test:package` (also in CI) installs the packed tarball into a fresh app outside the repo, builds it with the shipped plugin and checks a Button renders styled in Chromium.

## Dependency updates

Dependabot (`.github/dependabot.yml`) opens weekly PRs: the Spectrum packages together, the dev tools together, Imba and Playwright on their own. CI runs on each.

- **A Spectrum package changed:** `styles --check` fails. Check out the PR branch, run `bun run styles` (and `bun run e2e`: the Button layout snapshot shows if anything moved), and commit the regenerated `.styles.imba` files.
- **Imba changed:** it's a pinned alpha, so check the docs site in the browser too (`bun run dev`). The compiler's output can change between alphas.
- **Playwright changed:** CI downloads the matching Chromium; locally run `bunx playwright install chromium`.

A pre-commit hook (`.githooks/pre-commit`, turned on by `bun install`) runs Biome on the staged files and checks the generated component lists, so formatting slips fail before CI does. Skip it once with `git commit --no-verify`.

## Imba notes

- A method that returns markup and is called inside another tag's render (`def body … <>…`) fails at runtime with "registerFunctionalSlot is not a function" in this Imba version. Use a sub-tag instead (see `PropControl` in `props-form.imba`).
- `<select value=…>` is set before its options exist; also mark the option with `selected=`.
- `list=` on `<input>` is a read-only DOM property; set it as an attribute after render.
- `aria-label=null` (any attribute without a DOM property) is written as the text "null". Use the DOM property instead: `ariaLabel=null` removes the attribute. Same for `href`/`target` on links: render a separate branch without them.
- In mobx-state-tree callbacks, name the parameter `store`, not `self` (`views(do(store) …)`): `self` is reserved in Imba.
- Inside `css`, Imba rewrites some names: `transition` and `inset` are shorthands of its own, and colour keywords such as `transparent` can be turned into theme colours. `tools/spectrum-to-imba.ts` already handles this; watch for it in hand-written local styles.
- Imba's compiler crashes on the `:lang(ja)` selector; write `@lang(ja)`. The style converter does this for Spectrum's CSS (first needed by `@spectrum-css/checkbox`).
- Imba raises specificity: global css gets `:not(._0)`, scoped css gets `:not(#_)`. Spectrum fixes in a Local styles section may need a matching selector to win.
- The router catches clicks on any `<a href>` without `://` and without a `target`, including `mailto:` and `tel:`. Give such links the `external` class (the Button does). In-app links should use `route-to`; the Button picks it automatically for internal hrefs (`internalPath` in `button.store.imba`).
- `a?.b` is not optional chaining in Imba; use `a..b` / `a and a.b`. `bun run lint` fails if a global such as `fetch` compiles to `this.fetch`.
