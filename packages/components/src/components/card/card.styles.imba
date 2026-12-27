# Spectrum card
#
# Every rule this component is drawn with. It started as @spectrum-css/card, converted to
# Imba css by tools/spectrum-to-imba.ts, and is now the component's own: the package is no
# longer read and `bun run styles` no longer rewrites this file. Edit it here.
#
# Copyright Adobe. Licensed under the Apache License, Version 2.0
# <http://www.apache.org/licenses/LICENSE-2.0>. Distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND.

# ---- @spectrum-css/card/dist/index.css

global css .spectrum-Card
	--spectrum-card-border-color: var(--spectrum-gray-100)
	--spectrum-card-border-color-hover: var(--spectrum-gray-200)
	--spectrum-card-divider-color: var(--spectrum-gray-200)
	--spectrum-card-preview-background-color: var(--spectrum-gray-100)
	--spectrum-card-preview-background-color-hover: var(--spectrum-gray-200)
	--spectrum-card-background-color: var(--mod-card-background-color, var(--spectrum-background-layer-2-color))
	--spectrum-card-body-spacing: var(--mod-card-body-spacing, var(--spectrum-spacing-400))
	--spectrum-card-body-padding-block-start: var(--mod-card-body-padding-block-start, var(--spectrum-spacing-300))
	--spectrum-card-title-padding-right: var(--mod-card-title-padding-right, var(--spectrum-spacing-400))
	--spectrum-card-content-margin-top: var(--mod-card-content-margin-top, var(--spectrum-spacing-100))
	--spectrum-card-content-margin-bottom: var(--mod-card-content-margin-bottom, var(--spectrum-spacing-300))
	--spectrum-card-footer-padding-top: var(--mod-card-footer-padding-block-start, var(--spectrum-spacing-100))
	--spectrum-card-subtitle-padding-right: var(--mod-card-subtitle-padding-right, var(--spectrum-spacing-100))
	--spectrum-card-border-width: var(--mod-card-border-width, var(--spectrum-border-width-100))
	--spectrum-card-corner-radius: var(--mod-card-corner-radius, var(--spectrum-corner-radius-100))
	--spectrum-card-title-font-family: var(--mod-card-title-font-family, var(--spectrum-sans-font-family-stack))
	--spectrum-card-title-font-size: var(--mod-card-title-font-size, var(--spectrum-heading-size-xxs))
	--spectrum-card-title-font-weight: var(--mod-card-title-font-weight, var(--spectrum-heading-sans-serif-font-weight))
	--spectrum-card-title-font-style: var(--mod-card-title-font-style, var(--spectrum-heading-sans-serif-font-style))
	--spectrum-card-title-line-height: var(--mod-card-title-line-height, var(--spectrum-heading-line-height))
	--spectrum-card-title-font-color: var(--mod-card-title-font-color, var(--spectrum-heading-color))
	--spectrum-card-body-font-family: var(--mod-card-body-font-family, var(--spectrum-sans-font-family-stack))
	--spectrum-card-body-font-size: var(--mod-card-body-font-size, var(--spectrum-body-size-s))
	--spectrum-card-body-font-weight: var(--mod-card-body-font-weight, var(--spectrum-body-sans-serif-font-weight))
	--spectrum-card-body-font-style: var(--mod-card-body-font-style, var(--spectrum-body-sans-serif-font-style))
	--spectrum-card-body-line-height: var(--mod-card-body-line-height, var(--spectrum-body-line-height))
	--spectrum-card-body-font-color: var(--mod-card-body-font-color, var(--spectrum-body-color))
	--spectrum-card-actions-spacing: var(--mod-card-actions-spacing, var(--spectrum-spacing-300))
	--spectrum-card-actions-size: var(--mod-card-actions-size, var(--spectrum-card-selection-background-size))
	--spectrum-card-actions-border-radius: var(--mod-card-actions-border-radius, var(--spectrum-corner-radius-100))
	--spectrum-card-actions-background-color-rgb: var(--mod-card-actions-background-color-rgb, var(--spectrum-gray-100-rgb))
	--spectrum-card-actions-background-color-opacity: var(--mod-card-actions-background-color-opacity, var(--spectrum-card-selection-background-color-opacity))
	--spectrum-card-actions-drop-shadow-color: var(--mod-card-actions-drop-shadow-color, var(--spectrum-drop-shadow-color))
	--spectrum-card-actions-drop-shadow-x: var(--mod-card-actions-drop-shadow-x, var(--spectrum-drop-shadow-x))
	--spectrum-card-actions-drop-shadow-y: var(--mod-card-actions-drop-shadow-y, var(--spectrum-drop-shadow-y))
	--spectrum-card-actions-drop-shadow-blur: var(--mod-card-actions-drop-shadow-blur, var(--spectrum-drop-shadow-blur))
	--spectrum-card-focus-indicator-color: var(--mod-card-focus-indicator-color, var(--spectrum-focus-indicator-color))
	--spectrum-card-focus-indicator-width: var(--mod-card-focus-indicator-width, var(--spectrum-focus-indicator-thickness))
	--spectrum-card-selected-background-opacity: var(--mod-card-selected-background-opacity, 0.1)
	--spectrum-card-preview-border-width-selected: var(--mod-card-preview-border-width-selected, var(--spectrum-border-width-100))
	--spectrum-card-horizontal-body-padding: var(--mod-card-horizontal-body-padding, var(--spectrum-spacing-300))
	--spectrum-card-horizontal-preview-padding: var(--mod-card-horizontal-preview-padding, var(--spectrum-spacing-200))

