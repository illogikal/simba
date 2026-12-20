# Spectrum split view
#
# Copied from @spectrum-css/splitview@7.2.0 (dist/index.css, dist/themes/express.css) and converted
# to Imba css by tools/spectrum-to-imba.ts. Regenerate with `bun run styles` after
# updating the package instead of editing this part. A component's own rules go in the
# "# ==== Local styles" section at the end, if the file has one: regenerating keeps it.
#
# Copyright Adobe. Licensed under the Apache License, Version 2.0
# <http://www.apache.org/licenses/LICENSE-2.0>. Distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND.

# ---- @spectrum-css/splitview/dist/index.css

global css .spectrum-SplitView
	--spectrum-splitview-background-color: var(--spectrum-gray-75)
	--spectrum-splitview-handle-background-color: var(--spectrum-gray-200)
	--spectrum-splitview-gripper-border-radius: 2px
	--spectrum-splitview-vertical-width: 100%
	--spectrum-splitview-vertical-gripper-width: 50%
	--spectrum-splitview-vertical-gripper-outer-width: 100%
	--spectrum-splitview-vertical-gripper-reset: 0
	--spectrum-splitview-content-color: var(--spectrum-body-color)
	--spectrum-splitview-handle-background-color-hover: var(--spectrum-gray-400)
	--spectrum-splitview-handle-background-color-down: var(--spectrum-gray-800)
	--spectrum-splitview-handle-background-color-focus: var(--spectrum-focus-indicator-color)
	--spectrum-splitview-handle-width: var(--spectrum-border-width-200)
	--spectrum-splitview-gripper-width: var(--spectrum-border-width-400)
	--spectrum-splitview-gripper-height: 16px
	--spectrum-splitview-gripper-border-width-horizontal: 3px
	--spectrum-splitview-gripper-border-width-vertical: var(--spectrum-border-width-400)
	display: flex
	overflow: hidden

global css .spectrum-SplitView-pane
	block-size: 100%
	background-color: var(--mod-splitview-background-color, var(--spectrum-splitview-background-color))
	color: var(--mod-splitview-content-color, var(--spectrum-splitview-content-color))

global css .spectrum-SplitView-gripper
	content: ""
	display: block
	position: absolute
	border-style: solid
	border-radius: var(--mod-splitview-gripper-border-radius, var(--spectrum-splitview-gripper-border-radius))
	border-color: var(--highcontrast-splitview-handle-background-color, var(--mod-splitview-handle-background-color, var(--spectrum-splitview-handle-background-color)))
	inset-block-start: 50%
	transform: translateY(-50%)
	touch-action: none
	inset-inline-start: calc((var(--mod-splitview-gripper-width, var(--spectrum-splitview-gripper-width)) + (2 * var(--mod-splitview-gripper-border-width-vertical, var(--spectrum-splitview-gripper-border-width-vertical))) - var(--mod-splitview-gripper-width, var(--spectrum-splitview-gripper-width))) / 2 * -1)
	inline-size: var(--mod-splitview-gripper-width, var(--spectrum-splitview-gripper-width))
	block-size: var(--mod-splitview-gripper-height, var(--spectrum-splitview-gripper-height))
	border-block-width: var(--mod-splitview-gripper-border-width-vertical, var(--spectrum-splitview-gripper-border-width-vertical))
	border-inline-width: var(--mod-splitview-gripper-border-width-horizontal, var(--spectrum-splitview-gripper-border-width-horizontal))

global css .spectrum-SplitView-gripper@before
	background-color: var(--highcontrast-splitview-handle-background-color, var(--mod-splitview-handle-background-color, var(--spectrum-splitview-handle-background-color)))

global css .spectrum-SplitView-splitter
	position: relative
	background-color: var(--highcontrast-splitview-handle-background-color, var(--mod-splitview-handle-background-color, var(--spectrum-splitview-handle-background-color)))
	-webkit-user-select: none
	user-select: none
	inline-size: var(--mod-splitview-handle-width, var(--spectrum-splitview-handle-width))
	block-size: 100%
	z-index: 1

