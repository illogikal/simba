# Outline and measure on the component stage

Two dev aids from Spectrum CSS's Storybook: outline every element in the preview, and measure the
one under the cursor.

Outline toggles a line around each element so a broken layout shows at a glance. Measure follows
the cursor and reports that element's margin, border, padding and size in pixels, drawn as a box
model over the thing itself.

## Decided

| | |
| --- | --- |
| Measure reports **the innermost element under the cursor** | Storybook's behaviour: exact, even when that is an inner span |
| **The component stage only** | The doc-page's preview. Not the Showcase, not `/preview`, not the site's chrome |
| **Survives navigation, not a reload** | Outline stays on while clicking through twenty components; a refresh starts clean |
| Outline **picks out simba's components** | One colour for plain elements, another for a component's own root |

## What is already there

`doc-page.imba` renders the stage as `<section.docs-Stage>`:

- `.docs-Stage-toolbar` — three Pickers (preset, background, vision), a `.docs-Stage-spacer`, then
  Copy link and Reset as `variant='secondary' treatment='outline'` Buttons. Two more toggles belong
  at that end, in the same treatment.
- `<div$stage.docs-Stage-canvas>` — the preview itself, with `$stage` already a ref to hang both
  features on.

The vision simulator is the closest precedent: a stage-wide visual mode, applied as a `filter` on
the canvas and driven by a Picker in that toolbar.

## Three things about this stage that shape the design

### The canvas can carry a CSS filter, so the overlay cannot live inside it

The vision simulator sets `filter: url(#docs-vision-…)` on `.docs-Stage-canvas`. That bites twice.
A `filter` makes an element the containing block for `position: fixed` descendants, so a fixed
overlay inside the canvas would position itself against the canvas rather than the viewport. And
the filter would **recolour the measurement labels** — a deuteranopia simulation applied to the
numbers meant to help you read the layout.

So the overlay is a **sibling of the canvas**, inside `.docs-Stage`, positioned against the stage.
The stage needs `position: relative`, and the overlay `position: absolute` with `inset: 0` and
`pointer-events: none`.

### There is a second, hidden copy of the preview

The stage renders the preview twice: once for the reader, and once with every option opened, off to
the side, so the mods panel can measure it. Both outline and measure have to be confined to the
visible one — otherwise outline draws lines nobody asked about and measure can report an element
that is not on screen. Scope both to the first canvas, not to `.docs-Stage` as a whole.

### A component and its own internals look identical in the DOM

This is the finding that decides how "pick out the components" can work at all. A Button preview is:

```
button-preview-z1acisov-ah     the docs' preview tag
  button-s6owl5-bd             .spectrum-Button-host
    button-content-s6owl5-ao    .spectrum-Button-content
      span
```

Imba renders every tag as a custom element with a build-hashed name — and a component's internal
`<self>` roots get the same treatment. So:

- **`tagName.includes("-")` does not distinguish a component from its parts.** Button alone produces
  three custom elements, two of which are its own innards.
- **No CSS selector can name them.** The `-s6owl5-bd` suffix changes with every build, so there is
  nothing stable to write in a stylesheet.
- `customElements.get(tag)` is true for all of them, parts included.

**`__F` answers half of it, and is the right half to take from the runtime.** Imba puts a numeric
`__F` on every tag instance as an own property — `555` on all three above — and on nothing else: not
on the stage's own `div`, not on the real `<button>` inside, not on the labels. `imba-spectrum`'s
`getFirstImbaAncestor` in `src/lib/config.imba` has relied on it across Imba versions, which is the
best evidence available that it is stable. It is semantic rather than lexical, needs no hash
parsing, and does not care what the tag is called.

What it does not do is tell a component from its own parts: `button-content` carries `__F` as surely
as `button` does, and so does the docs' `button-preview` wrapper. For that, **strip the two trailing
hash segments and test what remains against the component ids the docs already have.**

```
button-s6owl5-bd          → "button"          ✔ a component id
button-content-s6owl5-ao  → "button-content"  ✘ not an id, so it is a part
action-bar-x1y2z3-cd      → "action-bar"      ✔ an id with a dash of its own, handled
button-preview-z1acis-ah  → "button-preview"  ✘ the docs' own preview tag
```