global css .spectrum-Card.spectrum-Card--quiet
	--mod-card-minimum-width: var(--mod-card-minimum-width-quiet)
	--mod-card-content-margin-top: var(--mod-card-content-margin-top-quiet, var(--spectrum-spacing-100))

global css .spectrum-Card.spectrum-Card--gallery
	--spectrum-card-content-margin-top: var(--spectrum-spacing-100)

global css .spectrum-Card.is-drop-target, .spectrum-Card.is-selected
	--spectrum-card-border-color: var(--mod-card-border-color-selected, var(--spectrum-blue-700))

global css .spectrum-Card
	position: relative
	display: inline-flex
	flex-direction: column
	box-sizing: border-box
	-webkit-text-decoration: none
	text-decoration: none
	min-inline-size: var(--mod-card-minimum-width, var(--spectrum-card-minimum-width))
	border: var(--spectrum-card-border-width) solid rgb(0 0 0 / 0%)
	border-radius: var(--spectrum-card-corner-radius)
	border-color: var(--mod-card-border-color, var(--spectrum-card-border-color))
	background-color: var(--spectrum-card-background-color)

global css .spectrum-Card@after, .spectrum-Card@before
	content: ""
	block-size: 100%
	inline-size: 100%
	position: absolute
	inset-inline-start: 0
	inset-block-start: 0

global css .spectrum-Card@after
	inset-inline-end: 0
	border: 0 solid rgb(0 0 0 / 0%)
	border-radius: var(--spectrum-card-corner-radius)
	margin-block-start: calc(var(--spectrum-card-focus-indicator-width) * -1)
	margin-inline-start: calc(var(--spectrum-card-focus-indicator-width) * -1)

global css .spectrum-Card@focus-visible
	outline: none

global css .spectrum-Card@focus-visible@after
	border-width: var(--spectrum-card-focus-indicator-width)
	border-color: var(--spectrum-card-focus-indicator-color)

global css .spectrum-Card@focus-visible .spectrum-Card-coverPhoto, .spectrum-Card@focus-visible .spectrum-Card-preview
	border-start-start-radius: calc(var(--spectrum-card-corner-radius) - var(--spectrum-card-focus-indicator-width))
	border-start-end-radius: calc(var(--spectrum-card-corner-radius) - var(--spectrum-card-focus-indicator-width))