global css .spectrum-SplitView-splitter.is-collapsed-end .spectrum-SplitView-gripper@before, .spectrum-SplitView-splitter.is-collapsed-start .spectrum-SplitView-gripper@before
	content: ""
	position: absolute
	inset-block-start: 0
	inset-inline-start: calc(50% - var(--mod-splitview-handle-width, var(--spectrum-splitview-handle-width)) / 2)
	inline-size: var(--mod-splitview-handle-width, var(--spectrum-splitview-handle-width))
	block-size: 100%

global css .spectrum-SplitView-splitter.is-collapsed-start .spectrum-SplitView-gripper
	inset-inline-start: 0

global css .spectrum-SplitView-splitter.is-collapsed-end .spectrum-SplitView-gripper
	inset-inline-end: 0
	inset-inline-start: auto

global css .spectrum-SplitView-splitter.is-draggable.is-hovered
	background-color: var(--highcontrast-splitview-handle-background-color-hover, var(--mod-splitview-handle-background-color-hover, var(--spectrum-splitview-handle-background-color-hover)))

global css .spectrum-SplitView-splitter.is-draggable.is-hovered .spectrum-SplitView-gripper
	border-color: var(--highcontrast-splitview-handle-background-color-hover, var(--mod-splitview-handle-background-color-hover, var(--spectrum-splitview-handle-background-color-hover)))

global css .spectrum-SplitView-splitter.is-draggable.is-hovered .spectrum-SplitView-gripper@before
	background-color: var(--highcontrast-splitview-handle-background-color-hover, var(--mod-splitview-handle-background-color-hover, var(--spectrum-splitview-handle-background-color-hover)))

global css @media(hover: hover)
	.spectrum-SplitView-splitter.is-draggable@hover
		background-color: var(--highcontrast-splitview-handle-background-color-hover, var(--mod-splitview-handle-background-color-hover, var(--spectrum-splitview-handle-background-color-hover)))
	.spectrum-SplitView-splitter.is-draggable@hover .spectrum-SplitView-gripper
		border-color: var(--highcontrast-splitview-handle-background-color-hover, var(--mod-splitview-handle-background-color-hover, var(--spectrum-splitview-handle-background-color-hover)))
	.spectrum-SplitView-splitter.is-draggable@hover .spectrum-SplitView-gripper@before
		background-color: var(--highcontrast-splitview-handle-background-color-hover, var(--mod-splitview-handle-background-color-hover, var(--spectrum-splitview-handle-background-color-hover)))

global css .spectrum-SplitView-splitter.is-draggable.is-active, .spectrum-SplitView-splitter.is-draggable@active
	background-color: var(--highcontrast-splitview-handle-background-color-down, var(--mod-splitview-handle-background-color-down, var(--spectrum-splitview-handle-background-color-down)))

global css .spectrum-SplitView-splitter.is-draggable.is-active .spectrum-SplitView-gripper, .spectrum-SplitView-splitter.is-draggable@active .spectrum-SplitView-gripper
	border-color: var(--highcontrast-splitview-handle-background-color-down, var(--mod-splitview-handle-background-color-down, var(--spectrum-splitview-handle-background-color-down)))

global css .spectrum-SplitView-splitter.is-draggable.is-active .spectrum-SplitView-gripper@before, .spectrum-SplitView-splitter.is-draggable@active .spectrum-SplitView-gripper@before
	background-color: var(--highcontrast-splitview-handle-background-color-down, var(--mod-splitview-handle-background-color-down, var(--spectrum-splitview-handle-background-color-down)))

global css .spectrum-SplitView-splitter.is-draggable@focus
	outline: none

global css .spectrum-SplitView-splitter.is-draggable@focus-visible
	outline: none
	background-color: var(--highcontrast-splitview-handle-background-color-focus, var(--mod-splitview-handle-background-color-focus, var(--spectrum-splitview-handle-background-color-focus)))

global css .spectrum-SplitView-splitter.is-draggable@focus-visible .spectrum-SplitView-gripper
	border-color: var(--highcontrast-splitview-handle-background-color-focus, var(--mod-splitview-handle-background-color-focus, var(--spectrum-splitview-handle-background-color-focus)))
	box-shadow: 0 0 0 1px var(--highcontrast-splitview-handle-background-color-focus, var(--mod-splitview-handle-background-color-focus, var(--spectrum-splitview-handle-background-color-focus)))

