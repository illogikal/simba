# Spectrum dial
#
# Every rule this component is drawn with. It started as @spectrum-css/dial, converted to
# Imba css by tools/spectrum-to-imba.ts, and is now the component's own: the package is no
# longer read and `bun run styles` no longer rewrites this file. Edit it here.
#
# Copyright Adobe. Licensed under the Apache License, Version 2.0
# <http://www.apache.org/licenses/LICENSE-2.0>. Distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND.

# ---- @spectrum-css/dial/dist/index.css

global css .spectrum-Dial
	--spectrum-dial-background-color-default: var(--spectrum-gray-75)
	--spectrum-dial-handle-marker-color-key-focus: var(--spectrum-gray-25)
	--spectrum-dial-handle-marker-color: var(--spectrum-gray-700)
	--spectrum-dial-border-color: var(--spectrum-gray-700)
	--spectrum-dial-handle-marker-color-hover: var(--spectrum-gray-800)
	--spectrum-dial-border-color-hover: var(--spectrum-gray-800)
	--spectrum-dial-handle-marker-color-mouse-focus: var(--spectrum-gray-700)
	--spectrum-dial-min-max-tick-color: var(--spectrum-gray-600)
	--spectrum-dial-label-text-color: var(--spectrum-gray-700)
	--spectrum-dial-label-text-color-disabled: var(--spectrum-gray-700)
	--spectrum-dial-handle-border-color-disabled: var(--spectrum-gray-400)
	--spectrum-dial-container-width: 48px
	--spectrum-dial-handle-marker-width: 12px
	--spectrum-dial-handle-marker-height: 2px
	--spectrum-dial-handle-marker-border-radius: 1px
	--spectrum-dial-handle-size: 100%
	--spectrum-dial-min-height: 0
	--spectrum-dial-controls-min-height: 0
	--spectrum-dial-min-max-tick-angles: 45deg
	--spectrum-dial-width: 32px
	--spectrum-dial-height: 32px
	--spectrum-dial-handle-border-size: var(--spectrum-border-width-200)
	--spectrum-dial-label-text-size: var(--spectrum-font-size-75)
	--spectrum-dial-label-line-height: var(--spectrum-line-height-200)
	position: relative
	z-index: 1
	-webkit-user-select: none
	user-select: none
	display: inline-flex
	flex-direction: column
	block-size: auto
	min-inline-size: var(--mod-dial-min-height, var(--spectrum-dial-min-height))
	min-block-size: var(--mod-dial-min-height, var(--spectrum-dial-min-height))
	inline-size: var(--mod-dial-container-width, var(--spectrum-dial-container-width))

global css .spectrum-Dial.spectrum-Dial--small
	--spectrum-dial-width: 24px
	--spectrum-dial-height: 24px

global css .spectrum-Dial.is-disabled .spectrum-Dial-labelContainer
	color: var(--highcontrast-dial-label-text-color-disabled, var(--mod-dial-label-text-color-disabled, var(--spectrum-dial-label-text-color-disabled)))

global css .spectrum-Dial.is-disabled .spectrum-Dial-controls@after, .spectrum-Dial.is-disabled .spectrum-Dial-controls@before
	background-color: var(--highcontrast-dial-handle-border-color-disabled, var(--mod-dial-handle-border-color-disabled, var(--spectrum-dial-handle-border-color-disabled)))

global css .spectrum-Dial.is-disabled .spectrum-Dial-handle
	cursor: default
	border-color: var(--highcontrast-dial-handle-border-color-disabled, var(--mod-dial-handle-border-color-disabled, var(--spectrum-dial-handle-border-color-disabled)))
	background: var(--mod-dial-background-color-default, var(--spectrum-dial-background-color-default))

global css .spectrum-Dial.is-disabled .spectrum-Dial-handle@after, .spectrum-Dial.is-disabled .spectrum-Dial-handle@before
	background-color: var(--highcontrast-dial-handle-border-color-disabled, var(--mod-dial-handle-border-color-disabled, var(--spectrum-dial-handle-border-color-disabled)))