`docIds` from `docs/registry` is that list. The rule is exact and explainable, and it handles ids
that contain a dash, which a naive "first segment" rule would not.

**So the test is two steps, cheapest first.** `__F` decides whether an element is an Imba tag at
all, which skips every plain element immediately; the id rule then runs only on the ones that are.
That ordering matters beyond speed: the fragile half — the assumption that a tag name ends in two
hash segments — is never applied to anything but a known Imba tag, so it cannot misfire on ordinary
markup that happens to contain dashes.

Its weakness should still be stated plainly: the two-trailing-segments shape is an Imba internal. If
it ever changes, nothing is picked out and **nothing says so** — the outline would simply go
uniform. That is worth one test asserting that a rendered preview contains at least one element the
rule recognises, so the day it stops working, something fails.

One note for measure: `getFirstImbaAncestor` starts at `element.parentElement`, so it never
considers the element it was given. Measure wants "this element, or the nearest Imba ancestor",
which is a one-line variant rather than a reuse. `getAllAncestors` in `support.imba` is the same
walk returning the whole chain, which is what a "step up the tree" key would want if the open
question below is answered yes.

And `__F` is a bitfield, not a marker: `commit` ORs render-state bits into it. Test presence
(`typeof el.__F === "number"`), never `=== 555`. See COMPONENT_NOTES.md.

## Outline

A class on the visible canvas, and two rules:

```
.docs-Stage-canvas--outlined *          { outline: 1px solid <plain>; }
.docs-Stage-canvas--outlined .is-component { outline: 1px solid <component>; }
```

`.is-component` is put on by a pass over the canvas when the toggle goes on, using the rule above —
CSS cannot do it, so a small walk does. The pass re-runs after a render, because the preview
rebuilds whenever a prop changes; `rendered` on the page is the hook, as `used-by` and the theme
page's row inputs already use.

Colours come from Spectrum variables rather than being invented, so both themes work without a
second set: a blue for components and a neutral grey for plain elements, from the existing palette.
`outline` rather than `border`, so nothing reflows when it goes on — the whole point is to see the
layout you already have, not a slightly different one.

## Measure

Four parts.

**Finding the element.** A `pointermove` listener on the canvas, using `document.elementFromPoint`
rather than the event target, so an element with `pointer-events: none` under the cursor is still
found. The innermost element, per the decision above; the overlay itself is excluded because it is
`pointer-events: none` and a sibling.

**Reading the box.** `getBoundingClientRect` for the border box, and `getComputedStyle` for the four
margins, borders and paddings. The content box is the border box minus borders and padding. All of
it in device pixels, rounded for display but not for drawing, so a half-pixel border still draws.

Round positions by the device pixel ratio, not to whole pixels — `Math.round(v * dpr) / dpr`. On a
2× screen a line rounded to integers lands half a device pixel off and renders as two grey rows
instead of one crisp one. `imba-spectrum`'s `support.imba` has this as `roundByDPR`; it is three
lines and worth copying rather than importing.

**Drawing it.** Four nested rectangles in the overlay — margin, border, padding, content — in
Storybook's own order and the conventional devtools colours. Absolute positions come from the
element's rect minus the stage's rect, since the overlay is positioned against the stage.

**Labelling it.** The element's name and `width × height` in a small chip, plus each non-zero margin
and padding value against its edge. The chip flips to the other side when it would fall outside the
stage, which is the fiddly part and the thing most likely to look wrong first.

For the flip, `support.imba`'s `isElementInBottomHalf` is the shape to copy: compare the element's
`rect.top` against half the viewport and answer `'top'` or `'bottom'`. Here it should compare
against the **stage's** rect rather than the viewport, since the overlay is positioned against the
stage and a stage scrolled half off screen would otherwise flip every chip.

What it will not do: measure across two elements, or persist a selection. Storybook's measure is
hover-only and so is this.

## Where the state lives

A `tools` slice on the app store — `outline` and `measure`, both booleans.

That gives exactly what was asked for. The store is a module-level singleton, so the toggles
survive navigation: turn outline on and click through twenty components with it still on. And the
slice is **not** in `STORAGE_KEYS`, so a reload starts clean, which per-slice persistence makes a
one-line distinction rather than a special case.

