# Spectrum asset list
#
# Every rule this component is drawn with. It started as @spectrum-css/assetlist, converted to
# Imba css by tools/spectrum-to-imba.ts, and is now the component's own: the package is no
# longer read and `bun run styles` no longer rewrites this file. Edit it here.
#
# Copyright Adobe. Licensed under the Apache License, Version 2.0
# <http://www.apache.org/licenses/LICENSE-2.0>. Distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND.

# ---- @spectrum-css/assetlist/dist/index.css

global css .spectrum-AssetList
	--spectrum-assetlist-item-background-color-down: var(--spectrum-gray-200)
	--spectrum-assetlist-item-background-color-hover: var(--spectrum-gray-100)
	--spectrum-assetlist-width: 272px
	--spectrum-assetlist-child-indicator-animation: var(--spectrum-animation-duration-100)
	--spectrum-assetlist-item-height: var(--spectrum-spacing-600)
	--spectrum-assetlist-item-padding-inline-start: var(--spectrum-spacing-300)
	--spectrum-assetlist-item-padding-inline-end: var(--spectrum-spacing-300)
	--spectrum-assetlist-item-margin-block-end: var(--spectrum-spacing-75)
	--spectrum-assetlist-item-border-radius: var(--spectrum-spacing-75)
	--spectrum-assetlist-item-animation: var(--spectrum-animation-duration-100)
	--spectrum-assetlist-item-font-size: var(--spectrum-font-size-100)
	--spectrum-assetlist-item-font-weight: var(--spectrum-regular-font-weight)
	--spectrum-assetlist-thumbnail-width: var(--spectrum-spacing-400)
	--spectrum-assetlist-thumbnail-height: var(--spectrum-spacing-400)
	--spectrum-assetlist-thumbnail-margin-inline-start: var(--spectrum-spacing-100)
	--spectrum-assetlist-item-label-padding-inline-start: var(--spectrum-spacing-100)
	--spectrum-assetlist-label-color: var(--spectrum-neutral-content-color-default)
	margin-block-start: 0
	margin-block-end: 0
	padding: 0

global css .spectrum-AssetList@dir(rtl), [dir="rtl"] .spectrum-AssetList
	--spectrum-logical-rotation: matrix(-1, 0, 0, 1, 0, 0)

global css .spectrum-AssetList-item
	position: relative
	color: var(--highcontrast-assetlist-label-color, var(--mod-assetlist-label-color, var(--spectrum-assetlist-label-color)))
	display: flex
	box-sizing: border-box
	align-items: center
	inline-size: var(--mod-assetlist-width, var(--spectrum-assetlist-width))
	padding-block: 0
	padding-inline: var(--mod-assetlist-item-padding-inline-start, var(--spectrum-assetlist-item-padding-inline-start)) var(--mod-assetlist-item-padding-inline-end, var(--spectrum-assetlist-item-padding-inline-end))
	margin-block: 0 var(--mod-assetlist-item-margin-bottom, var(--spectrum-assetlist-item-margin-block-end))
	margin-inline: 0
	transition-property: background-color
	transition-duration: var(--mod-assetlist-item-animation, var(--spectrum-assetlist-item-animation))
	transition-timing-function: ease-in-out
	transition-delay: 0s
	font-size: var(--mod-assetlist-item-font-size, var(--spectrum-assetlist-item-font-size))
	font-weight: var(--mod-assetlist-item-font-weight, var(--spectrum-assetlist-item-font-weight))
	font-style: normal
	cursor: pointer
	outline: none

global css .spectrum-AssetList-item, .spectrum-AssetList-item@before
	block-size: var(--mod-assetlist-item-height, var(--spectrum-assetlist-item-height))
	border-radius: var(--mod-assetlist-item-border-radius, var(--spectrum-assetlist-item-border-radius))

global css .spectrum-AssetList-item@before
	content: ""
	position: absolute
	inset-inline-start: 0
	inset-inline-end: 0
	background-color: initial

global css .spectrum-AssetList-item.is-selectable .spectrum-Checkbox, .spectrum-AssetList-item.is-selected .spectrum-Checkbox, .spectrum-AssetList-item@focus .spectrum-Checkbox
	display: inline-flex

global css .spectrum-AssetList-item.is-branch .spectrum-AssetList-itemChildIndicator
	display: block

global css .spectrum-AssetList-item .spectrum-AssetList-itemThumbnail
	border-style: none
	inline-size: var(--mod-assetlist-thumbnail-width, var(--spectrum-assetlist-thumbnail-width))
	block-size: var(--mod-assetlist-thumnail-height, var(--spectrum-assetlist-thumbnail-height))
	margin-inline-start: var(--mod-assetlist-thumbnail-margin-left, var(--spectrum-assetlist-thumbnail-margin-inline-start))
	vertical-align: middle