global css .spectrum-Dial.is-invalid .spectrum-Dial-handle
	border-color: var(--spectrum-negative-border-color-default)
	background: var(--mod-dial-background-color-default, var(--spectrum-dial-background-color-default))

global css .spectrum-Dial.spectrum-Validated.is-valid
	outline: none
	outline-offset:0
	border-radius: unset

global css .spectrum-Dial.spectrum-Validated.is-invalid
	outline: none
	outline-offset:0
	border-radius: unset

global css .spectrum-Dial-label
	padding-inline-start: 0
	flex-grow: 1

global css .spectrum-Dial-label@only-child
	text-align: center

global css .spectrum-Dial-value
	flex-grow: 0
	padding-inline-end: 0
	cursor: default

global css .spectrum-Dial-labelContainer
	color: var(--mod-dial-label-text-color, var(--spectrum-dial-label-text-color))
	display: flex
	position: relative
	inline-size: auto
	padding-block-start: var(--mod-dial-label-container-top-to-text, var(--spectrum-dial-label-container-top-to-text))
	font-size: var(--mod-dial-label-text-size, var(--spectrum-dial-label-text-size))
	line-height: var(--mod-dial-label-line-height, var(--spectrum-dial-label-line-height))
	margin-block-end: var(--mod-dial-label-gap-y, var(--spectrum-dial-label-gap-y))

global css .spectrum-Dial-controls
	display: inline-block
	box-sizing: border-box
	position: relative
	z-index: auto
	vertical-align: top
	inline-size: var(--mod-dial-width, var(--spectrum-dial-width))
	block-size: var(--mod-dial-height, var(--spectrum-dial-height))
	min-block-size: var(--mod-dial-controls-min-height, var(--spectrum-dial-controls-min-height))
	margin-inline-start: var(--mod-dial-controls-margin, var(--spectrum-dial-controls-margin))
	border-radius: var(--mod-dial-border-radius, var(--spectrum-dial-border-radius))
	margin-block: 0
	outline: none

global css .spectrum-Dial-controls@after, .spectrum-Dial-controls@before
	background-color: var(--highcontrast-dial-min-max-tick-color, var(--mod-dial-min-max-tick-color, var(--spectrum-dial-min-max-tick-color)))
	content: ""
	inline-size: calc(var(--mod-dial-handle-marker-height, var(--spectrum-dial-handle-marker-height)) * 2)
	block-size: var(--mod-dial-handle-marker-height, var(--spectrum-dial-handle-marker-height))
	border-radius: var(--mod-dial-handle-marker-border-radius, var(--spectrum-dial-handle-marker-border-radius))
	position: absolute
	inset-block-end: 0

global css .spectrum-Dial-controls@before
	inset-inline-start: auto
	inset-inline-end: calc(var(--mod-dial-handle-marker-height, var(--spectrum-dial-handle-marker-height)) * -1)
	transform: rotate(var(--mod-dial-min-max-tick-angles, var(--spectrum-dial-min-max-tick-angles)))

global css .spectrum-Dial-controls@after
	inset-inline-start: calc(var(--mod-dial-handle-marker-height, var(--spectrum-dial-handle-marker-height)) * -1)

global css .spectrum-Dial-controls@after, .spectrum-Dial-handle
	transform: rotate(calc(var(--mod-dial-min-max-tick-angles, var(--spectrum-dial-min-max-tick-angles)) * -1))

