# TODO

## Pages
- [x] Showcase page *(at `/showcase`)*
- [x] Layouts page
- [ ] Icon Studio page — don't do now
- [ ] Github link

## Components
- [x] **Toolbar keyboard shortcuts** — let a page bind a key (e.g. `mod+s`) to a toolbar action, shown in its tooltip and announced, and run from anywhere on the page while the toolbar is there. The Toolbar's arrow-key movement inside one Tab stop is built; shortcuts are not. *Done: `shortcuts` on the ToolbarStore (`mod+b=bold`), `aria-keyshortcuts`, the keys in a Tooltip's new `shortcut` field and in the More menu; never while typing.*
- [ ] **Chart** — line, bar and area charts in Spectrum's data-viz colors, with an accessible
  table behind them. The Showcase dashboard has a placeholder where one goes
  (`ChartPlaceholder` in `apps/docs/src/showcase/dashboard/dashboard.imba`); swap it in there.
- [x] Static data components *(DataPicker and the packs; the Static data page)*
- [x] **Dialog: close button together with buttons.** Spectrum CSS hides
  `.spectrum-Dialog-buttonGroup` inside `.spectrum-Dialog--dismissable`, so a Dialog can have the
  × or `slot='buttons'`, not both. Add a way to have both (a prop such as `closeButton`, or
  showing the × whenever `dismissable` is set while buttons stay visible), with the grid areas
  fixed so the × sits top right and the buttons bottom right. Wanted by framework-folder's
  admin "Change password" dialog (`src/frontend/components/admin-page.imba`), which dropped
  `dismissable` to keep its Cancel / Set password buttons. Check it on `/components/dialog`.
- [x] Icon field autocomplete — the docs icon picker is a text field with a list under it;
  **ComboBox** is now built, so move it onto that (`apps/docs/src/docs/icon-picker.imba`).
- [ ] **CommandPalette** — a ⌘K dialog: a Search over grouped results (pages, records, actions),
  arrow keys and Enter, recent items first. Wanted by the framework's command palette (its
  todo.md, "Ideas (28 Dec review)").
- [ ] **Notifications popover** — a bell ActionButton with an unread Badge, opening a Popover list
  of notifications (read/unread, time, a link each, "Mark all read"). Wanted by the framework's
  notifications panel.
- [ ] **Presence on Avatar** — an online dot on Avatar, and a stack of avatars with "+3" for who
  is here. Wanted by the framework's presence work and the page builder.
- [ ] **Saved views for Table** — a pattern (and maybe a small ViewPicker) for naming and picking
  a saved set of sort, filters and columns. Wanted by the framework's admin tables.

## Spectrum components not built yet

From a comparison with the Spectrum CSS docs site (the same package versions as the catalog).
Each has a page there with its markup and props; build them with `bun run new <name> --spectrum
<package>`.

*Checked against the code on 2026-12-27: every one of these now has a component and a docs page.*

- [x] **Alert banner** (`alertbanner`) — a page-wide message with an action and a close button.
- [x] **Alert dialog** (`alertdialog`) — Dialog has no alert variants (confirmation,
  destructive, error, warning).
- [x] **Contextual help** (`contextualhelp`) — the info/help icon button with a popover.
- [x] **Form** (`form`) — the layout for a set of fields: labels on top or at the side,
  aligned left or right.
- [x] **Thumbnail** (`thumbnail`) — only its styles exist, inside Table. Also wanted by Table's
  thumbnails in cells.
- [x] **Toast** (`toast`) — neutral, info, positive and negative, with an inline action.
- [x] **Tooltip** (`tooltip`) — only drawn inside Steplist today. ActionBar and ActionGroup's
  icon-only buttons are waiting on it (see "Swap in components as they land").
- [x] **Tray** (`tray`) — the bottom sheet for small screens. Drawer with `side='bottom'` comes
  close; Menu's `isTraySubmenu` needs it.
