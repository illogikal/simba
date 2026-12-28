# Spectrum dialog
#
# Every rule this component is drawn with. It started as @spectrum-css/dialog, converted to
# Imba css by tools/spectrum-to-imba.ts, and is now the component's own: the package is no
# longer read and `bun run styles` no longer rewrites this file. Edit it here.
#
# Copyright Adobe. Licensed under the Apache License, Version 2.0
# <http://www.apache.org/licenses/LICENSE-2.0>. Distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND.

# ---- @spectrum-css/dialog/dist/index.css

global css .spectrum-Dialog
	--spectrum-dialog-confirm-divider-block-spacing-start: var(--spectrum-spacing-300)
	--spectrum-dialog-confirm-divider-block-spacing-end: var(--spectrum-spacing-200)
	--spectrum-dialog-confirm-description-text-color: var(--spectrum-gray-800)
	--spectrum-dialog-confirm-description-padding: var(--spectrum-spacing-50)
	--spectrum-dialog-confirm-gap-size: var(--spectrum-component-pill-edge-to-text-100)
	--spectrum-dialog-confirm-buttongroup-padding-top: var(--spectrum-spacing-600)
	--spectrum-dialog-confirm-close-button-size: var(--spectrum-component-height-100)
	--spectrum-dialog-confirm-close-button-padding: calc(26px - var(--spectrum-component-bottom-to-text-300))
	display: flex
	box-sizing: border-box
	inline-size: var(--mod-dialog-width, var(--mod-dialog-confirm-medium-width, 480px))
	min-inline-size: var(--mod-dialog-min-inline-size, 288px)
	max-inline-size: 100%
	max-block-size: inherit
	outline: none

global css .spectrum-Dialog--sizeS
	--mod-dialog-width: var(--mod-dialog-confirm-small-width, 400px)

global css .spectrum-Dialog--sizeL
	--mod-dialog-width: var(--mod-dialog-confirm-large-width, 640px)

global css .spectrum-Dialog-hero
	grid-area: hero
	block-size: var(--mod-dialog-confirm-hero-height, var(--spectrum-dialog-confirm-hero-height))
	border-start-start-radius: var(--mod-dialog-confirm-border-radius, var(--spectrum-dialog-confirm-border-radius))
	border-start-end-radius: var(--mod-dialog-confirm-border-radius, var(--spectrum-dialog-confirm-border-radius))
	background-size: cover
	background-position: 50%
	overflow: hidden

global css .spectrum-Dialog .spectrum-Dialog-grid
	display: grid
	grid-template-columns: var(--mod-dialog-confirm-padding-grid, var(--spectrum-dialog-confirm-padding-grid)) auto 1fr auto minmax(0, auto) var(--mod-dialog-confirm-padding-grid, var(--spectrum-dialog-confirm-padding-grid))
	grid-template-areas: "hero hero hero hero hero hero" ". . . . . ." ". heading header header header ." ". divider divider divider divider ." ". content content content content ." ". footer footer buttonGroup buttonGroup ." ". . . . . ."
	grid-template-rows: auto var(--mod-dialog-confirm-padding-grid, var(--spectrum-dialog-confirm-padding-grid)) auto auto 1fr auto var(--mod-dialog-confirm-padding-grid, var(--spectrum-dialog-confirm-padding-grid))
	inline-size: 100%

global css .spectrum-Dialog-heading
	grid-area: heading
	margin: 0
	font-size: var(--mod-dialog-confirm-title-text-size, var(--spectrum-dialog-confirm-title-text-size))
	font-weight: var(--mod-dialog-heading-font-weight, var(--spectrum-heading-sans-serif-font-weight))
	line-height: var(--mod-dialog-confirm-title-text-line-height, var(--spectrum-line-height-100))
	color: var(--mod-dialog-confirm-title-text-color, var(--spectrum-gray-900))
	outline: none
	padding-inline-end: var(--mod-dialog-confirm-gap-size, var(--spectrum-dialog-confirm-gap-size))

global css .spectrum-Dialog-heading.spectrum-Dialog-heading--noHeader
	grid-area: heading-start/heading-start/header-end/header-end
	padding-inline-end: 0

global css .spectrum-Dialog-header
	grid-area: header
	display: flex
	align-items: center
	justify-content: flex-end
	box-sizing: border-box
	outline: none