global css .spectrum-Dial-handle
	box-shadow: none
	border-color: var(--highcontrast-dial-border-color, var(--mod-dial-border-color, var(--spectrum-dial-border-color)))
	position: absolute
	z-index: 2
	display: inline-block
	box-sizing: border-box
	margin-block: calc(var(--mod-dial-handle-block-margin, var(--spectrum-dial-handle-block-margin)) / -2) 0
	margin-inline: calc(var(--mod-dial-handle-inline-margin, var(--spectrum-dial-handle-inline-margin)) / -2) 0
	outline: none
	inline-size: var(--mod-dial-handle-size, var(--spectrum-dial-handle-size))
	block-size: var(--mod-dial-handle-size, var(--spectrum-dial-handle-size))
	border-width: var(--mod-dial-handle-border-size, var(--spectrum-dial-handle-border-size))
	border-style: solid
	inset-block-start: var(--mod-dial-handle-position, var(--spectrum-dial-handle-position))
	inset-inline-start: var(--mod-dial-handle-position, var(--spectrum-dial-handle-position))
	inset-inline-end: var(--mod-dial-handle-position, var(--spectrum-dial-handle-position))
	inset-block-end: var(--mod-dial-handle-position, var(--spectrum-dial-handle-position))
	border-radius: var(--mod-dial-border-radius, var(--spectrum-dial-border-radius))
	cursor: grab

global css .spectrum-Dial-handle@before
	display: none

global css .spectrum-Dial-handle@after
	content: ""
	position: absolute
	inset-block-start: 50%
	inset-inline-start: calc(var(--mod-dial-handle-marker-height, var(--spectrum-dial-handle-marker-height)) * -1)
	inline-size: var(--mod-dial-handle-marker-width, var(--spectrum-dial-handle-marker-width))
	block-size: var(--mod-dial-handle-marker-height, var(--spectrum-dial-handle-marker-height))
	border-radius: var(--mod-dial-handle-marker-border-radius, var(--spectrum-dial-handle-marker-border-radius))
	transform: translateY(-50%)
	background-color: var(--highcontrast-dial-handle-marker-color, var(--mod-dial-handle-marker-color, var(--spectrum-dial-handle-marker-color)))

global css .spectrum-Dial-handle.is-dragged, .spectrum-Dial-handle@active, .spectrum-Dial-handle@focus-visible, .spectrum-Dial-handle@focus-within
	border-width: var(--mod-dial-handle-border-size, var(--spectrum-dial-handle-border-size))
	cursor: ns-resize
	cursor: grabbing

global css @media(hover: hover)
	.spectrum-Dial-handle@hover
		border-color: var(--highcontrast-dial-border-color-hover, var(--mod-dial-border-color-hover, var(--spectrum-dial-border-color-hover)))
	.spectrum-Dial-handle@hover@after
		background-color: var(--highcontrast-dial-handle-marker-color-hover, var(--mod-dial-handle-marker-color-hover, var(--spectrum-dial-handle-marker-color-hover)))

global css .spectrum-Dial-handle@focus-visible, .spectrum-Dial-handle@focus-within
	background-color: var(--mod-dial-handle-marker-color-mouse-focus, var(--spectrum-dial-handle-marker-color-mouse-focus))
	border-color: var(--mod-dial-handle-marker-color-mouse-focus, var(--spectrum-dial-handle-marker-color-mouse-focus))

global css .spectrum-Dial-handle@focus-visible@after, .spectrum-Dial-handle@focus-within@after
	background-color: var(--highcontrast-dial-handle-marker-color-key-focus, var(--mod-dial-handle-marker-color-key-focus, var(--spectrum-dial-handle-marker-color-key-focus)))

global css .spectrum-Dial-handle.is-dragged, .spectrum-Dial-handle@active
	background-color: var(--highcontrast-dial-border-color-hover, var(--mod-dial-border-color-hover, var(--spectrum-dial-border-color-hover)))
	border-color: var(--highcontrast-dial-border-color-hover, var(--mod-dial-border-color-hover, var(--spectrum-dial-border-color-hover)))

global css .spectrum-Dial-handle.is-dragged@after, .spectrum-Dial-handle@active@after
	background-color: var(--highcontrast-dial-handle-marker-color-key-focus, var(--mod-dial-handle-marker-color-key-focus, var(--spectrum-dial-handle-marker-color-key-focus)))

global css .spectrum-Dial-input
	margin: 0
	padding: 0
	position: absolute
	overflow: hidden
	opacity: 0
	cursor: default
	appearance: none
	border: 0
	pointer-events: none
	inline-size: var(--spectrum-dial-handle-size)
	block-size: var(--spectrum-dial-handle-size)
	inset-inline-start: 0
	inset-block-start: 0