global css .spectrum-AssetList-item.is-focused@focus-within, .spectrum-AssetList-item@focus-within@focus-visible
	background-color: var(--highcontrast-assetlist-item-background-color-hover, var(--mod-assetlist-item-background-color-hover, var(--spectrum-assetlist-item-background-color-hover)))

global css .spectrum-AssetList-item.is-focused@focus-within@before, .spectrum-AssetList-item@focus-within@focus-visible@before
	box-shadow: 0 0 0 2px var(--highcontrast-assetlist-border-color-key-focus, var(--mod-assetlist-border-color-key-focus, var(--spectrum-assetlist-border-color-key-focus))) inset

global css .spectrum-AssetList-item.is-navigated, .spectrum-AssetList-item.is-navigated@focus
	background-color: var(--mod-assetlist-item-background-color-down, var(--spectrum-assetlist-item-background-color-down))

global css .spectrum-AssetList-item.is-selected
	background-color: var(--highcontrast-assetlist-item-background-color-selected, var(--mod-assetlist-item-background-color-selected, var(--spectrum-assetlist-item-background-color-selected)))

global css .spectrum-AssetList-item.is-selected@focus
	background-color: var(--highcontrast-assetlist-item-background-color-selected-hover, var(--mod-assetlist-item-background-color-selected-hover, var(--spectrum-assetlist-item-background-color-selected-hover)))

global css @media(hover: hover)
	.spectrum-AssetList-item@hover .spectrum-Checkbox
		display: inline-flex
	.spectrum-AssetList-item@hover
		background-color: var(--highcontrast-assetlist-item-background-color-hover, var(--mod-assetlist-item-background-color-hover, var(--spectrum-assetlist-item-background-color-hover)))
	.spectrum-AssetList-item.is-navigated@hover
		background-color: var(--mod-assetlist-item-background-color-down, var(--spectrum-assetlist-item-background-color-down))
	.spectrum-AssetList-item.is-selected@hover
		background-color: var(--highcontrast-assetlist-item-background-color-selected-hover, var(--mod-assetlist-item-background-color-selected-hover, var(--spectrum-assetlist-item-background-color-selected-hover)))

global css .spectrum-AssetList-itemSelector
	display: none

global css .spectrum-AssetList-itemChildIndicator
	display: none
	transition-property: transform
	transition-duration: var(--mod-assetlist-child-indicator-animation, var(--spectrum-assetlist-child-indicator-animation))
	transition-timing-function: ease
	transition-delay: 0s
	transform: var(--spectrum-logical-rotation, initial)

global css .spectrum-AssetList-itemLabel
	flex: 1
	padding-inline-start: var(--mod-assetlist-item-label-padding-inline-start, var(--spectrum-assetlist-item-label-padding-inline-start))
	text-overflow: ellipsis
	overflow: hidden
	white-space: nowrap

global css @media(forced-colors: active)
	.spectrum-AssetList-item
		--highcontrast-assetlist-border-color-key-focus: Highlight
		--highcontrast-assetlist-item-background-color-hover: Highlight
		--highcontrast-assetlist-item-background-color-selected-hover: Highlight
		--highcontrast-assetlist-label-color: ButtonText
		--highcontrast-assetlist-item-background-color-selected: SelectedItem
		forced-color-adjust: none
	.spectrum-AssetList-item.is-navigated, .spectrum-AssetList-item.is-selected
		--highcontrast-assetlist-label-color: HighlightText
	.spectrum-AssetList-item@hover
		--highcontrast-assetlist-label-color: HighlightText

# ---- @spectrum-css/assetlist/dist/themes/express.css

global css .spectrum.spectrum--express
	--system-asset-list-item-background-color-down: var(--spectrum-gray-300)
	--system-asset-list-item-background-color-hover: var(--spectrum-gray-200)

# ---- What the AssetList tag adds to the rules above ----
#
# Everything the AssetList adds to Spectrum. Spectrum's own rules are above.

# Spectrum's list is a column that fills what holds it; the tag is that column.
global css .spectrum-AssetList-host
	display: block

# A row is a tag of its own, so the rows Spectrum lays out are one level in. The tag itself is
# a block, or the rows would sit in a line of text.
global css .spectrum-AssetList-itemHost
	display: block

# Spectrum draws the row's selected and hover states with an absolutely positioned `::before`
# filling the row. A positioned element paints over its parent's unpositioned children, so
# that overlay sat on top of the checkbox and took every press meant for it: the row ticked
# nothing and the box could not be reached by pointer at all. Positioning the tick puts it
# back on top.
global css .spectrum-AssetList-itemTick
	position: relative