global css .spectrum-SplitView-splitter.is-draggable@focus-visible .spectrum-SplitView-gripper@before
	background-color: var(--highcontrast-splitview-handle-background-color-focus, var(--mod-splitview-handle-background-color-focus, var(--spectrum-splitview-handle-background-color-focus)))

global css .spectrum-SplitView--vertical
	flex-direction: column

global css .spectrum-SplitView--vertical .spectrum-SplitView-pane
	block-size: auto
	inline-size: var(--mod-splitview-vertical-width, var(--spectrum-splitview-vertical-width))

global css .spectrum-SplitView--vertical .spectrum-SplitView-gripper
	inset-block-start: calc((var(--mod-splitview-gripper-width, var(--spectrum-splitview-gripper-width)) + (2 * var(--mod-splitview-gripper-border-width-vertical, var(--spectrum-splitview-gripper-border-width-vertical))) - var(--mod-splitview-gripper-width, var(--spectrum-splitview-gripper-width))) / 2 * -1)
	transform: translate(calc(var(--mod-splitview-vertical-gripper-width, var(--spectrum-splitview-vertical-gripper-width)) * -1))
	inset-inline-start: var(--mod-splitview-vertical-gripper-width, var(--spectrum-splitview-vertical-gripper-width))
	inline-size: var(--mod-splitview-gripper-height, var(--spectrum-splitview-gripper-height))
	block-size: var(--mod-splitview-gripper-width, var(--spectrum-splitview-gripper-width))
	border-block-width: var(--mod-splitview-gripper-border-width-horizontal, var(--spectrum-splitview-gripper-border-width-horizontal))
	border-inline-width: var(--mod-splitview-gripper-border-width-vertical, var(--spectrum-splitview-gripper-border-width-vertical))

global css .spectrum-SplitView--vertical .spectrum-SplitView-splitter
	inline-size: var(--mod-splitview-vertical-width, var(--spectrum-splitview-vertical-width))
	block-size: var(--mod-splitview-handle-width, var(--spectrum-splitview-handle-width))

global css .spectrum-SplitView--vertical .spectrum-SplitView-splitter.is-collapsed-end .spectrum-SplitView-gripper, .spectrum-SplitView--vertical .spectrum-SplitView-splitter.is-collapsed-start .spectrum-SplitView-gripper
	inset-inline-start: var(--mod-splitview-vertical-gripper-width, var(--spectrum-splitview-vertical-gripper-width))

global css .spectrum-SplitView--vertical .spectrum-SplitView-splitter.is-collapsed-end .spectrum-SplitView-gripper@before, .spectrum-SplitView--vertical .spectrum-SplitView-splitter.is-collapsed-start .spectrum-SplitView-gripper@before
	inset-block-start: calc(var(--mod-splitview-vertical-gripper-width, var(--spectrum-splitview-vertical-gripper-width)) - var(--mod-splitview-handle-width, var(--spectrum-splitview-handle-width)) / 2)
	inset-inline-start: var(--mod-splitview-vertical-gripper-reset, var(--spectrum-splitview-vertical-gripper-reset))
	inline-size: var(--mod-splitview-vertical-gripper-outer-width, var(--spectrum-splitview-vertical-gripper-outer-width))
	block-size: var(--mod-splitview-handle-width, var(--spectrum-splitview-handle-width))

global css .spectrum-SplitView--vertical .spectrum-SplitView-splitter.is-collapsed-start .spectrum-SplitView-gripper
	inset-block-start: var(--mod-splitview-vertical-gripper-reset, var(--spectrum-splitview-vertical-gripper-reset))

global css .spectrum-SplitView--vertical .spectrum-SplitView-splitter.is-collapsed-end .spectrum-SplitView-gripper
	inset-block-start: auto
	inset-block-end: var(--mod-splitview-vertical-gripper-reset, var(--spectrum-splitview-vertical-gripper-reset))

global css @media(forced-colors: active)
	.spectrum-SplitView
		--highcontrast-splitview-handle-background-color: CanvasText
		--highcontrast-splitview-handle-background-color-hover: CanvasText
		--highcontrast-splitview-handle-background-color-down: CanvasText
		--highcontrast-splitview-handle-background-color-focus: Highlight

# ---- @spectrum-css/splitview/dist/themes/express.css

global css .spectrum.spectrum--express
	--system-split-view-background-color: var(--spectrum-gray-100)
	--system-split-view-handle-background-color: var(--spectrum-gray-300)
	--system-split-view-gripper-border-radius: var(--spectrum-corner-radius-75)

