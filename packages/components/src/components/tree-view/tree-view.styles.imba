# Spectrum tree view
#
# Copied from @spectrum-css/treeview@12.2.0 (dist/index.css, dist/themes/express.css) and converted
# to Imba css by tools/spectrum-to-imba.ts. Regenerate with `bun run styles` after
# updating the package instead of editing this part. A component's own rules go in the
# "# ==== Local styles" section at the end, if the file has one: regenerating keeps it.
#
# Copyright Adobe. Licensed under the Apache License, Version 2.0
# <http://www.apache.org/licenses/LICENSE-2.0>. Distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND.

# ---- @spectrum-css/treeview/dist/index.css

global css .spectrum-TreeView
	--spectrum-treeview-item-background-color-hover: var(--spectrum-gray-100)
	--spectrum-treeview-item-background-color-focus: var(--spectrum-gray-100)

global css @media(forced-colors: active)
	.spectrum-TreeView
		--highcontrast-treeview-item-background-color-selected: Highlight
		--highcontrast-treeview-item-border-color-selected: Highlight
		--highcontrast-treeview-item-text-color-selected: HighlightText
		--highcontrast-treeview-item-icon-color-selected: HighlightText
		--highcontrast-treeview-item-icon-color: LinkText
		--highcontrast-treeview-item-text-color: LinkText
		--highcontrast-treeview-item-background-color-focus: Highlight
		--highcontrast-treeview-item-text-color-focus: HighlightText
		--highcontrast-treeview-item-border-color-focus: CanvasText
		--highcontrast-treeview-item-icon-color-focus: HighlightText
		--highcontrast-treeview-item-background-color-disabled: Canvas
		--highcontrast-treeview-item-text-color-disabled: GrayText
		--highcontrast-treeview-item-icon-color-disabled: GrayText
		--highcontrast-treeview-heading-color: CanvasText
	.spectrum-TreeView
		--highcontrast-treeview-item-background-color-selected: SelectedItem
		--highcontrast-treeview-item-border-color-selected: SelectedItem
		--highcontrast-treeview-item-text-color-selected: SelectedItemText
		--highcontrast-treeview-item-icon-color-selected: SelectedItemText
	.spectrum-TreeView-itemLabel
		forced-color-adjust: none
		background: rgb(0 0 0 / 0%)
	.spectrum-TreeView-itemLink@before
		forced-color-adjust: none

global css .spectrum-TreeView, .spectrum-TreeView--sizeM
	--spectrum-treeview-font-size: var(--mod-treeview-font-size, var(--spectrum-font-size-100))
	--spectrum-treeview-item-sized-min-block-size: var(--mod-treeview-item-min-block-size, var(--spectrum-component-height-100))
	--spectrum-treeview-item-sized-indentation: var(--spectrum-treeview-item-indentation-medium)
	--spectrum-treeview-heading-bottom-to-text: var(--mod-treeview-heading-bottom-to-text, var(--spectrum-component-edge-to-text-100))
	--spectrum-treeview-item-padding-inline-start: var(--mod-treeview-item-padding-inline-start, var(--spectrum-component-height-100))
	--spectrum-treeview-item-padding-inline-end: var(--mod-treeview-item-padding-inline-end, var(--spectrum-component-edge-to-text-100))
	--spectrum-treeview-indicator-margin-inline-start: var(--mod-treeview-indicator-margin-inline-start, calc(var(--spectrum-component-height-100) * -1))
	--spectrum-treeview-indicator-padding: var(--spectrum-disclosure-indicator-top-to-disclosure-icon-medium)
	--spectrum-treeview-item-min-block-size-thumbnail-offset: var(--spectrum-treeview-item-min-block-size-thumbnail-offset-medium, 0)

