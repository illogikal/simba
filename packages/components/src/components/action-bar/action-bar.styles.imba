# Spectrum action bar
#
# Every rule this component is drawn with. It started as @spectrum-css/actionbar, converted to
# Imba css by tools/spectrum-to-imba.ts, and is now the component's own: the package is no
# longer read and `bun run styles` no longer rewrites this file. Edit it here.
#
# Copyright Adobe. Licensed under the Apache License, Version 2.0
# <http://www.apache.org/licenses/LICENSE-2.0>. Distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND.

# ---- @spectrum-css/actionbar/dist/index.css

global css .spectrum-ActionBar
	--spectrum-actionbar-popover-background-color: var(--spectrum-gray-25)
	--spectrum-actionbar-popover-border-color: var(--spectrum-gray-400)
	--spectrum-actionbar-height: var(--spectrum-action-bar-height)
	--spectrum-actionbar-corner-radius: var(--spectrum-corner-radius-100)
	--spectrum-actionbar-item-counter-font-size: var(--spectrum-font-size-100)
	--spectrum-actionbar-item-counter-line-height: var(--spectrum-line-height-100)
	--spectrum-actionbar-item-counter-color: var(--spectrum-neutral-content-color-default)
	--spectrum-actionbar-emphasized-background-color: var(--spectrum-informative-background-color-default)
	--spectrum-actionbar-emphasized-item-counter-color: var(--spectrum-white)
	--spectrum-actionbar-spacing-outer-edge: var(--spectrum-spacing-300)
	--spectrum-actionbar-spacing-close-button-top: var(--spectrum-spacing-100)
	--spectrum-actionbar-spacing-close-button-start: var(--spectrum-spacing-100)
	--spectrum-actionbar-spacing-close-button-end: var(--spectrum-spacing-75)
	--spectrum-actionbar-spacing-item-counter-top: var(--spectrum-action-bar-top-to-item-counter)
	--spectrum-actionbar-spacing-item-counter-end: var(--spectrum-spacing-400)
	--spectrum-actionbar-spacing-action-group-top: var(--spectrum-spacing-100)
	--spectrum-actionbar-spacing-action-group-end: var(--spectrum-spacing-100)
	--spectrum-actionbar-shadow-horizontal: var(--spectrum-drop-shadow-x)
	--spectrum-actionbar-shadow-vertical: var(--spectrum-drop-shadow-y)
	--spectrum-actionbar-shadow-blur: var(--spectrum-drop-shadow-blur)
	--spectrum-actionbar-shadow-color: var(--spectrum-drop-shadow-color)

global css .spectrum-ActionBar@lang(ja), .spectrum-ActionBar@lang(ko), .spectrum-ActionBar@lang(zh)
	--spectrum-actionbar-item-counter-line-height-cjk: var(--spectrum-cjk-line-height-100)

global css @media(forced-colors: active)
	.spectrum-ActionBar, .spectrum-ActionBar--emphasized .spectrum-ActionBar-popover
		--highcontrast-actionbar-popover-border-color: CanvasText

global css .spectrum-ActionBar
	padding: 0 var(--mod-actionbar-spacing-outer-edge, var(--spectrum-actionbar-spacing-outer-edge))
	inset-block-end: 0
	z-index: 1
	box-sizing: border-box
	pointer-events: none
	block-size: 0
	opacity: 0

global css .spectrum-ActionBar.is-open
	block-size: calc(var(--mod-actionbar-spacing-outer-edge, var(--spectrum-actionbar-spacing-outer-edge)) + var(--mod-actionbar-height, var(--spectrum-actionbar-height)))
	opacity: 1