# ==== Local styles of the SplitView tag (kept by `bun run styles`) ====
#
# Everything the SplitView adds to Spectrum. Spectrum's own rules are above. Spectrum styles
# the parts but leaves the sharing out of the room to the author, which is what these do.

global css .isn-SplitView
	display: flex
	flex-direction: row
	inline-size: 100%
	block-size: 100%
	min-block-size: 0
	overflow: hidden

global css .isn-SplitView--vertical
	flex-direction: column

# Each pane is given its share as a flex basis and is not allowed to grow past it, so what the
# panes hold cannot push the bar about.
global css .isn-SplitView-pane
	flex-grow: 0
	flex-shrink: 1
	min-inline-size: 0
	min-block-size: 0
	overflow: auto

global css .isn-SplitView-pane.is-collapsed
	display: none

# The bar keeps its width whatever the panes do, and shows which way it can be dragged.
global css .isn-SplitView-splitter
	flex: 0 0 auto
	touch-action: none

global css .isn-SplitView-splitter.is-draggable
	cursor: col-resize

global css .isn-SplitView--vertical .isn-SplitView-splitter.is-draggable
	cursor: row-resize

global css .isn-SplitView-splitter@focus-visible
	outline: var(--spectrum-focus-indicator-thickness) solid var(--spectrum-focus-indicator-color)
	outline-offset: var(--spectrum-focus-indicator-gap)

# A folded-away first pane leaves the bar at the edge, which is where it is grabbed to bring
# the pane back.
global css .isn-SplitView.is-collapsed .isn-SplitView-pane--first
	display: none

# ==== Local styles of the SplitView tag (kept by `bun run styles`) ====
#
# Everything the SplitView adds to Spectrum. Spectrum's own rules are above.

global css .isn-SplitView
	display: flex
	flex-direction: row
	inline-size: 100%
	block-size: 100%
	min-block-size: 0
	overflow: hidden

global css .isn-SplitView--vertical
	flex-direction: column

# Each pane is given its share as a flex basis and is not allowed to grow past it, so what the
# panes hold cannot push the bar about.
global css .isn-SplitView-pane
	flex-grow: 0
	flex-shrink: 1
	min-inline-size: 0
	min-block-size: 0
	overflow: auto

# The bar keeps its size whatever the panes do, and shows which way it can be dragged.
global css .isn-SplitView-splitter
	flex: 0 0 auto
	touch-action: none

global css .isn-SplitView-splitter.is-draggable
	cursor: col-resize

global css .isn-SplitView--vertical .isn-SplitView-splitter.is-draggable
	cursor: row-resize

global css .isn-SplitView-splitter@focus-visible
	outline: var(--spectrum-focus-indicator-thickness) solid var(--spectrum-focus-indicator-color)
	outline-offset: var(--spectrum-focus-indicator-gap)

# A folded-away first pane leaves the bar at the edge, which is where it is grabbed to bring
# the pane back.
global css .isn-SplitView.is-collapsed .isn-SplitView-pane--first
	display: none

# ==== Mod hooks read by this file (generated by `bun run styles`) ====
#
# Spectrum's --mod-* custom properties are override hooks: nothing declares them, so every
# read here falls through to the --spectrum-* token behind it until an app — or the docs Mods
# panel, which sets them on the wrapper — gives one a value on the element or an ancestor.
# Declaring them here with a value of their own would shadow those overrides, so this is a
# list of what the file reads, not a declaration of it.
#
# Its own:
#   --mod-splitview-background-color
#   --mod-splitview-content-color
#   --mod-splitview-gripper-border-radius
#   --mod-splitview-gripper-border-width-horizontal
#   --mod-splitview-gripper-border-width-vertical
#   --mod-splitview-gripper-height
#   --mod-splitview-gripper-width
#   --mod-splitview-handle-background-color
#   --mod-splitview-handle-background-color-down
#   --mod-splitview-handle-background-color-focus
#   --mod-splitview-handle-background-color-hover
#   --mod-splitview-handle-width
#   --mod-splitview-vertical-gripper-outer-width
#   --mod-splitview-vertical-gripper-reset
#   --mod-splitview-vertical-gripper-width
#   --mod-splitview-vertical-width