global css .spectrum-TreeView--sizeS
	--spectrum-treeview-font-size: var(--mod-treeview-font-size, var(--spectrum-font-size-75))
	--spectrum-treeview-item-sized-min-block-size: var(--mod-treeview-item-min-block-size, var(--spectrum-component-height-75))
	--spectrum-treeview-item-sized-indentation: var(--spectrum-treeview-item-indentation-small)
	--spectrum-treeview-heading-bottom-to-text: var(--mod-treeview-heading-bottom-to-text, var(--spectrum-component-edge-to-text-75))
	--spectrum-treeview-item-padding-inline-start: var(--mod-treeview-item-padding-inline-start, var(--spectrum-component-height-75))
	--spectrum-treeview-item-padding-inline-end: var(--mod-treeview-item-padding-inline-end, var(--spectrum-component-edge-to-text-75))
	--spectrum-treeview-indicator-margin-inline-start: var(--mod-treeview-indicator-margin-inline-start, calc(var(--spectrum-component-height-75) * -1))
	--spectrum-treeview-indicator-padding: var(--spectrum-disclosure-indicator-top-to-disclosure-icon-small)
	--spectrum-treeview-item-min-block-size-thumbnail-offset: 6px

global css .spectrum-TreeView--sizeL
	--spectrum-treeview-font-size: var(--mod-treeview-font-size, var(--spectrum-font-size-200))
	--spectrum-treeview-item-sized-indentation: var(--spectrum-treeview-item-indentation-large)
	--spectrum-treeview-item-sized-min-block-size: var(--mod-treeview-item-min-block-size, var(--spectrum-component-height-200))
	--spectrum-treeview-heading-bottom-to-text: var(--mod-treeview-heading-bottom-to-text, var(--spectrum-component-edge-to-text-200))
	--spectrum-treeview-item-padding-inline-start: var(--mod-treeview-item-padding-inline-start, var(--spectrum-component-height-200))
	--spectrum-treeview-item-padding-inline-end: var(--mod-treeview-item-padding-inline-end, var(--spectrum-component-edge-to-text-200))
	--spectrum-treeview-indicator-margin-inline-start: var(--mod-treeview-indicator-margin-inline-start, calc(var(--spectrum-component-height-200) * -1))
	--spectrum-treeview-indicator-padding: var(--spectrum-disclosure-indicator-top-to-disclosure-icon-large)
	--spectrum-treeview-item-min-block-size-thumbnail-offset: 0

global css .spectrum-TreeView--sizeXL
	--spectrum-treeview-font-size: var(--mod-treeview-font-size, var(--spectrum-font-size-300))
	--spectrum-treeview-item-sized-indentation: var(--spectrum-treeview-item-indentation-extra-large)
	--spectrum-treeview-item-sized-min-block-size: var(--mod-treeview-item-min-block-size, var(--spectrum-component-height-300))
	--spectrum-treeview-heading-bottom-to-text: var(--mod-treeview-heading-bottom-to-text, var(--spectrum-component-edge-to-text-300))
	--spectrum-treeview-item-padding-inline-start: var(--mod-treeview-item-padding-inline-start, var(--spectrum-component-height-300))
	--spectrum-treeview-item-padding-inline-end: var(--mod-treeview-item-padding-inline-end, var(--spectrum-component-edge-to-text-300))
	--spectrum-treeview-indicator-margin-inline-start: var(--mod-treeview-indicator-margin-inline-start, calc(var(--spectrum-component-height-300) * -1))
	--spectrum-treeview-indicator-padding: var(--spectrum-disclosure-indicator-top-to-disclosure-icon-extra-large)
	--spectrum-treeview-item-min-block-size-thumbnail-offset: 0