global css .spectrum-Card.is-selected@before
	background-color: rgb(var(--mod-card-selected-background-color-rgb, var(--spectrum-card-selected-background-color-rgb)), var(--spectrum-card-selected-background-opacity))

global css .spectrum-Card.is-drop-target
	--mod-card-background-color: var(--spectrum-background-base-color)
	box-shadow: 0 0 0 1px var(--spectrum-card-border-color)

global css .spectrum-Card.is-focused .spectrum-Card-actions, .spectrum-Card.is-focused .spectrum-Card-quickActions, .spectrum-Card.is-selected .spectrum-Card-actions, .spectrum-Card.is-selected .spectrum-Card-quickActions, .spectrum-Card@focus .spectrum-Card-actions, .spectrum-Card@focus .spectrum-Card-quickActions
	visibility: visible
	opacity: 1
	pointer-events: all

global css .spectrum-Card-quickActions
	position: absolute
	visibility: hidden
	box-shadow: var(--spectrum-card-actions-drop-shadow-x) var(--spectrum-card-actions-drop-shadow-y) var(--spectrum-card-actions-drop-shadow-blur) var(--spectrum-card-actions-drop-shadow-color)
	inline-size: var(--spectrum-card-actions-size)
	block-size: var(--spectrum-card-actions-size)
	border-radius: var(--spectrum-card-actions-border-radius)
	background-color: rgb(var(--spectrum-card-actions-background-color-rgb), var(--spectrum-card-actions-background-color-opacity))
	inset-inline-start: calc(var(--spectrum-card-actions-spacing) - var(--spectrum-card-border-width))
	inset-block-start: calc(var(--spectrum-card-actions-spacing) - var(--spectrum-card-border-width))
	pointer-events: auto
	display: inline-flex
	align-items: center
	justify-content: center
	box-sizing: border-box
	transition-property: transform, opacity, visibility
	transition-duration: var(--mod-overlay-animation-duration, var(--spectrum-animation-duration-100, 0.13s)), var(--mod-overlay-animation-duration, var(--spectrum-animation-duration-100, 0.13s)), 0s
	transition-timing-function: ease-in-out, ease-in-out, linear
	transition-delay: 0s, 0s, var(--mod-overlay-animation-duration, var(--spectrum-animation-duration-100, 0.13s))

global css .spectrum-Card-actions
	inset-block-start: var(--spectrum-card-actions-spacing)
	inset-inline-end: var(--spectrum-card-actions-spacing)

global css .spectrum-Card-coverPhoto
	position: relative
	block-size: var(--mod-card-preview-minimum-height, var(--spectrum-card-preview-minimum-height))
	box-sizing: border-box
	overflow: hidden
	display: flex
	align-items: center
	justify-content: center
	border-start-start-radius: calc(var(--spectrum-card-corner-radius) - var(--spectrum-card-border-width))
	border-start-end-radius: calc(var(--spectrum-card-corner-radius) - var(--spectrum-card-border-width))
	border-end-end-radius: 0
	border-end-start-radius: 0
	background-size: cover
	background-position: 50%
	background-color: var(--mod-card-preview-background-color, var(--spectrum-card-preview-background-color))
	border-block-end-color: var(--mod-card-border-color, var(--spectrum-card-border-color))

global css .spectrum-Card .spectrum-Divider
	margin: 0

global css .spectrum-Card-content
	display: flex
	align-items: center
	margin-block-start: var(--spectrum-card-content-margin-top)

global css .spectrum-Card-body
	padding-block-start: var(--spectrum-card-body-padding-block-start)
	padding-inline-end: var(--mod-card-body-padding-inline-end, calc(var(--spectrum-card-body-spacing) - var(--spectrum-card-border-width)))
	padding-inline-start: var(--mod-card-body-padding-inline-start, calc(var(--spectrum-card-body-spacing) - var(--spectrum-card-border-width)))
	padding-block-end: var(--mod-card-body-padding-block-end, calc(var(--spectrum-card-body-spacing) - var(--spectrum-card-border-width)))