global css .spectrum-Dialog .spectrum-Dialog-divider
	grid-area: divider
	inline-size: 100%
	margin-block-start: var(--mod-dialog-confirm-divider-block-spacing-end, var(--spectrum-dialog-confirm-divider-block-spacing-end))
	margin-block-end: var(--mod-dialog-confirm-divider-block-spacing-start, var(--spectrum-dialog-confirm-divider-block-spacing-start))

global css .spectrum-Dialog--fullscreen .spectrum-Dialog-heading + .spectrum-Dialog-divider
	margin-block-end: calc(var(--mod-dialog-confirm-divider-block-spacing-start, var(--spectrum-dialog-confirm-divider-block-spacing-start)) - var(--mod-dialog-confirm-description-padding, var(--spectrum-dialog-confirm-description-padding)) * 2)

global css .spectrum-Dialog--noDivider .spectrum-Dialog-divider
	display: none

global css .spectrum-Dialog--noDivider .spectrum-Dialog-heading
	padding-block-end: calc(var(--mod-dialog-confirm-divider-block-spacing-end, var(--spectrum-dialog-confirm-divider-block-spacing-end)) + var(--mod-dialog-confirm-divider-block-spacing-start, var(--spectrum-dialog-confirm-divider-block-spacing-start)) + var(--mod-dialog-confirm-divider-height, var(--spectrum-spacing-50)))

global css .spectrum-Dialog-content
	grid-area: content
	box-sizing: border-box
	overflow-y: auto
	-webkit-overflow-scrolling: touch
	outline: none
	font-size: var(--mod-dialog-confirm-description-text-size, var(--spectrum-dialog-confirm-description-text-size))
	font-weight: var(--mod-dialog-confirm-description-font-weight, var(--spectrum-regular-font-weight))
	line-height: var(--mod-dialog-confirm-description-text-line-height, var(--spectrum-line-height-100))
	color: var(--mod-dialog-confirm-description-text-color, var(--spectrum-dialog-confirm-description-text-color))
	padding: calc(var(--mod-dialog-confirm-description-padding, var(--spectrum-dialog-confirm-description-padding)) * 2)
	margin: 0 var(--mod-dialog-confirm-description-margin, calc(var(--spectrum-spacing-50) * -1))

global css .spectrum-Dialog-footer
	grid-area: footer
	padding-block-start: var(--mod-dialog-confirm-footer-padding-top, var(--spectrum-spacing-600))
	display: flex
	flex-wrap: wrap
	outline: none

global css .spectrum-Dialog-footer > *, .spectrum-Dialog-footer > .spectrum-Button + .spectrum-Button
	margin-block-end: 0

global css .spectrum-Dialog-buttonGroup
	grid-area: buttonGroup
	padding-block-start: var(--mod-dialog-confirm-buttongroup-padding-top, var(--spectrum-dialog-confirm-buttongroup-padding-top))
	display: flex
	justify-content: flex-end
	padding-inline-start: var(--mod-dialog-confirm-gap-size, var(--spectrum-dialog-confirm-gap-size))

global css .spectrum-Dialog-buttonGroup.spectrum-Dialog-buttonGroup--noFooter
	grid-area: footer-start/footer-start/buttonGroup-end/buttonGroup-end

global css .spectrum-Dialog.spectrum-Dialog--dismissable .spectrum-Dialog-grid
	grid-template-columns: var(--mod-dialog-confirm-padding-grid, var(--spectrum-dialog-confirm-padding-grid)) auto 1fr auto minmax(0, auto) minmax(0, var(--mod-dialog-confirm-close-button-size, var(--spectrum-dialog-confirm-close-button-size))) var(--mod-dialog-confirm-padding-grid, var(--spectrum-dialog-confirm-padding-grid))
	grid-template-areas: "hero hero hero hero hero hero hero" ". . . . . closeButton closeButton" ". heading header header typeIcon closeButton closeButton" ". divider divider divider divider divider ." ". content content content content content ." ". footer footer buttonGroup buttonGroup buttonGroup ." ". . . . . . ."
	grid-template-rows: auto var(--mod-dialog-confirm-padding-grid, var(--spectrum-dialog-confirm-padding-grid)) auto auto 1fr auto var(--mod-dialog-confirm-padding-grid, var(--spectrum-dialog-confirm-padding-grid))