global css .spectrum-TreeView
	--spectrum-treeview-item-indentation: var(--mod-treeview-item-indentation, var(--spectrum-treeview-item-sized-indentation))
	--spectrum-treeview-section-spacing: var(--mod-treeview-section-spacing, var(--spectrum-treeview-item-indentation))
	--spectrum-treeview-heading-color: var(--highcontrast-treeview-heading-color, var(--mod-treeview-heading-color, var(--spectrum-heading-color)))
	--spectrum-treeview-item-border-size: var(--mod-treeview-item-border-size, var(--spectrum-border-width-200))
	--spectrum-treeview-item-border-size-selected: var(--mod-treeview-item-border-size-selected, 1px)
	--spectrum-treeview-item-border-radius: var(--mod-treeview-item-border-radius, 0px)
	--spectrum-treeview-item-border-color-selected: var(--highcontrast-treeview-item-border-color-selected, var(--mod-treeview-item-border-color-selected, var(--spectrum-blue-800)))
	--spectrum-treeview-item-border-color-focus: var(--highcontrast-treeview-item-border-color-focus, var(--mod-treeview-item-border-color-focus, var(--spectrum-blue-700)))
	--spectrum-treeview-item-border-color-quiet-selected: var(--highcontrast-treeview-item-border-color-selected, var(--mod-treeview-item-border-color-selected-quiet, rgb(0 0 0 / 0%)))
	--spectrum-treeview-item-icon-gap: var(--mod-treeview-item-icon-gap, var(--spectrum-text-to-visual-75))
	--spectrum-treeview-item-icon-color: var(--highcontrast-treeview-item-icon-color, var(--mod-treeview-item-icon-color, var(--spectrum-gray-700)))
	--spectrum-treeview-item-icon-color-hover: var(--highcontrast-treeview-item-text-color-focus, var(--mod-treeview-item-icon-color-hover, var(--spectrum-gray-900)))
	--spectrum-treeview-item-icon-color-focus: var(--highcontrast-treeview-item-icon-color-focus, var(--mod-treeview-item-icon-color-focus, var(--spectrum-gray-900)))
	--spectrum-treeview-item-icon-color-selected: var(--highcontrast-treeview-item-icon-color-selected, var(--mod-treeview-item-icon-color-selected, var(--spectrum-gray-900)))
	--spectrum-treeview-item-icon-color-disabled: var(--highcontrast-treeview-item-icon-color-disabled, var(--mod-treeview-item-icon-color-disabled, var(--spectrum-disabled-content-color)))
	--spectrum-treeview-item-text-color: var(--highcontrast-treeview-item-text-color, var(--mod-treeview-item-text-color, var(--spectrum-neutral-content-color-default)))
	--spectrum-treeview-item-text-color-selected: var(--highcontrast-treeview-item-text-color-selected, var(--mod-treeview-item-text-color-selected, var(--spectrum-gray-900)))
	--spectrum-treeview-item-text-color-disabled: var(--highcontrast-treeview-item-text-color-disabled, var(--mod-treeview-item-text-color-disabled, var(--spectrum-gray-500)))
	--spectrum-treeview-item-text-color-focus: var(--highcontrast-treeview-item-text-color-focus, var(--mod-treeview-item-text-color-focus, var(--spectrum-gray-900)))
	--spectrum-treeview-item-text-color-hover: var(--highcontrast-treeview-item-text-color-focus, var(--mod-treeview-item-text-color-hover, var(--spectrum-gray-900)))
	--spectrum-treeview-indicator-animation-duration: var(--mod-treeview-indicator-animation-duration, var(--spectrum-animation-duration-100))
	--spectrum-treeview-item-min-block-size: var(--mod-treeview-item-min-block-size, var(--spectrum-treeview-item-sized-min-block-size))
	display: block
	position: relative
	padding: 0
	list-style: none
	outline: none
	-webkit-user-select: none
	user-select: none
	line-height: var(--mod-treeview-line-height, var(--spectrum-line-height-200))
	margin-block: var(--mod-treeview-margin-block, 1em)
	font-size: var(--spectrum-treeview-font-size)

global css .spectrum-TreeView.spectrum-TreeView--quiet
	--mod-treeview-item-background-color-selected: var(--highcontrast-treeview-item-background-color-selected, var(--mod-treeview-item-background-color-quiet-selected, var(--spectrum-treeview-item-background-color-quiet-selected)))
	--mod-treeview-item-border-color-selected: var(--spectrum-treeview-item-border-color-quiet-selected)