- [x] **Tree view** (`treeview`) — default, detached and thumbnail variants, quiet.
- [x] **Typography** (`typography`) — headings, body, detail and code, sizes XXS to XXXL.
- [x] **Well** (`well`) — also wanted by the AudioPlayer, below.
- [x] **Underlay** (`underlay`), **Opacity checkerboard** (`opacitycheckerboard`), **Page**
  (`page`) — helpers rather than components: a backdrop, the transparency pattern, the page
  frame. Worth having only if a component wants one. *(Underlay and Opacity checkerboard are
  built; Page is the docs' own frame, `app-frame`.)*

## Swap in components as they land

Several components are built out of native elements or hand-rolled parts because the piece they
want doesn't exist yet. Each line says what stands in today, what should replace it, and the
file to change. **Add a line here whenever a component ships with a stand-in, and tick one off
in the same PR that lands the component it was waiting for** — then check the docs page's code
sample still matches what the component renders.

- [x] **AudioPlayer** (`audio-player.imba`) — an ActionButton, two native `<input type='range'>`
  and a plain `<button>` for the speed. Wants **Slider** (the scrubber), **Dial** (volume),
  **Well** (the frame) and **Link** (the download); the old `imba-spectrum` one used all four,
  plus WaveSurfer for the waveform. **Dial** has landed, so the volume is the first to go, and
  the scrubber follows when Slider does. *(Done: the frame is a Well, the scrubber a Slider
  (new `hideLabel`, `valueText`), the volume a Dial (new `hideLabel`, `unit`), the download a
  Link. The speed stays a small text button. The waveform is done too: `waveform`, worked out
  from the sound in the browser, no WaveSurfer.)*
- [x] **AssetCard**, **GalleryCard**, **AssetList** — the selection tick is a hand-drawn mark
  (`asset-card.imba`, `gallery-card.imba`) and a bare `<input type='checkbox'>` on a list row
  (`asset-list.imba`, around the `ticked` handler), because Spectrum's checkbox lives in a
  package simba doesn't carry. Now that **Checkbox** is built, move all three onto it and drop
  the `role='checkbox'` the card carries by hand.
  *Done: AssetList's rows and AssetCard's badge use simba's Checkbox. AssetCard keeps
  `role='checkbox'` on the card — its badge is hidden until hover, so a checkbox inside could
  never be reached by Tab — and the Checkbox in the badge only shows the state. GalleryCard
  keeps its round mark, simba's own design, already drawn from the UI icon set.*
- [x] **ActionMenu** (`action-menu.imba`) — owns its popup: `ensurePopover`, `showPopover`,
  the roving focus and the outside-click close, ~90 lines. Wants **Popover** (the surface and
  its placement) and **Menu** / **MenuItem** (the list, the roles and the keyboard); keep
  ActionMenu as the button plus the open state. *(Done: it opens a `<Popover>` holding a
  `<Menu>`.)*
- [x] **CoachMark** (`coach-mark.imba`) — the `.isn-CoachMark-popover` wrapper fades a `dialog`
  in and out itself. Wants **Popover** / **Overlay** for placement against the thing it points
  at, and **CoachIndicator** (built) as that anchor. *(Done: `anchor` (an element, a ref or a
  selector) puts the card in the top layer beside it, placed by lib/popover.ts on the side
  `placement` says, flipping and following scroll and resize. Without one it is a card in the
  page as before, which is how Tour uses it. New preset "Pointing at something".)*
- [x] **Breadcrumbs** (`breadcrumbs.imba`), **Avatar** (`avatar.imba`), **Button**'s link form
  (`button.imba`) — all render a bare `<a>`. Wants **Link**, so the external-link mark, the
  focus ring and `rel`/`target` handling live in one place. *(Done: all three now split links
  the way Link does, through `lib/links.imba`'s `internalPath`: a link into the app goes to the
  router (`route-to`), any other is `.external` for the browser. Button already did; Breadcrumbs
  and Avatar now do. They keep their own anchors rather than Link's, whose `.spectrum-Link`
  styling would change how a crumb or an avatar looks.)*
- [x] **Breadcrumbs** overflow — the collapsed crumbs need **ActionMenu** (built) rather than
  being dropped; wire it once the above is done.
  *Done: `overflow` folds the crumbs that don't fit into an ActionMenu after the first (Spectrum's
  FolderBreadcrumb icon); the root and the current page stay; picking one follows its link. The
  bare-`<a>`-to-Link item above is still open.*