global css .spectrum-Dialog.spectrum-Dialog--dismissable .spectrum-Dialog-grid .spectrum-Dialog-buttonGroup
	display: none

global css .spectrum-Dialog.spectrum-Dialog--dismissable .spectrum-Dialog-grid .spectrum-Dialog-footer
	grid-area: footer/footer/buttonGroup/buttonGroup
	color: var(--mod-dialog-confirm-description-text-color, var(--spectrum-dialog-confirm-description-text-color))

global css .spectrum-Dialog-closeButton
	grid-area: closeButton
	align-self: start
	justify-self: end
	margin-inline-end: var(--mod-dialog-confirm-close-button-padding, var(--spectrum-dialog-confirm-close-button-padding))
	margin-block-start: var(--mod-dialog-confirm-close-button-padding, var(--spectrum-dialog-confirm-close-button-padding))

global css .spectrum-Dialog--fullscreen
	inline-size: 100%
	block-size: 100%

global css .spectrum-Dialog--fullscreenTakeover
	inline-size: 100%
	block-size: 100%
	border-radius: 0

global css .spectrum-Dialog--fullscreen, .spectrum-Dialog--fullscreenTakeover
	max-block-size: none
	max-inline-size: none

global css .spectrum-Dialog--fullscreen.spectrum-Dialog .spectrum-Dialog-grid, .spectrum-Dialog--fullscreenTakeover.spectrum-Dialog .spectrum-Dialog-grid
	display: grid
	grid-template-columns: var(--mod-dialog-confirm-padding-grid, var(--spectrum-dialog-confirm-padding-grid)) 1fr auto auto var(--mod-dialog-confirm-padding-grid, var(--spectrum-dialog-confirm-padding-grid))
	grid-template-rows: var(--mod-dialog-confirm-padding-grid, var(--spectrum-dialog-confirm-padding-grid)) auto auto 1fr var(--mod-dialog-confirm-padding-grid, var(--spectrum-dialog-confirm-padding-grid))
	grid-template-areas: ". . . . ." ". heading header buttonGroup ." ". divider divider divider ." ". content content content ." ". . . . ."

global css .spectrum-Dialog--fullscreen .spectrum-Dialog-heading, .spectrum-Dialog--fullscreenTakeover .spectrum-Dialog-heading
	font-size: var(--mod-dialog-fullscreen-header-text-size, 28px)

global css .spectrum-Dialog--fullscreen .spectrum-Dialog-content, .spectrum-Dialog--fullscreenTakeover .spectrum-Dialog-content
	max-block-size: none

global css .spectrum-Dialog--fullscreen .spectrum-Dialog-buttonGroup, .spectrum-Dialog--fullscreen .spectrum-Dialog-footer, .spectrum-Dialog--fullscreenTakeover .spectrum-Dialog-buttonGroup, .spectrum-Dialog--fullscreenTakeover .spectrum-Dialog-footer
	padding-block-start: 0

global css .spectrum-Dialog--fullscreen .spectrum-Dialog-footer, .spectrum-Dialog--fullscreenTakeover .spectrum-Dialog-footer
	display: none

global css .spectrum-Dialog--fullscreen .spectrum-Dialog-buttonGroup, .spectrum-Dialog--fullscreenTakeover .spectrum-Dialog-buttonGroup
	grid-area: buttonGroup
	align-self: start