global css .spectrum-ActionBar .spectrum-ActionBar-popover
	block-size: var(--mod-actionbar-height, var(--spectrum-actionbar-height))
	box-sizing: border-box
	inline-size: 100%
	margin: auto
	padding-block-start: 0
	padding-block-end: 0
	position: relative
	border-radius: var(--mod-actionbar-corner-radius, var(--spectrum-actionbar-corner-radius))
	border-color: var(--highcontrast-actionbar-popover-border-color, var(--mod-actionbar-popover-border-color, var(--spectrum-actionbar-popover-border-color)))
	background-color: var(--mod-actionbar-popover-background-color, var(--spectrum-actionbar-popover-background-color))
	filter: drop-shadow(var(--mod-actionbar-shadow-horizontal, var(--spectrum-actionbar-shadow-horizontal)) var(--mod-actionbar-shadow-vertical, var(--spectrum-actionbar-shadow-vertical)) var(--mod-actionbar-shadow-blur, var(--spectrum-actionbar-shadow-blur)) var(--mod-actionbar-shadow-color, var(--spectrum-actionbar-shadow-color)))
	pointer-events: auto
	display: flex
	flex-direction: row

global css .spectrum-ActionBar .spectrum-CloseButton
	margin-inline-start: var(--mod-actionbar-spacing-close-button-start, var(--spectrum-actionbar-spacing-close-button-start))
	margin-inline-end: var(--mod-actionbar-spacing-close-button-end, var(--spectrum-actionbar-spacing-close-button-end))
	margin-block-start: var(--mod-actionbar-spacing-close-button-top, var(--spectrum-actionbar-spacing-close-button-top))
	flex-shrink: 0

global css .spectrum-ActionBar .spectrum-FieldLabel
	margin-inline-end: var(--mod-actionbar-spacing-item-counter-end, var(--spectrum-actionbar-spacing-item-counter-end))
	margin-block-start: var(--mod-actionbar-spacing-item-counter-top, var(--spectrum-actionbar-spacing-item-counter-top))
	padding: 0
	font-size: var(--mod-actionbar-item-counter-font-size, var(--spectrum-actionbar-item-counter-font-size))
	color: var(--mod-actionbar-item-counter-color, var(--spectrum-actionbar-item-counter-color))
	line-height: var(--mod-actionbar-item-counter-line-height, var(--spectrum-actionbar-item-counter-line-height))

global css .spectrum-ActionBar .spectrum-FieldLabel@lang(ja), .spectrum-ActionBar .spectrum-FieldLabel@lang(ko), .spectrum-ActionBar .spectrum-FieldLabel@lang(zh)
	line-height: var(--mod-actionbar-item-counter-line-height-cjk, var(--spectrum-actionbar-item-counter-line-height-cjk))

global css .spectrum-ActionBar .spectrum-ActionGroup
	margin-inline-end: var(--mod-actionbar-spacing-action-group-end, var(--spectrum-actionbar-spacing-action-group-end))
	margin-block-start: var(--mod-actionbar-spacing-action-group-top, var(--spectrum-actionbar-spacing-action-group-top))
	margin-inline-start: auto

global css .spectrum-ActionBar--emphasized .spectrum-ActionBar-popover
	filter: none
	background-color: var(--mod-actionbar-emphasized-background-color, var(--spectrum-actionbar-emphasized-background-color))
	border-color: rgb(0 0 0 / 0%)

global css .spectrum-ActionBar--emphasized .spectrum-FieldLabel
	color: var(--mod-actionbar-emphasized-item-counter-color, var(--spectrum-actionbar-emphasized-item-counter-color))

global css .spectrum-ActionBar--sticky
	inset-inline-start: 0
	inset-inline-end: 0
	position: sticky

global css .spectrum-ActionBar--fixed
	position: fixed

global css .spectrum-ActionBar--flexible .spectrum-ActionBar-popover
	inline-size: auto

# ---- @spectrum-css/actionbar/dist/themes/express.css

global css .spectrum.spectrum--express
	--system-action-bar-popover-background-color: var(--spectrum-gray-50)
	--system-action-bar-popover-border-color: var(--spectrum-gray-400)

# ---- What the ActionBar tag adds to the rules above ----
#
# Everything the ActionBar adds to Spectrum. Spectrum's own rules are above.