global css .spectrum-Card-preview
	overflow: hidden
	border-start-start-radius: var(--spectrum-card-corner-radius)
	border-start-end-radius: var(--spectrum-card-corner-radius)
	border-end-end-radius: 0
	border-end-start-radius: 0
	display: flex
	align-items: center
	color: var(--spectrum-card-body-font-color)

global css .spectrum-Card-title
	padding-inline-end: var(--spectrum-card-title-padding-right)
	font-family: var(--spectrum-card-title-font-family)
	font-size: var(--spectrum-card-title-font-size)
	font-weight: var(--spectrum-card-title-font-weight)
	font-style: var(--spectrum-card-title-font-style)
	line-height: var(--spectrum-card-title-line-height)
	color: var(--spectrum-card-title-font-color)

global css .spectrum-Card-subtitle
	padding-inline-end: var(--spectrum-card-subtitle-padding-right)
	color: var(--spectrum-card-title-font-color)
	text-transform: none

global css .spectrum-Card-subtitle + .spectrum-Card-description@before
	content: "•"
	padding-inline-end: var(--spectrum-card-subtitle-padding-right)

global css .spectrum-Card-description
	font-family: var(--spectrum-card-body-font-family)
	font-size: var(--spectrum-card-body-font-size)
	font-weight: var(--spectrum-card-body-font-weight)
	font-style: var(--spectrum-card-body-font-style)

global css .spectrum-Card-description, .spectrum-Card-footer
	line-height: var(--spectrum-card-body-line-height)
	color: var(--spectrum-card-body-font-color)

global css .spectrum-Card-footer
	margin-block-start: var(--mod-card-footer-margin-block-start, calc((var(--spectrum-card-body-spacing) - var(--spectrum-card-content-margin-bottom)) * -1))
	margin-inline-start: var(--mod-card-footer-margin-inline-start, var(--spectrum-card-body-spacing))
	margin-inline-end: var(--mod-card-footer-margin-inline-end, var(--spectrum-card-body-spacing))
	padding-block-end: var(--mod-card-footer-padding-block-end, calc(var(--spectrum-card-body-spacing) - var(--spectrum-card-border-width)))
	padding-block-start: var(--spectrum-card-footer-padding-top)
	border-block-start: var(--spectrum-card-border-width) solid var(--mod-card-divider-color, var(--spectrum-card-divider-color))

global css .spectrum-Card-header
	display: flex
	align-items: center
	justify-content: space-between

global css .spectrum-Card-actionButton
	z-index: 1

global css .spectrum-Card--quiet .spectrum-Card-preview
	border: var(--spectrum-card-focus-indicator-width) solid rgb(0 0 0 / 0%)

global css .spectrum-Card--quiet.is-focused@after, .spectrum-Card--quiet@focus@after
	border-width: 0

global css .spectrum-Card--quiet.is-focused .spectrum-Card-preview@after, .spectrum-Card--quiet@focus .spectrum-Card-preview@after
	border-color: var(--spectrum-card-focus-indicator-color)

global css .spectrum-Card--quiet.is-selected .spectrum-Card-preview
	border: var(--spectrum-card-preview-border-width-selected) solid
	border-color: var(--spectrum-card-border-color)

global css .spectrum-Card--gallery, .spectrum-Card--quiet
	--mod-card-border-color-hover: rgb(0 0 0 / 0%)
	border-width: 0
	border-radius: 0
	overflow: visible
	border-color: rgb(0 0 0 / 0%)
	background-color: initial
	block-size: 100%

global css .spectrum-Card--gallery@before, .spectrum-Card--quiet@before
	display: none

global css .spectrum-Card--gallery .spectrum-Card-preview, .spectrum-Card--quiet .spectrum-Card-preview
	border-radius: var(--spectrum-card-corner-radius)
	background-color: var(--mod-card-preview-background-color, var(--mod-card-background-color, var(--spectrum-card-preview-background-color)))
	min-block-size: var(--mod-card-preview-minimum-height, var(--spectrum-card-preview-minimum-height))
	inline-size: 100%
	flex: 1
	margin: 0 auto
	box-sizing: border-box
	position: relative
	transition-property: background-color
	transition-duration: var(--mod-card-animation-duration, var(--mod-animation-duration-100, var(--spectrum-animation-duration-100)))
	transition-timing-function: ease
	transition-delay: 0s
	overflow: visible