global css @media(width <= 700px)
	.spectrum-Dialog .spectrum-Dialog-grid
		grid-template-columns: var(--mod-dialog-confirm-padding-grid, var(--spectrum-dialog-confirm-padding-grid)) auto 1fr auto minmax(0, auto) var(--mod-dialog-confirm-padding-grid, var(--spectrum-dialog-confirm-padding-grid))
		grid-template-areas: "hero hero hero hero hero hero" ". . . . . ." ". heading heading heading heading ." ". header header header header ." ". divider divider divider divider ." ". content content content content ." ". footer footer buttonGroup buttonGroup ." ". . . . . ."
	.spectrum-Dialog .spectrum-Dialog-grid, .spectrum-Dialog.spectrum-Dialog--dismissable .spectrum-Dialog-grid
		grid-template-rows: auto var(--mod-dialog-confirm-padding-grid, var(--spectrum-dialog-confirm-padding-grid)) auto auto auto 1fr auto var(--mod-dialog-confirm-padding-grid, var(--spectrum-dialog-confirm-padding-grid))
	.spectrum-Dialog.spectrum-Dialog--dismissable .spectrum-Dialog-grid
		grid-template-columns: var(--mod-dialog-confirm-padding-grid, var(--spectrum-dialog-confirm-padding-grid)) auto 1fr auto minmax(0, auto) minmax(0, var(--mod-dialog-confirm-close-button-size, var(--spectrum-dialog-confirm-close-button-size))) var(--mod-dialog-confirm-padding-grid, var(--spectrum-dialog-confirm-padding-grid))
		grid-template-areas: "hero hero hero hero hero hero hero" ". . . . . closeButton closeButton" ". heading heading heading heading closeButton closeButton" ". header header header header header ." ". divider divider divider divider divider ." ". content content content content content ." ". footer footer buttonGroup buttonGroup buttonGroup ." ". . . . . . ."
	.spectrum-Dialog .spectrum-Dialog-header
		justify-content: flex-start
	.spectrum-Dialog--fullscreen.spectrum-Dialog .spectrum-Dialog-grid, .spectrum-Dialog--fullscreenTakeover.spectrum-Dialog .spectrum-Dialog-grid
		display: grid
		grid-template-columns: var(--mod-dialog-confirm-padding-grid, var(--spectrum-dialog-confirm-padding-grid)) 1fr var(--mod-dialog-confirm-padding-grid, var(--spectrum-dialog-confirm-padding-grid))
		grid-template-rows: var(--mod-dialog-confirm-padding-grid, var(--spectrum-dialog-confirm-padding-grid)) auto auto auto 1fr auto var(--mod-dialog-confirm-padding-grid, var(--spectrum-dialog-confirm-padding-grid))
		grid-template-areas: ". . ." ". heading ." ". header ." ". divider ." ". content ." ". buttonGroup ." ". . ."
	.spectrum-Dialog--fullscreen .spectrum-Dialog-buttonGroup, .spectrum-Dialog--fullscreenTakeover .spectrum-Dialog-buttonGroup
		padding-block-start: var(--mod-dialog-confirm-buttongroup-padding-top, var(--spectrum-dialog-confirm-buttongroup-padding-top))
	.spectrum-Dialog--fullscreen .spectrum-Dialog-heading, .spectrum-Dialog--fullscreenTakeover .spectrum-Dialog-heading
		font-size: var(--mod-dialog-confirm-title-text-size, var(--spectrum-dialog-confirm-title-text-size))

global css @media(forced-colors: active)
	.spectrum-Dialog
		border: solid

#
# Everything the Dialog adds to Spectrum. Spectrum's own rules are above.

# The tag holds the dialog element, which lives in the top layer rather than in the flow, so
# the tag itself takes up no room on the page.
global css .spectrum-Dialog-host
	display: contents

# Spectrum's dialog package draws the grid inside the panel and nothing of the panel itself:
# the background, the corners and the shadow live in its Modal package, which a native
# `<dialog>` makes unnecessary — except for those three declarations. They are here rather
# than a package away.
global css .spectrum-Dialog-panel
	background: var(--mod-dialog-background-color, var(--spectrum-background-layer-2-color))
	border-radius: var(--mod-dialog-corner-radius, var(--spectrum-corner-radius-large-default))
	box-shadow: 0 var(--spectrum-drop-shadow-y) var(--spectrum-drop-shadow-blur) var(--spectrum-drop-shadow-color)
	color: var(--spectrum-neutral-content-color-default)
	overflow: hidden

# A dialog filling the window has nothing to sit on, so it drops the corners and the shadow.
global css .spectrum-Dialog-element--takeover .spectrum-Dialog-panel
	border-radius: 0
	box-shadow: none

# The dialog element itself: the browser draws it with a border, a background and a width of
# its own, all of which Spectrum's box inside it already has. What is left to say is where it
# sits and what is behind it.
#
# It keeps inside the window, with a margin all round, as Spectrum's Modal does: a dialog taller
# than the window stops at its edge and its content scrolls (the panel's `max-block-size:
# inherit` takes the limit from here, and the content row is the one that gives). A dialog
# wider than a phone narrows to fit. A takeover fills the window instead (below).
global css .spectrum-Dialog-element
	padding: 0
	border: 0
	background: none
	max-inline-size: calc(100vw - 2 * var(--spectrum-spacing-200))
	max-block-size: calc(100vh - 2 * var(--spectrum-spacing-400))
	max-block-size: calc(100dvh - 2 * var(--spectrum-spacing-400))
	overflow: visible
	color: inherit