# The bar spans whatever holds it, and its own CSS takes the height away when it is closed.
global css .spectrum-ActionBar
	display: block

# Spectrum places the bar's parts as flex children of the popover — the close button, the
# count, and the action group that `margin-inline-start: auto` pushes to the far end. Each of
# those is a simba tag, so the flex child would be the tag's own element rather than the
# element Spectrum is placing. display: contents takes the tag's element out of the box tree,
# which puts the real ones back in the row.
global css .spectrum-ActionBar .spectrum-CloseButton-host, .spectrum-ActionBar .spectrum-FieldLabel-host, .spectrum-ActionBar .spectrum-ActionGroup-host
	display: contents

# Spectrum lines the bar's parts up by giving each a margin-block-start of its own — 8px for
# the close button, 14px for the counter, 8px for the actions — which only lands straight when
# every part is exactly the height Spectrum assumes. Here the parts are simba components whose
# size the app chooses, so the row is centred instead and those margins are dropped. The
# counter's own padding goes too: Spectrum zeroes it in the bar, but its line box is what makes
# the text sit low.
global css .spectrum-ActionBar .spectrum-ActionBar-popover
	align-items: center

global css .spectrum-ActionBar .spectrum-CloseButton, .spectrum-ActionBar .spectrum-FieldLabel, .spectrum-ActionBar .spectrum-ActionGroup
	margin-block: 0

# Spectrum keeps a minimum height on a field label so it lines up with the field under it,
# which leaves its one line of text at the top of the box — right above a field, wrong in a row
# that is centred. In a bar the counter is the whole part, so it centres its own text, and its
# line height stays Spectrum's rather than being flattened to make it fit.
global css .spectrum-ActionBar .spectrum-FieldLabel
	display: flex
	align-items: center
	padding-block: 0

# A group with `overflow` has to be a box of its own to measure against, so it stays one: the
# row's remaining room, its buttons kept at the far end, and what doesn't fit folded into More.
global css .spectrum-ActionBar .spectrum-ActionGroup-host.is-overflow
	display: block
	flex: 1 1 auto
	min-inline-size: 0
	margin-inline-start: var(--spectrum-spacing-300)

global css .spectrum-ActionBar .spectrum-ActionGroup-host.is-overflow .spectrum-ActionGroup
	justify-content: flex-end
	margin-inline-start: 0

# A closed bar is not just invisible: nothing in it can be reached.
global css .spectrum-ActionBar@not(.is-open)
	pointer-events: none

# ==== Mod hooks read by this file (generated by `bun run styles`) ====
#
# Spectrum's --mod-* custom properties are override hooks: nothing declares them, so every
# read here falls through to the --spectrum-* token behind it until an app — or the docs Mods
# panel, which sets them on the wrapper — gives one a value on the element or an ancestor.
# Declaring them here with a value of their own would shadow those overrides, so this is a
# list of what the file reads, not a declaration of it.
#
# Its own:
#   --mod-actionbar-corner-radius
#   --mod-actionbar-emphasized-background-color
#   --mod-actionbar-emphasized-item-counter-color
#   --mod-actionbar-height
#   --mod-actionbar-item-counter-color
#   --mod-actionbar-item-counter-font-size
#   --mod-actionbar-item-counter-line-height
#   --mod-actionbar-item-counter-line-height-cjk
#   --mod-actionbar-popover-background-color
#   --mod-actionbar-popover-border-color
#   --mod-actionbar-shadow-blur
#   --mod-actionbar-shadow-color
#   --mod-actionbar-shadow-horizontal
#   --mod-actionbar-shadow-vertical
#   --mod-actionbar-spacing-action-group-end
#   --mod-actionbar-spacing-action-group-top
#   --mod-actionbar-spacing-close-button-end
#   --mod-actionbar-spacing-close-button-start
#   --mod-actionbar-spacing-close-button-top
#   --mod-actionbar-spacing-item-counter-end
#   --mod-actionbar-spacing-item-counter-top
#   --mod-actionbar-spacing-outer-edge