# A folder's children are indented under it, and gone when it is shut.
global css .spectrum-AssetList-itemChildren
	padding-inline-start: var(--spectrum-spacing-300)

# A folder slides open and shut, the same way an accordion's sections do: a one-row grid whose
# row goes from 0fr to 1fr, because a height nobody knows in advance cannot be animated any
# other way. What a shut folder holds stays out of everyone's way — `visibility: hidden` takes
# it out of the tab order and out of a screen reader, as `display: none` did, and it is held
# back until the slide has finished so the rows do not vanish halfway up.
global css .spectrum-AssetList-itemChildrenWrap
	display: grid
	grid-template-rows: 0fr
	visibility: hidden
	transition-property: grid-template-rows, visibility
	transition-duration: var(--spectrum-animation-duration-300), 0s
	transition-timing-function: cubic-bezier(0.45, 0, 0.4, 1), linear
	transition-delay: 0s, var(--spectrum-animation-duration-300)

global css .spectrum-AssetList-itemChildrenWrap.is-open
	grid-template-rows: 1fr
	visibility: visible
	transition-delay: 0s, 0s

# The row is the thing with the height, so what is in it has to be allowed to be shorter than
# its own content while the slide is running.
global css .spectrum-AssetList-itemChildrenWrap > .spectrum-AssetList-itemChildren
	overflow: hidden
	min-block-size: 0

# For anyone who asked for less movement, a folder still opens and shuts — it just does it at
# once, with no slide to follow.
global css @media(prefers-reduced-motion: reduce)
	.spectrum-AssetList-itemChildrenWrap
		transition-duration: 0s, 0s
		transition-delay: 0s, 0s

# The chevron Spectrum turns when a folder opens: it places and colors it but never sizes it.
global css .spectrum-AssetList-itemChevron
	inline-size: 10px
	block-size: 10px

# Spectrum hides the row's selector unless it is one of its own checkboxes; the row's tick is
# the browser's, so it is shown here instead.
global css .spectrum-AssetList-itemHost .spectrum-AssetList-item.is-selectable .spectrum-AssetList-itemSelector
	display: inline-flex
	align-items: center

# The row's tick is the browser's checkbox, kept to the size of the mark it stands for.
global css .spectrum-AssetList-itemTick input
	inline-size: 14px
	block-size: 14px
	margin: 0
	accent-color: var(--spectrum-accent-background-color-default)

# Spectrum turns the chevron when a folder opens but leaves the turn to whoever builds the tree.
# It comes from lib/chevron.styles.imba now, which this chevron opts into with
# `spectrum-Chevron--turns`.

# A row out of use takes neither pointer nor keyboard, and says so by fading.
global css .spectrum-AssetList-itemHost .spectrum-AssetList-item.is-disabled
	pointer-events: none
	opacity: 0.4

# The tick at the start of a selectable row is pressed on its own, so it shows the hand.
global css .spectrum-AssetList-itemTick, .spectrum-AssetList-itemTick input
	cursor: pointer

global css .spectrum-AssetList-item.is-disabled .spectrum-AssetList-itemTick, .spectrum-AssetList-item.is-disabled .spectrum-AssetList-itemTick input
	cursor: default

# ==== Mod hooks read by this file (generated by `bun run styles`) ====
#
# Spectrum's --mod-* custom properties are override hooks: nothing declares them, so every
# read here falls through to the --spectrum-* token behind it until an app — or the docs Mods
# panel, which sets them on the wrapper — gives one a value on the element or an ancestor.
# Declaring them here with a value of their own would shadow those overrides, so this is a
# list of what the file reads, not a declaration of it.
#
# Its own:
#   --mod-assetlist-border-color-key-focus
#   --mod-assetlist-child-indicator-animation
#   --mod-assetlist-item-animation
#   --mod-assetlist-item-background-color-down
#   --mod-assetlist-item-background-color-hover
#   --mod-assetlist-item-background-color-selected
#   --mod-assetlist-item-background-color-selected-hover
#   --mod-assetlist-item-border-radius
#   --mod-assetlist-item-font-size
#   --mod-assetlist-item-font-weight
#   --mod-assetlist-item-height
#   --mod-assetlist-item-label-padding-inline-start
#   --mod-assetlist-item-margin-bottom
#   --mod-assetlist-item-padding-inline-end
#   --mod-assetlist-item-padding-inline-start
#   --mod-assetlist-label-color
#   --mod-assetlist-thumbnail-margin-left
#   --mod-assetlist-thumbnail-width
#   --mod-assetlist-thumnail-height
#   --mod-assetlist-width