global css .spectrum-Card--gallery .spectrum-Card-preview@before, .spectrum-Card--quiet .spectrum-Card-preview@before
	content: ""
	block-size: 100%
	inline-size: 100%
	position: absolute
	inset-inline-start: 0
	inset-block-start: 0

global css .spectrum-Card--gallery .spectrum-Card-preview@after, .spectrum-Card--quiet .spectrum-Card-preview@after
	content: ""
	block-size: 100%
	inline-size: 100%
	position: absolute
	inset-inline-start: 0
	inset-inline-end: 0
	inset-block-start: 0
	border: 0 solid rgb(0 0 0 / 0%)
	border-radius: calc(var(--spectrum-card-corner-radius) + var(--spectrum-card-focus-indicator-width))
	margin-block-start: calc(var(--spectrum-card-focus-indicator-width) * -1)
	margin-inline-start: calc(var(--spectrum-card-focus-indicator-width) * -1)

global css .spectrum-Card--gallery.is-drop-target, .spectrum-Card--quiet.is-drop-target
	border-color: rgb(0 0 0 / 0%)
	background-color: initial
	box-shadow: none

global css .spectrum-Card--gallery.is-drop-target .spectrum-Card-preview, .spectrum-Card--quiet.is-drop-target .spectrum-Card-preview
	transition-property: none
	transition-duration: 0s
	transition-timing-function: ease
	transition-delay: 0s
	background-color: var(--mod-card-preview-background-color, var(--mod-card-background-color, var(--spectrum-card-preview-background-color)))

global css .spectrum-Card--gallery.is-drop-target .spectrum-Card-preview@before, .spectrum-Card--quiet.is-drop-target .spectrum-Card-preview@before
	border-color: var(--spectrum-card-focus-indicator-color)
	box-shadow: 0 0 0 1px var(--spectrum-card-focus-indicator-color)

global css .spectrum-Card--gallery.is-selected .spectrum-Card-preview@before, .spectrum-Card--quiet.is-selected .spectrum-Card-preview@before
	background-color: rgb(var(--mod-card-selected-background-color-rgb, var(--spectrum-card-selected-background-color-rgb)), var(--mod-card-selected-background-opacity, var(--spectrum-card-selected-background-opacity)))

global css .spectrum-Card--gallery .spectrum-Card-body, .spectrum-Card--quiet .spectrum-Card-body
	margin-block-start: var(--spectrum-card-content-margin-top)
	padding: 0

global css .spectrum-Card--gallery .spectrum-Card-footer, .spectrum-Card--quiet .spectrum-Card-footer
	margin-inline-end: 0
	margin-inline-start: 0

global css .spectrum-Card--horizontal
	flex-direction: row

global css @media(hover: hover)
	.spectrum-Card@hover
		--mod-card-border-color: var(--mod-card-border-color-hover, var(--spectrum-card-border-color-hover))
	.spectrum-Card@hover .spectrum-Card-actions, .spectrum-Card@hover .spectrum-Card-quickActions
		visibility: visible
		opacity: 1
		pointer-events: all
	.spectrum-Card--gallery@hover .spectrum-Card-preview, .spectrum-Card--quiet@hover .spectrum-Card-preview
		background-color: var(--mod-card-preview-background-color-hover, var(--mod-card-background-color-hover, var(--spectrum-card-preview-background-color-hover)))
	.spectrum-Card--horizontal@hover .spectrum-Card-preview
		border-color: var(--mod-card-border-color-hover, var(--spectrum-card-border-color-hover))

