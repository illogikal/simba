# imba-spectrum-next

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

The package's `dependencies` are only what the components need at runtime (Imba, mobx, mobx-state-tree, the workflow icons). The docs site's extras (Monaco, node-vibrant, tinycolor2) are devDependencies, so build the docs site with them installed. Imba is pinned to an exact alpha because each alpha can change the compiler's output. GitHub Actions runs `bun run check` and `bun run build` on every pull request (`.github/workflows/check.yml`).

It runs on the same toolchain as `framework-folder`: **Bun** + the Imba compiler plugin (`tools/imba-plugin.ts`), Biome and `bun test`.

```bash
bun install
bun run dev        # http://localhost:4444 — rebuilds on change and reloads the page
bun run test       # 68 tests
bun run check      # biome + Imba globals + styles up to date + typecheck + tests
bun run styles     # regenerate the .styles.imba files from the @spectrum-css packages
bun run build      # production build → public/assets
bun run start      # serve the production build
bun run pr         # commit uncommitted changes and open a pull request (scripts/pr.zsh, needs `gh auth login`)
```

## What changed from imba-spectrum

| imba-spectrum | imba-spectrum-next |
| --- | --- |
| Spectrum CSS converted by hand into Imba style files (`button_styles.imba`) | Same idea, `button.styles.imba`, but **generated** from the installed `@spectrum-css/*` package by `bun run styles`, checked for staleness by `bun run check`, and verified to give the same computed styles as Spectrum's own CSS. Upgrading Spectrum is `bun update` + `bun run styles`. |
| Props stored on each tag | One **mobx-state-tree store** per component (`button.store.imba`) carries all its data; pass your own (`<Button store=s>`) and change it from anywhere. |
| One page class per component (`button_page.imba`) with a hand-written options form and code template | One **doc spec** per component (`button.docs.ts`). The page, form, code, parser and URL state are all generated from it. |
| Code tab shows code | Code tab is **two-way**: edit the code and the preview and options follow; invalid code is underlined in the editor and the last valid state is kept. |
| Mod vars read from Markdown files | Mods come from the package's own `metadata.json`, show their live value and can be overridden (they appear in the code and the URL). |
| State lost on reload | The page URL holds every non-default value (`/components/button?variant=negative&size=L`), so a link reproduces the exact button. |
| `imba` CLI bundler | Bun bundler with the same Imba plugin as framework-folder. |

Kept from imba-spectrum: the Imba Monaco grammar and dark theme, the color-vision simulation filters, the theme switcher (now a mobx-state-tree store, saved in localStorage, with "System"), and the snake_case prop names.

## Layout

```
server.ts                       Bun server: /assets, /icons/<Name>.svg, /icons/index.json, SPA fallback
public/index.html
src/
  index.imba                    library entry: Button, Icon, ProgressCircle, theme
  main.imba · app.imba          docs site entry and shell (sidebar, routes)
  lib/store-tag.ts              store glue: `store` + one property per field on a tag, set/update/reset actions
  theme/
    theme.imba                  tokens + page base (global css)
    tokens.styles.imba          Spectrum tokens, generated
    theme-store.ts              mobx-state-tree store: light/dark/system, medium/large, ltr/rtl, Express → classes on <html>
  components/
    button/
      button.imba               the tag (no css: all styles are in button.styles.imba)
      button.styles.imba        Spectrum button CSS (+ Express theme) as Imba, generated; the tag's own rules in its local section
      button.store.imba         ButtonStore: every field the button shows, plus derived views
      button.docs.ts            doc spec: props, presets, slots, events, mods
      button.preview.imba       renders the tag from playground values
    icon/                       icon.imba · icon.styles.imba (+ local section) · icon.store.imba (also holds the loaded SVG) · icon.docs.ts · icon-loader.ts
    progress-circle/            progress-circle.imba · progress-circle.styles.imba (+ local section) · progress-circle.store.imba · progress-circle.docs.ts
  docs/
    spec.ts                     the DocSpec format and value coercion
    codegen.ts · parse.ts       values → Imba code, and Imba code → values
    playground.ts               mobx-state-tree store built from a spec (form, code, presets, URL)
    registry.ts · previews.imba every documented component
    doc-page.imba               the page: stage, presets, tabs
    pages/                      get-started · preview · variables (+ .store) · color-studio (+ .store)
    css-vars.ts · color-tools.ts  logic of the variables page and the color studio
    props-form.imba · api-table.imba · mods-panel.imba · theme-switcher.imba · vision.imba
    docs.css                    site layout on Spectrum tokens
  editor/
    code-editor.imba            Monaco tag: debounced `change`, issue markers, theme-aware
    monaco.ts                   Monaco bundle (built separately, loaded on first use)
    imba-language.imba · imba-grammar.imba · imba-dark-theme.imba
tools/                          spectrum-to-imba.ts, imba-plugin.ts, build.ts, dev.ts, preload.ts, check-imba-globals.ts
test/                           docs logic, stores, theme/icons, styles + conversion, server
```

## Using a component