global css .spectrum-TreeView.spectrum-TreeView--thumbnail
	--spectrum-treeview-item-min-block-size: var(--mod-treeview-item-min-block-size-thumbnail, calc(var(--spectrum-treeview-item-sized-min-block-size) + var(--spectrum-treeview-item-min-block-size-thumbnail-offset)))

global css .spectrum-TreeView.spectrum-TreeView--detached
	--mod-treeview-item-border-radius: var(--mod-treeview-item-border-radius-detached, var(--spectrum-corner-radius-100))

global css .spectrum-TreeView@dir(rtl), [dir="rtl"] .spectrum-TreeView
	--spectrum-logical-rotation: matrix(-1, 0, 0, 1, 0, 0)

global css .spectrum-TreeView .spectrum-TreeView
	position: static
	block-size: 0
	display: none
	padding-inline-start: var(--spectrum-treeview-item-indentation)
	margin-block: 0

global css .spectrum-TreeView-item
	overflow: hidden

global css .spectrum-TreeView-item.is-open > .spectrum-TreeView-itemLink > .spectrum-TreeView-itemIndicator
	transform: var(--spectrum-logical-rotation, initial) rotate(90deg)

global css .spectrum-TreeView-item.is-open > .spectrum-TreeView
	block-size: auto
	display: block

global css .spectrum-TreeView-item.is-drop-target > .spectrum-TreeView-itemLink, .spectrum-TreeView-item.is-selected > .spectrum-TreeView-itemLink
	color: var(--spectrum-treeview-item-text-color-selected)

global css .spectrum-TreeView-item.is-drop-target > .spectrum-TreeView-itemLink@before, .spectrum-TreeView-item.is-selected > .spectrum-TreeView-itemLink@before
	background-color: var(--highcontrast-treeview-item-background-color-selected, var(--mod-treeview-item-background-color-selected, var(--spectrum-treeview-item-background-color-selected)))

global css .spectrum-TreeView-item.is-drop-target > .spectrum-TreeView-itemLink .spectrum-TreeView-itemIcon, .spectrum-TreeView-item.is-selected > .spectrum-TreeView-itemLink .spectrum-TreeView-itemIcon
	color: var(--spectrum-treeview-item-icon-color-selected)

global css .spectrum-TreeView-item.is-drop-target > .spectrum-TreeView-itemLink@not(@focus-visible)@before, .spectrum-TreeView-item.is-selected > .spectrum-TreeView-itemLink@not(@focus-visible)@before
	border-color: var(--spectrum-treeview-item-border-color-selected)

global css .spectrum-TreeView-item.is-selected > .spectrum-TreeView-itemLink@not(@focus-visible)@before
	border-width: var(--spectrum-treeview-item-border-size-selected)

global css .spectrum-TreeView-item.is-drop-target > .spectrum-TreeView-itemLink@before
	border-width: var(--spectrum-treeview-item-border-size)

global css .spectrum-TreeView-item.is-disabled > .spectrum-TreeView-itemLink
	color: var(--spectrum-treeview-item-text-color-disabled)

global css .spectrum-TreeView-item.is-disabled > .spectrum-TreeView-itemLink@before
	background-color: var(--highcontrast-treeview-item-background-color-disabled, rgb(0 0 0 / 0%))

global css .spectrum-TreeView-item.is-disabled > .spectrum-TreeView-itemLink .spectrum-Icon
	color: var(--spectrum-treeview-item-icon-color-disabled)

global css .spectrum-TreeView-itemLabel
	overflow: hidden
	text-overflow: ellipsis
	position: relative

global css .spectrum-TreeView-itemLink
	display: flex
	flex-flow: row nowrap
	align-items: center
	padding-inline-start: var(--spectrum-treeview-item-padding-inline-start)
	padding-inline-end: var(--spectrum-treeview-item-padding-inline-end)
	color: var(--spectrum-treeview-item-text-color)
	-webkit-text-decoration: none
	text-decoration: none
	outline: none
	cursor: pointer
	white-space: nowrap
	overflow: hidden