global css .spectrum-Card--horizontal .spectrum-Card-preview
	flex-shrink: 0
	min-block-size: 0
	display: flex
	align-items: center
	justify-content: center
	border-start-start-radius: calc(var(--spectrum-card-corner-radius) - var(--spectrum-card-border-width))
	border-start-end-radius: 0
	border-end-start-radius: calc(var(--spectrum-card-corner-radius) - var(--spectrum-card-border-width))
	border-end-end-radius: 0
	padding: var(--spectrum-card-horizontal-preview-padding)
	background-color: var(--mod-card-preview-background-color, var(--spectrum-card-preview-background-color))
	border-color: var(--mod-card-border-color, var(--spectrum-card-border-color))

global css .spectrum-Card--horizontal .spectrum-Card-content, .spectrum-Card--horizontal .spectrum-Card-header
	margin-block-start: 0
	block-size: auto

global css .spectrum-Card--horizontal .spectrum-Card-content
	margin-block-end: 0

global css .spectrum-Card--horizontal .spectrum-Card-title
	padding-inline-end: 0

global css .spectrum-Card--horizontal .spectrum-Card-body
	flex-shrink: 0
	display: flex
	justify-content: center
	flex-direction: column
	padding-block: 0
	padding-inline: var(--spectrum-card-horizontal-body-padding)

global css .spectrum-Card--gallery
	min-inline-size: 0

global css .spectrum-Card--gallery .spectrum-Card-preview
	padding: 0
	border-radius: 0

# ---- @spectrum-css/card/dist/themes/express.css

global css .spectrum.spectrum--express
	--system-card-border-color: var(--spectrum-gray-200)
	--system-card-border-color-hover: var(--spectrum-gray-300)
	--system-card-divider-color: var(--spectrum-gray-300)
	--system-card-preview-background-color: var(--spectrum-background-base-color)
	--system-card-preview-background-color-hover: var(--spectrum-gray-300)

# ---- What the Card tag adds to the rules above ----
#
# Everything the Card adds to Spectrum. Spectrum's own rules are above.

global css .spectrum-Card-host
	display: block

# Spectrum draws the card as an `inline-flex` that shrinks to fit its words, which leaves a
# card adrift in whatever box it was given — a grid cell, a column. A card fills its box here,
# and the box is what decides how wide a card is.
global css .spectrum-Card-host .spectrum-Card
	display: flex
	inline-size: 100%
	block-size: 100%

# The picture is empty until a cover photo or a preview child fills it, and an empty box would
# leave a grey band above the words.
global css .spectrum-Card-host .spectrum-Card-preview@empty
	display: none

global css .spectrum-Card-host .spectrum-Card-coverPhoto
	background-position: center
	background-size: cover
	background-repeat: no-repeat
	block-size: 100%
	inline-size: 100%

# Spectrum sizes the cover photo from the card's own ratio; vertically it is a band across the
# top, horizontally a column down the side.
global css .spectrum-Card-host .spectrum-Card-preview
	aspect-ratio: 3 / 2
	overflow: hidden

global css .spectrum-Card-host .spectrum-Card--horizontal .spectrum-Card-preview
	aspect-ratio: 1
	flex: 0 0 5rem
	align-self: start

# A flex item will not shrink below the width of its own content unless it is told it may, so
# a long title pushed the body out past the card's own edge instead of wrapping. With this the
# words wrap and the card grows downwards, which is what a card with a lot to say should do.
global css .spectrum-Card-host .spectrum-Card-body
	flex: 1 1 auto
	min-inline-size: 0

global css .spectrum-Card-host .spectrum-Card-title
	overflow-wrap: anywhere

# The title line holds the words and whatever buttons the page put beside them.
global css .spectrum-Card-host .spectrum-Card-header
	display: flex
	align-items: start
	gap: var(--spectrum-spacing-100)

global css .spectrum-Card-actionButton
	margin-inline-start: auto

global css .spectrum-Card-actionButton@empty
	display: none

# A card that can be picked behaves like a control, so it says so with the pointer and takes a
# focus ring of its own — Spectrum styles the card's selection but not its focus.
global css .spectrum-Card-pickable
	cursor: pointer