The stage's other controls — background, vision — are tag fields and die with the page. These are
deliberately different: a vision filter is about the component you are looking at, and outline is
about a habit you are in.

## The keyboard

`m` for measure and `o` for outline, matching Storybook, on the doc page only.

The guard matters more than the binding. The stage shares a page with a Monaco editor, a code
window, the options form and the mods filter, so the handler has to ignore a keystroke whose target
is an input, a textarea, anything `contenteditable`, or inside Monaco — and ignore it when a
modifier is held, so `Cmd+O` still opens a file. Getting that wrong means a reader types "model"
into a field and the stage flickers.

## What to build, in order

1. **The `tools` slice and the two toggle buttons.** Nothing drawn yet; the buttons flip state and
   the canvas gets its class. Proves the placement and the state's lifetime.
2. **Outline, uniform.** One colour for everything. Already useful.
3. **Picking out the components.** The id rule, the walk, the re-run on render, and the test that
   fails if Imba's tag shape changes.
4. **The overlay and the box model.** Positioned, four rectangles, no labels. The point where the
   filter trap is either handled or discovered.
5. **The labels.** Size chip, edge values, flipping at the stage's edge.
6. **The keyboard**, with the typing guard.

One to three are a morning and stand on their own. Four and five are the real work.

## What could go wrong

- **The filter, as above.** The overlay must be a sibling of the canvas. Putting it inside is the
  obvious thing to do and it fails in a way that only shows once a vision filter is on.
- **Imba's tag shape changing**, leaving nothing picked out and nothing complaining. Hence the test.
  `__F` is an internal too, but a far steadier one, and it is only the id half that can break this
  way.
- **The hidden second preview** being outlined or measured.
- **Measure fighting the component's own hover.** The preview is live, so hovering a Button really
  does hover it. Storybook has the same behaviour and leaves it; worth knowing rather than fixing,
  since suppressing hover would misreport the layout of a component in its hover state.
- **`rendered` running often.** The preview rebuilds on every prop change, so the outline walk runs
  with it. It is a handful of elements — six for a Button — but a Table with many rows is not, and
  the walk should skip when the toggle is off rather than always running and checking.
- **The keystroke guard**, which is easy to under-do and annoying when wrong.

## Open questions

- **Does measure need a modifier to step through ancestors?** Hover gives the innermost element,
  which on a nested component is often an inner span. Storybook offers no way up. A key to walk up
  the tree would help on exactly the components where measure matters most.
- **Should the two toggles show in the URL?** The stage already round-trips preset, background and
  vision through the query, so a link can carry a broken layout to someone else. These are a habit
  rather than a state of the component, which is the argument against.

## Built

All six stages. `app.tools` holds `outline`, `measure` and `up`; `stage-tools.ts` holds the walking
and the arithmetic, tested without a browser; `doc-page.imba` draws it.

Both open questions were answered by building it:

**Measure steps up the tree**, with the arrow keys rather than a modifier, and only through Imba's
own elements — stepping through a component's wrapper divs one at a time is not what "up" means to
someone looking at a component. The depth resets whenever the cursor moves to a different element,
so it never sticks to a stale depth. `stepUp` clamps to what is actually there, so holding the key
parks at the outermost element.

**The toggles are not in the URL.** They are a habit rather than a state of the component, which is
the argument the plan already made; nothing found while building it argued the other way.

Two things changed from the plan:

- **The hidden preview was renamed** from `.docs-Stage-measure` to `.docs-Stage-probe`. Two things
  called measure, one of which must never be measured, is a trap worth not laying.
- **The pressed look is Spectrum's filled treatment**, asked for by switching the prop, not CSS of
  our own. An outline button is transparent until hover by design, and overriding that from
  docs.css means outranking `.spectrum-Button--secondary.spectrum-Button--outline` — a fight the
  design system should win. Setting the component's `--spectrum-button-background-color-*` hooks
  does not work either: the outline treatment does not read them for its resting state.

And one Imba trap, recorded in COMPONENT_NOTES.md: `ariaPressed`, not `aria-pressed`. On a component
tag a dashed attribute compiles to a property assignment and never reaches the DOM.