global css .spectrum-Dial-input@focus
	outline: none

global css .u-isGrabbing
	cursor: ns-resize
	cursor: grabbing
	-webkit-user-select: none
	user-select: none

global css .u-isGrabbing .spectrum-Dial .spectrum-Dial-label, .u-isGrabbing .spectrum-Dial .spectrum-Dial-value
	cursor: inherit

global css @media(forced-colors: active)
	.spectrum-Dial
		--highcontrast-dial-min-max-tick-color: Highlight
		--highcontrast-dial-border-color: Highlight
		--highcontrast-dial-handle-marker-color: Highlight
		--highcontrast-dial-border-color-hover: Highlight
		--highcontrast-dial-handle-marker-color-hover: Highlight
		--highcontrast-dial-handle-marker-color-key-focus: HighlightText
		--highcontrast-dial-label-text-color-disabled: GrayText
		--highcontrast-dial-handle-border-color-disabled: GrayText

# ---- @spectrum-css/dial/dist/themes/express.css

global css .spectrum.spectrum--express
	--system-dial-background-color-default: var(--spectrum-gray-100)
	--system-dial-handle-marker-color-key-focus: var(--spectrum-gray-50)

#
# Everything the Dial adds to Spectrum. Spectrum's own rules are above.

# The knob, then anything underneath it. `inline-block` was enough while there was nothing but
# the dial in here; a HelpText is an inline flex row, so it sat beside the knob instead of below.
global css .spectrum-Dial-host
	display: inline-flex
	flex-direction: column

# The reading under the knob, centred on it.
global css .spectrum-Dial-value
	display: block
	text-align: center
	inline-size: 100%
	margin-block-start: var(--mod-dial-value-spacing, var(--spectrum-spacing-75))

# While it is being turned the knob keeps the grabbing cursor wherever the pointer has got to,
# and nothing on the page is selected by the drag.
global css .spectrum-Dial-host@has(.spectrum-Dial-handle.is-dragged)
	cursor: grabbing
	user-select: none

global css .spectrum-Dial-host .spectrum-Dial-handle.is-dragged
	cursor: grabbing

# ==== Mod hooks read by this file (generated by `bun run styles`) ====
#
# Spectrum's --mod-* custom properties are override hooks: nothing declares them, so every
# read here falls through to the --spectrum-* token behind it until an app — or the docs Mods
# panel, which sets them on the wrapper — gives one a value on the element or an ancestor.
# Declaring them here with a value of their own would shadow those overrides, so this is a
# list of what the file reads, not a declaration of it.
#
# Its own:
#   --mod-dial-background-color-default
#   --mod-dial-border-color
#   --mod-dial-border-color-hover
#   --mod-dial-border-radius
#   --mod-dial-container-width
#   --mod-dial-controls-margin
#   --mod-dial-controls-min-height
#   --mod-dial-handle-block-margin
#   --mod-dial-handle-border-color-disabled
#   --mod-dial-handle-border-size
#   --mod-dial-handle-inline-margin
#   --mod-dial-handle-marker-border-radius
#   --mod-dial-handle-marker-color
#   --mod-dial-handle-marker-color-hover
#   --mod-dial-handle-marker-color-key-focus
#   --mod-dial-handle-marker-color-mouse-focus
#   --mod-dial-handle-marker-height
#   --mod-dial-handle-marker-width
#   --mod-dial-handle-position
#   --mod-dial-handle-size
#   --mod-dial-height
#   --mod-dial-label-container-top-to-text
#   --mod-dial-label-gap-y
#   --mod-dial-label-line-height
#   --mod-dial-label-text-color
#   --mod-dial-label-text-color-disabled
#   --mod-dial-label-text-size
#   --mod-dial-min-height
#   --mod-dial-min-max-tick-angles
#   --mod-dial-min-max-tick-color
#   --mod-dial-value-spacing
#   --mod-dial-width