```imba
import { Button, createButtonStore, theme } from 'imba-spectrum-next'   # also brings the Spectrum tokens

theme.apply!     # or put `spectrum spectrum--light spectrum--medium` on <html> yourself

# attributes: the tag keeps its own store

<Button @click=save> "Save"
<Button variant='negative' treatment='outline' icon='Delete'> "Delete"
<Button icon='Edit' hide_label label='Edit'>
<Button pending> "Saving"
<Button href='/docs' variant='secondary'> "Docs"
<Button [--mod-button-border-radius:4px]> "Square-ish"

# or carry the data in a store you own, and change it from anywhere
const save = createButtonStore(label: 'Save', variant: 'accent')
<Button store=save @click=(save.setPending(yes))>
save.update(label: 'Saved', pending: no)      # the button re-renders
```

Icons are Spectrum workflow icons by name, fetched from `/icons/<Name>.svg` (served by `server.ts` from `@adobe/spectrum-css-workflow-icons`). Point them elsewhere with `setIconBaseUrl(url)`.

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

One exception, in the Button's local section: `@spectrum-css/button` 14.x declares its static white/black colors *before* the base variant rules, so a static-white primary or outline button turned dark. The local section re-applies Spectrum's own static values under `.isn-Button`. Remove that block when Spectrum fixes the order.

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
- The tag re-renders when its store changes, wherever the change comes from.
- `set` / `update` ignore values the model doesn't accept (an unknown variant, a string for a boolean) and `null` restores the default, so the store always holds something Spectrum can draw.
- Derived values the template needs (`static_class`, `inert`, `is_link`, `accessible_label` …) are views on the store, so they are computed once and can be tested without a DOM (`test/stores.test.ts`).
- `connectStore(Tag, Model)` in `src/lib/store-tag.ts` wires a tag to its model; reuse it for every new component.

## Theme store

`src/theme/theme-store.ts` is a mobx-state-tree model (`ThemeModel`); `theme` is the page's instance, created by `createTheme()`.

```imba
import { theme } from 'imba-spectrum-next'

theme.apply!                  # writes classes + dir on <html> and keeps them in sync
theme.set('color', 'dark')    # 'light' | 'dark' | 'system'; also 'scale', 'dir', 'express'
theme.resolvedColor           # 'light' | 'dark' after resolving 'system'
theme.state                   # snapshot { color, scale, dir, express } — saved to localStorage
const off = theme.subscribe do(state) imba.commit!
```

`createTheme(initial, storage)` makes another instance (pass `storage: null` for one that isn't saved). Invalid values are ignored, so a stale localStorage entry can't break start-up.

## Adding the next component

1. `bun add -d @spectrum-css/<name>`, add it to `SOURCES` in `tools/spectrum-to-imba.ts` and run `bun run styles` → `<name>.styles.imba`.
2. `src/components/<name>/<name>.store.imba`: the model with every field the component shows (copy `button.store.imba`).
3. `src/components/<name>/<name>.imba`: `import './<name>.styles'`, the tag rendering from `store`, and `connectStore(<Tag>, <Model>)` at the end. Its own styles go in a `# ==== Local styles` section at the end of `<name>.styles.imba` (copy the Button's), under `.isn-<Name>`.
4. `src/components/<name>/<name>.docs.ts`: the doc spec (copy `button.docs.ts`). Take `mods` from the package's `metadata.json`.
5. `src/components/<name>/<name>.preview.imba`, then register it in `src/docs/previews.imba`, the spec in `src/docs/registry.ts`, and the export in `src/index.imba`.
6. Add the component to `test/component-css.test.ts` and its store to `test/stores.test.ts`.

## Imba notes

- A method that returns markup and is called inside another tag's render (`def body … <>…`) fails at runtime with "registerFunctionalSlot is not a function" in this Imba version. Use a sub-tag instead (see `PropControl` in `props-form.imba`).
- `<select value=…>` is set before its options exist; also mark the option with `selected=`.
- `list=` on `<input>` is a read-only DOM property; set it as an attribute after render.
- `aria-label=null` (any attribute without a DOM property) is written as the text "null". Use the DOM property instead: `ariaLabel=null` removes the attribute. Same for `href`/`target` on links: render a separate branch without them.
- In mobx-state-tree callbacks, name the parameter `store`, not `self` (`views(do(store) …)`): `self` is reserved in Imba.
- Inside `css`, Imba rewrites some names: `transition` and `inset` are shorthands of its own, and colour keywords such as `transparent` can be turned into theme colours. `tools/spectrum-to-imba.ts` already handles this; watch for it in hand-written local styles.
- Imba raises specificity: global css gets `:not(._0)`, scoped css gets `:not(#_)`. Spectrum fixes in a Local styles section may need a matching selector to win.
- The router catches clicks on any `<a href>` without `://` and without a `target`, including `mailto:` and `tel:`. Give such links the `external` class (the Button does). In-app links should use `route-to`; the Button picks it automatically for internal hrefs (`internal_path` in `button.store.imba`).
- `a?.b` is not optional chaining in Imba; use `a..b` / `a and a.b`. `bun run lint` fails if a global such as `fetch` compiles to `this.fetch`.