# The content is the part that gives: it scrolls down rather than growing the dialog past the
# window, and something wide inside it (a long unbroken line, a steplist) can't push the
# dialog wider than its panel either.
global css .spectrum-Dialog-element .spectrum-Dialog-content
	min-block-size: 0
	min-inline-size: 0

# The dimmed page behind a modal dialog, which only a real dialog element is given.
global css .spectrum-Dialog-element@backdrop
	background: var(--mod-dialog-backdrop-color, rgb(0 0 0 / 40%))

# A takeover fills the window to the edges; everything else is a box in the middle of it.
global css .spectrum-Dialog-element--takeover
	inline-size: 100%
	block-size: 100%
	max-inline-size: 100%
	max-block-size: 100%
	margin: 0

# The cross goes in the grid area Spectrum keeps for it. It is a CloseButton rather than the
# bare button Spectrum expects to find there, so the area is named on the tag instead.
global css .spectrum-Dialog-host .spectrum-Dialog-closeButton
	grid-area: closeButton
	justify-self: end
	align-self: start

# ==== Local styles of the Dialog tag (kept by `bun run styles`) ====
#
# Everything the Dialog adds to Spectrum. Spectrum's own rules are above.
#
# **A dismissable dialog keeps its buttons.** Spectrum hides the button group of a dialog with
# the close button, as if the × were the only way out. A dialog that asks for something (a new
# password, a name) wants both: the × for "never mind", and its Cancel / Save. So the group
# shows whenever the page puts buttons in `slot='buttons'` (the tag marks the panel
# `isn-Dialog--withButtons`; Imba's CSS has no `:has`), and stays hidden when it is empty,
# which keeps a dismissable dialog without buttons exactly as Spectrum draws it. The × stays
# top right and the buttons bottom right, in the grid areas Spectrum already has for them.
global css .spectrum-Dialog.spectrum-Dialog--dismissable.isn-Dialog--withButtons .spectrum-Dialog-grid .spectrum-Dialog-buttonGroup
	display: flex

# With buttons there, the footer goes back to its own area beside them instead of the full row.
global css .spectrum-Dialog.spectrum-Dialog--dismissable.isn-Dialog--withButtons .spectrum-Dialog-grid .spectrum-Dialog-footer
	grid-area: footer

# ==== Mod hooks read by this file (generated by `bun run styles`) ====
#
# Spectrum's --mod-* custom properties are override hooks: nothing declares them, so every
# read here falls through to the --spectrum-* token behind it until an app — or the docs Mods
# panel, which sets them on the wrapper — gives one a value on the element or an ancestor.
# Declaring them here with a value of their own would shadow those overrides, so this is a
# list of what the file reads, not a declaration of it.
#
# Its own:
#   --mod-dialog-backdrop-color
#   --mod-dialog-background-color
#   --mod-dialog-confirm-border-radius
#   --mod-dialog-confirm-buttongroup-padding-top
#   --mod-dialog-confirm-close-button-padding
#   --mod-dialog-confirm-close-button-size
#   --mod-dialog-confirm-description-font-weight
#   --mod-dialog-confirm-description-margin
#   --mod-dialog-confirm-description-padding
#   --mod-dialog-confirm-description-text-color
#   --mod-dialog-confirm-description-text-line-height
#   --mod-dialog-confirm-description-text-size
#   --mod-dialog-confirm-divider-block-spacing-end
#   --mod-dialog-confirm-divider-block-spacing-start
#   --mod-dialog-confirm-divider-height
#   --mod-dialog-confirm-footer-padding-top
#   --mod-dialog-confirm-gap-size
#   --mod-dialog-confirm-hero-height
#   --mod-dialog-confirm-large-width
#   --mod-dialog-confirm-medium-width
#   --mod-dialog-confirm-padding-grid
#   --mod-dialog-confirm-small-width
#   --mod-dialog-confirm-title-text-color
#   --mod-dialog-confirm-title-text-line-height
#   --mod-dialog-confirm-title-text-size
#   --mod-dialog-corner-radius
#   --mod-dialog-fullscreen-header-text-size
#   --mod-dialog-heading-font-weight
#   --mod-dialog-min-inline-size
#   --mod-dialog-width