global css .spectrum-TreeView-itemLink, .spectrum-TreeView-itemLink@before
	box-sizing: border-box
	min-block-size: var(--spectrum-treeview-item-min-block-size)

global css .spectrum-TreeView-itemLink@before
	content: "\00a0"
	position: absolute
	inset-inline: 0
	border-style: solid
	border-color: rgb(0 0 0 / 0%)
	border-width: var(--spectrum-treeview-item-border-size) 0
	border-radius: var(--spectrum-treeview-item-border-radius)
	background-color: initial
	color: rgb(0 0 0 / 0%)

global css .spectrum-TreeView-itemLink@focus-visible
	color: var(--spectrum-treeview-item-text-color-focus)

global css .spectrum-TreeView-itemLink@focus-visible@before
	background-color: var(--highcontrast-treeview-item-background-color-focus, var(--mod-treeview-item-background-color-focus, var(--spectrum-treeview-item-background-color-focus)))
	border-width: var(--spectrum-treeview-item-border-size)
	border-color: var(--spectrum-treeview-item-border-color-focus)

global css .spectrum-TreeView-itemLink@focus-visible .spectrum-TreeView-itemIcon
	color: var(--spectrum-treeview-item-icon-color-focus)

global css @media(hover: hover)
	.spectrum-TreeView-itemLink@hover
		color: var(--spectrum-treeview-item-text-color-hover)
	.spectrum-TreeView-itemLink@hover@before
		background-color: var(--highcontrast-treeview-item-background-color-focus, var(--mod-treeview-item-background-color-hover, var(--spectrum-treeview-item-background-color-hover)))
	.spectrum-TreeView-itemLink@hover .spectrum-TreeView-itemIcon
		color: var(--spectrum-treeview-item-icon-color-hover)

global css .spectrum-TreeView-itemIcon
	position: relative
	vertical-align: top
	flex-shrink: 0
	margin-inline-end: var(--spectrum-treeview-item-icon-gap)
	color: var(--spectrum-treeview-item-icon-color)

global css .spectrum-TreeView-itemIndicator
	display: block
	box-sizing: initial
	position: relative
	flex-shrink: 0
	z-index: 1
	padding-inline: var(--mod-treeview-indicator-padding-inline, var(--spectrum-treeview-indicator-padding))
	padding-block: var(--mod-treeview-indicator-padding-block, var(--spectrum-treeview-indicator-padding))
	margin-inline-start: var(--spectrum-treeview-indicator-margin-inline-start)
	transition-property: transform
	transition-duration: var(--spectrum-treeview-indicator-animation-duration)
	transition-timing-function: ease
	transition-delay: 0s
	pointer-events: all
	transform: var(--spectrum-logical-rotation, initial)

global css .spectrum-TreeView-section > .spectrum-TreeView
	display: block
	block-size: auto
	padding-inline-start: 0

global css .spectrum-TreeView-section@not(@first-child)
	margin-block-start: var(--spectrum-treeview-section-spacing)

global css .spectrum-TreeView-heading
	padding-block-end: var(--spectrum-treeview-heading-bottom-to-text)
	font-weight: var(--mod-treeview-heading-font-weight, var(--spectrum-bold-font-weight))
	color: var(--spectrum-treeview-heading-color)

global css .spectrum-TreeView-item--indent1
	padding-inline-start: calc(var(--spectrum-treeview-item-indentation) * 1)

global css .spectrum-TreeView-item--indent2
	padding-inline-start: calc(var(--spectrum-treeview-item-indentation) * 2)

global css .spectrum-TreeView-item--indent3
	padding-inline-start: calc(var(--spectrum-treeview-item-indentation) * 3)

global css .spectrum-TreeView-item--indent4
	padding-inline-start: calc(var(--spectrum-treeview-item-indentation) * 4)

global css .spectrum-TreeView-item--indent5
	padding-inline-start: calc(var(--spectrum-treeview-item-indentation) * 5)