- [x] **ColorPicker**, **SwatchGroup** — the field and the swatches around ColorArea,
  ColorSlider and ColorWheel. Until they exist, `/colors` (the color studio page) is the only
  place the three are shown working together. *(Done differently: SwatchGroup had already
  landed, and ColorField already was the picker. Its popover's contents are now
  **ColorEditor**, which a page can also put on the page itself, always open; ColorField and
  ColorEditor gained `variant='wheel'`, an eyedropper and recent colors. No separate
  ColorPicker. `/colors`, the color studio, stays as it is: it is for experimenting with colors,
  not picking one, so it doesn't move onto ColorEditor (decided 2026-12-27).)*
- [x] **ActionBar**, **ActionGroup** — the overflow and the tooltips on icon-only buttons wait
  on **Tooltip**; today an icon-only ActionButton carries `aria-label` and nothing visible.
  *(Tooltips done: an icon-only item of an ActionGroup — and so of an ActionBar — shows its
  label as a tooltip; `tooltips=false` on the group turns it off. Overflow done too: `overflow`
  on an ActionGroup folds the buttons that don't fit into a "More" menu, as a Toolbar does; the
  ActionBar's demo turns it on for its group.)*
- [x] **ComboBox** (`combo-box.imba`) and **DatePicker** (`date-picker.imba`) — each hangs its
  own popover off the field: `ensurePopover`, `place!`, the outside-press close, ~60 lines
  apiece, the same ones ActionMenu has. Wants **Popover** (the surface and its placement).
  *(Done: both use `<Popover>`.)*
- [x] **ComboBox**, **DatePicker** — both carry the CSS of `@spectrum-css/textfield` and
  `@spectrum-css/pickerbutton` (and the menu and popover) in their own `.styles.imba`, because
  simba has no **TextField** or **PickerButton** component to put it in. Two components that
  pull the same package each ship a copy of its rules. When those components land, move the
  packages to them and take them out of the `with` lists in `tools/spectrum-to-imba.ts`.
  *(Still open, reworded: TextField and PickerButton now exist, but ComboBox's styles file is its
  own — `bun run styles` no longer rewrites it — and still holds its copy of the textfield and
  pickerbutton rules. Taking them out means checking every ComboBox and DatePicker state by eye.)*
  *(Done: both now import `text-field.styles` and `picker-button.styles` and carry no copy, 667
  lines each gone. Every ComboBox and DatePicker snapshot, and their dependents', came out the
  same. Their Mods panels still list those hooks: the styles files say
  `# Draws with the rules of: text-field, picker-button`, which `bun run styles` reads.)*
- [x] **DatePicker**'s calendar — the month grid, the weekday headings and the arrow-key walk
  live inside the date picker. Wants a **Calendar** component of its own (the CSS is already
  pulled in from `@spectrum-css/calendar`), which a page could also show on its own.
  *(Done: DatePicker uses `<Calendar>`, which has its own page.)*
- [x] **Dial**, **ColorSlider**, **ColorArea**, **ColorWheel** — four components now place a
  handle from a value and drag it with `@touch`. Worth a shared helper (a `lib/track.ts`) once
  **Slider** lands and makes it five. *(Done: `lib/track.ts` — `clamp`, `fractionOf`, `toStep`,
  `valueAt`, `angleFrom`. The dragging itself was already shared (Imba's `@touch.fit`); what
  was written five times was the arithmetic. Slider, Dial and ColorWheel use it, and lib/color's
  `clamp` is track's. Every snapshot of the five and their dependents came out the same.)*

## Form components that bind their data

Every field here carries `validation` ('none' | 'valid' | 'invalid') and, where filling a
column means something, `fullWidth` — the pattern is in COMPONENT_NOTES.md, and a new field
should arrive with both rather than with an `invalid` boolean of its own.
Every component here holds a value a page needs back: it takes the value in, and says when it
changed, so a page can keep its own copy. The pattern is the same for all of them — a prop in,
an event out, and the docs page shows a handler of the page's own being called:

```imba
# in the page
def remember value
    settings.remember = value

<Checkbox label='Remember me' checked=settings.remember @change=(do remember($1.detail.checked))>
```

Each one's docs page should carry that example, with a named function the reader can see being
called, rather than a handler that only logs. Add the component to this list when it lands, and
add the example to its page at the same time.

- [x] **Checkbox** — `checked` in, `change` out with `{ checked, value }`. Indeterminate settles
  to checked on the next press, and the event says so.
- [x] **Radio / radio group** — one value for the set. *(Built: `radio`.)*
- [x] **A form row** — label, field, help text and the validation message in one piece, so the
  `validation` prop has somewhere to put its words. Today a field says it is wrong but cannot
  say why; `HelpText` is the missing part. *(Done another way: HelpText is built, and the fields
  take `helpText` and `errorText` themselves, showing the error in place of the help while
  invalid. FieldGroup and Form lay the rows out.)*
- [x] **Switch** — the same shape as the checkbox, with no indeterminate. *(Built: `switch`.)*
- [x] **Text field** / **Text area** — `value` in, `input` as it is typed and `change` when it
  is left. *(Built: `text-field`, `text-area`.)*
- [x] **Number field** / **Stepper** *(Built: `stepper`.)*
- [x] **Slider** and **Range slider** — also wanted by the AudioPlayer, above. *(Built:
  `slider`, with `range`; the AudioPlayer's scrubber uses it.)*
- [x] **Dial** — `value` in, `input` as it is turned and `change` when it is let go, each with
  `{ value, fraction, min, max }`. The AudioPlayer's volume can move onto it.
- [x] **Combo box** — `value` and `text` in, `input` as it is typed and `change` when a row is
  picked, with `{ value, label, text, values, multiple }`. With `multiple`, rows tick instead
  of closing the list and `values` holds them all. **Picker** (select) is still to come, and the docs
  icon picker wants the combo box.
- [x] **Search field** — `value`, `change`, and a `clear` of its own (the ClearButton is built).
  *(Built: `search`.)*
- [x] **Date picker** — `value` (and `end` for a range) in as plain `YYYY-MM-DD` days,
  `change` out with the same. **Calendar** on its own is still to come.
- [x] **Color slider** — `input` as the handle moves and `change` when it is let go, each with
  `{ value, hue, color }`. **Color area** and **Color wheel** the same, with `{ color, x, y }`
  and `{ hue, color }`. All three take `colorSpace` (hsv or oklch) and `format` (hex, rgb,
  hsl, oklch), and `setColor(text)` takes a color back in, in any CSS syntax. ColorSlider also
  takes `colors` + `position` for a ramp of its own.
- [x] **Color picker**, **Swatch group** — the field and the swatches around the three above;
  also listed under "Swap in components as they land". *(ColorField and ColorEditor; see above.)*
- [x] **Rating** *(Built: `rating`.)*
- [x] **Tags** (removable set) *(Built: `tag-group`.)*
- [x] **File drop zone** — the value is the files. *(Built: `drop-zone`.)*

## Bugs
- [ ] **A pending Button still shows its label.** Spectrum hides the label while a button is
  pending and shows the spinner alone; our local rules put it back
  (`button.styles.imba`, `.isn-Button .spectrum-Button.is-pending .spectrum-Button-label`:
  `visibility: visible`). Decide one way for Button *and* ActionButton, then make the three
  agree: the rule, the spinner's place in `ButtonContent` (`button.imba`), and the accessible
  name the store builds while pending (`button.store.imba`, `shownLabel` / `pendingLabel` —
  "Save pending"). If the label goes, the button must keep its width so a row of them doesn't
  jump. Check it on `/components/button` and `/components/action-button` in both sizes, and
  update the pending snapshot in `e2e/smoke.test.ts`.
- [x] **`bun run new` only writes English.** `tools/new-component.ts` adds the scaffolded
  component's keys to `apps/docs/src/i18n/locales/en.ts` and leaves de, es, ja and zh without
  them, so `bun run test:scaffold` fails typecheck (the locale files are typed against en).
  Write the same keys to all five, with the English text as the placeholder translation, and
  mark them so a later pass can find them. `bun run test:scaffold` passing is the check.
  *(Done: `tools/new-component.ts` now writes the same keys, in English, to all five locales.)*

## Performance
- [x] **Drop i18n-js** from the docs site: ~30 kB gzip, and it pulls in lodash and
  bignumber.js. The site uses placeholders and one/other plurals and nothing else, so a `t()`
  of our own in `apps/docs/src/i18n/index.ts` covers it — keep the call sites and the five
  locale files exactly as they are, so the only diff is that file and `package.json`.
  `bun run check` plus `apps/docs/test/i18n.test.ts` guard the behaviour.
  *(Decided 2026-12-27: keep i18n-js. Not doing this.)*
- [ ] **Service worker for the docs site.** Pre-cache the monaco bundle (3.4 MB, its own folder
  per build) and the page chunks after the first paint, so opening the Code tab or another page
  is instant and works offline. The build already writes a hash per asset
  (`apps/docs/tools/build.ts`), so the worker can key its cache on that manifest and drop the
  old one on activate. Don't cache `/images/*` or the locale chunks ahead of time.
- [ ] **Every simba app ships all of Imba's runtime** — 42 kB gzip, against 12.5 kB for Imba's
  own build of the same counter app. Bun resolves `imba` to the prebuilt `dist/imba.mjs`;
  point `packages/components/bun-plugin.ts` at Imba's browser source instead. The `imba` export
  condition alone pulls in the Node-only `serve.imba`, so the plugin has to pick the browser
  entry itself. Saves ~30 kB per app; measure with the counter app in `tools/why/`.

## Cleanup
- [x] **IconStore's `loading` is set but never read**
  (`packages/components/src/components/icon/icon.store.imba`). Either remove it and its
  assignments, or let `icon.imba` render the placeholder box while it is true and say so in the
  component's doc comment. Removing it changes the store's shape, so check
  `apps/docs/test/specs-match-stores.test.ts` and the icon docs spec. *(Removed: it was volatile
  state, not part of the store's shape, so nothing else changed.)*
- [ ] **Drop the `@spectrum-css/*` dependencies from what an app installs.** Their CSS is
  already converted into the `.styles.imba` files by `bun run styles`, so they are only needed
  to regenerate those and for their `metadata.json` in the docs. Move them to dev-only, or
  vendor the metadata into the repo, so installing simba doesn't resolve ~30 packages. Their
  versions live in the root `package.json` under `workspaces.catalog`. `bun run styles --check`
  and the variables page (`/variables`) are what to re-run afterwards.

- [x] add extra icons from imba-spectrum and loading indicators for loading indicator too
  *Done in part: Lucide, Tabler and Phosphor as icon packs (`simba/icon-sets`), and the old
  project's 58 animated spinners as the `spinners` pack, used by `<Loading spinner=…>`. More
  sets proposed in COMPONENT_NOTES ("Icon sets: what to add next").*
- [x] **Address form: flags in the country picker** — `<Flag country=… decorative>` beside each
  country's name, now that Flag exists. *(Done: the countries and dialing-codes packs draw each
  country's flag on its row and in the field, via ComboBox `optionIcon`, and currencies their
  issuing country's (none for shared money such as the CFA francs); `icons=false` turns
  them off. Languages get none on purpose: see COMPONENT_NOTES.)*
- [x] **Keep the icons a site uses close to it.** Icon sets are fetched one icon at a time from
  jsDelivr unless a `baseUrl` says otherwise. Decide how a site keeps the ones it actually
  draws: (a) its own server fetches an icon from the CDN the first time it's asked for, saves
  it, and serves it from then on (a read-through cache behind `/icon-sets/`), or (b) a service
  worker caches each icon in the browser as it's drawn. (a) helps every visitor and removes the
  run-time dependency on the CDN; (b) needs no server work but helps only the visitor who has
  already been. *(Done as (a): `simba/icon-cache`, a handler a site's server mounts at
  `/icon-sets`, with `registerIconSets({ baseUrl: '/icon-sets' })` in the page. (b) is still
  open if a site without a server wants it. The docs server keeps serving the sets straight
  from node_modules.)*
- [x] expandable button icon doesn't look right *(Dropped: you said "nevermind".)*
- [x] line height in mods panel should not become a color field
- [x] table expandable detail row only spans the first column — the table is divs with display: table-*, and a CSS table cell cannot span columns (aria-colspan only tells screen readers); draw the open detail another way so it runs across the whole table
- [x] card has no href, so the home page's cards stay hand-built links — give Card an `href` (the whole card a link, as Spectrum's quiet cards are) and move the home cards onto it