global css .spectrum-Card-pickable@focus-visible
	outline: var(--spectrum-focus-indicator-thickness) solid var(--spectrum-focus-indicator-color)
	outline-offset: var(--spectrum-focus-indicator-gap)

# A card with an href: the title's link is stretched over the whole card (its ::before covers
# the card, which is the positioned box), so the card is one target. The title keeps Spectrum's
# look rather than a link's; the actions sit above the stretched box to keep their clicks.
global css .spectrum-Card--link
	cursor: pointer

global css .spectrum-Card-title
	margin: 0

global css .spectrum-Card-link
	color: inherit
	font: inherit
	text-decoration: none
	outline: none

global css .spectrum-Card-link@before
	content: ''
	position: absolute
	inset: 0
	z-index: 1

global css .spectrum-Card--link .spectrum-Card-actionButton
	position: relative
	z-index: 2

global css .spectrum-Card.is-linkFocused@after
	border-width: var(--spectrum-card-focus-indicator-width)
	border-color: var(--spectrum-card-focus-indicator-color)

# ==== Mod hooks read by this file (generated by `bun run styles`) ====
#
# Spectrum's --mod-* custom properties are override hooks: nothing declares them, so every
# read here falls through to the --spectrum-* token behind it until an app — or the docs Mods
# panel, which sets them on the wrapper — gives one a value on the element or an ancestor.
# Declaring them here with a value of their own would shadow those overrides, so this is a
# list of what the file reads, not a declaration of it.
#
# Its own:
#   --mod-card-actions-background-color-opacity
#   --mod-card-actions-background-color-rgb
#   --mod-card-actions-border-radius
#   --mod-card-actions-drop-shadow-blur
#   --mod-card-actions-drop-shadow-color
#   --mod-card-actions-drop-shadow-x
#   --mod-card-actions-drop-shadow-y
#   --mod-card-actions-size
#   --mod-card-actions-spacing
#   --mod-card-animation-duration
#   --mod-card-background-color
#   --mod-card-background-color-hover
#   --mod-card-body-font-color
#   --mod-card-body-font-family
#   --mod-card-body-font-size
#   --mod-card-body-font-style
#   --mod-card-body-font-weight
#   --mod-card-body-line-height
#   --mod-card-body-padding-block-end
#   --mod-card-body-padding-block-start
#   --mod-card-body-padding-inline-end
#   --mod-card-body-padding-inline-start
#   --mod-card-body-spacing
#   --mod-card-border-color
#   --mod-card-border-color-hover
#   --mod-card-border-color-selected
#   --mod-card-border-width
#   --mod-card-content-margin-bottom
#   --mod-card-content-margin-top
#   --mod-card-content-margin-top-quiet
#   --mod-card-corner-radius
#   --mod-card-divider-color
#   --mod-card-focus-indicator-color
#   --mod-card-focus-indicator-width
#   --mod-card-footer-margin-block-start
#   --mod-card-footer-margin-inline-end
#   --mod-card-footer-margin-inline-start
#   --mod-card-footer-padding-block-end
#   --mod-card-footer-padding-block-start
#   --mod-card-horizontal-body-padding
#   --mod-card-horizontal-preview-padding
#   --mod-card-minimum-width
#   --mod-card-minimum-width-quiet
#   --mod-card-preview-background-color
#   --mod-card-preview-background-color-hover
#   --mod-card-preview-border-width-selected
#   --mod-card-preview-minimum-height
#   --mod-card-selected-background-color-rgb
#   --mod-card-selected-background-opacity
#   --mod-card-subtitle-padding-right
#   --mod-card-title-font-color
#   --mod-card-title-font-family
#   --mod-card-title-font-size
#   --mod-card-title-font-style
#   --mod-card-title-font-weight
#   --mod-card-title-line-height
#   --mod-card-title-padding-right
#
# Global, for a token of the same name (see theme/tokens.styles.imba):
#   --mod-animation-duration-100
#   --mod-overlay-animation-duration