global css .spectrum-TreeView-item--indent6
	padding-inline-start: calc(var(--spectrum-treeview-item-indentation) * 6)

global css .spectrum-TreeView-item--indent7
	padding-inline-start: calc(var(--spectrum-treeview-item-indentation) * 7)

global css .spectrum-TreeView-item--indent8
	padding-inline-start: calc(var(--spectrum-treeview-item-indentation) * 8)

global css .spectrum-TreeView-item--indent9
	padding-inline-start: calc(var(--spectrum-treeview-item-indentation) * 9)

global css .spectrum-TreeView-item--indent10
	padding-inline-start: calc(var(--spectrum-treeview-item-indentation) * 10)

global css .spectrum-TreeView--thumbnail .spectrum-TreeView-itemThumbnail
	flex-shrink: 0
	margin-inline-end: var(--spectrum-treeview-item-icon-gap)

# ---- @spectrum-css/treeview/dist/themes/express.css

global css .spectrum.spectrum--express
	--system-tree-view-item-background-color-hover: var(--spectrum-gray-200)
	--system-tree-view-item-background-color-focus: var(--spectrum-gray-200)

# ==== Local styles of the TreeView tag (kept by `bun run styles`) ====
#
# Everything the TreeView adds to Spectrum. Spectrum's own rules are above.

global css .spectrum-TreeView-host
	display: block

# Spectrum turns an open folder's chevron with `var(--spectrum-logical-rotation, initial)
# rotate(90deg)`, and sets the variable only for right to left: everywhere else the fallback
# makes it `initial rotate(90deg)`, which is no transform at all, and the chevron never turned.
# No rotation is the left-to-right value; Spectrum's own right-to-left rule outranks this one.
global css .spectrum-TreeView
	--spectrum-logical-rotation: rotate(0deg)

# the rows are focused themselves (they are the tree items), so they take Spectrum's link
# rules, and a press anywhere on one is a press on it
global css .spectrum-TreeView-itemLink
	cursor: pointer
	user-select: none

global css .spectrum-TreeView-item.is-disabled > .spectrum-TreeView-itemLink
	cursor: default

# a section's title is not a row: no hand over it
global css .spectrum-TreeView-heading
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
#   --mod-treeview-font-size
#   --mod-treeview-heading-bottom-to-text
#   --mod-treeview-heading-color
#   --mod-treeview-heading-font-weight
#   --mod-treeview-indicator-animation-duration
#   --mod-treeview-indicator-margin-inline-start
#   --mod-treeview-indicator-padding-block
#   --mod-treeview-indicator-padding-inline
#   --mod-treeview-item-background-color-focus
#   --mod-treeview-item-background-color-hover
#   --mod-treeview-item-background-color-quiet-selected
#   --mod-treeview-item-background-color-selected
#   --mod-treeview-item-border-color-focus
#   --mod-treeview-item-border-color-selected
#   --mod-treeview-item-border-color-selected-quiet
#   --mod-treeview-item-border-radius
#   --mod-treeview-item-border-radius-detached
#   --mod-treeview-item-border-size
#   --mod-treeview-item-border-size-selected
#   --mod-treeview-item-icon-color
#   --mod-treeview-item-icon-color-disabled
#   --mod-treeview-item-icon-color-focus
#   --mod-treeview-item-icon-color-hover
#   --mod-treeview-item-icon-color-selected
#   --mod-treeview-item-icon-gap
#   --mod-treeview-item-indentation
#   --mod-treeview-item-min-block-size
#   --mod-treeview-item-min-block-size-thumbnail
#   --mod-treeview-item-padding-inline-end
#   --mod-treeview-item-padding-inline-start
#   --mod-treeview-item-text-color
#   --mod-treeview-item-text-color-disabled
#   --mod-treeview-item-text-color-focus
#   --mod-treeview-item-text-color-hover
#   --mod-treeview-item-text-color-selected
#   --mod-treeview-line-height
#   --mod-treeview-margin-block
#   --mod-treeview-section-spacing
