# Spectrum stepper
#
# Every rule this component is drawn with. It started as @spectrum-css/stepper, converted to
# Imba css by tools/spectrum-to-imba.ts, and is now the component's own: the package is no
# longer read and `bun run styles` no longer rewrites this file. Edit it here.
#
# Copyright Adobe. Licensed under the Apache License, Version 2.0
# <http://www.apache.org/licenses/LICENSE-2.0>. Distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND.

# ---- @spectrum-css/stepper/dist/index.css

global css .spectrum-Stepper--quiet
	--spectrum-stepper-buttons-border-style: none
	--spectrum-stepper-button-edge-to-fill: 0

global css .spectrum-Stepper
	--spectrum-stepper-border-width: var(--spectrum-border-width-100)
	--spectrum-stepper-border-color-default: var(--spectrum-gray-500)
	--spectrum-stepper-border-color-hover: var(--spectrum-gray-600)
	--spectrum-stepper-border-color-focus: var(--spectrum-gray-800)
	--spectrum-stepper-border-color-focus-hover: var(--spectrum-gray-900)
	--spectrum-stepper-border-color-keyboard-focus: var(--spectrum-gray-800)
	--spectrum-stepper-buttons-border-style: none
	--spectrum-stepper-buttons-border-width: 0
	--spectrum-stepper-buttons-border-color: var(--spectrum-gray-500)
	--spectrum-stepper-buttons-background-color: var(--spectrum-gray-100)
	--spectrum-stepper-buttons-border-color-hover: var(--spectrum-gray-600)
	--spectrum-stepper-buttons-border-color-focus: var(--spectrum-gray-800)
	--spectrum-stepper-buttons-border-color-keyboard-focus: var(--spectrum-gray-800)
	--spectrum-stepper-button-border-width: var(--spectrum-border-width-100)
	--spectrum-stepper-border-color-invalid: var(--spectrum-negative-border-color-default)
	--spectrum-stepper-border-color-focus-invalid: var(--spectrum-negative-border-color-focus)
	--spectrum-stepper-border-color-focus-hover-invalid: var(--spectrum-negative-border-color-focus-hover)
	--spectrum-stepper-border-color-keyboard-focus-invalid: var(--spectrum-negative-border-color-key-focus)
	--spectrum-stepper-border-color-disabled: var(--spectrum-gray-300)
	--spectrum-stepper-button-border-width-disabled: var(--spectrum-border-width-200)
	--spectrum-stepper-buttons-background-color-disabled: var(--spectrum-gray-50)

global css @media(forced-colors: active)
	.spectrum-Stepper
		--highcontrast-stepper-border-color: CanvasText
		--highcontrast-stepper-border-color-hover: Highlight
		--highcontrast-stepper-border-color-focus: Highlight
		--highcontrast-stepper-border-color-focus-hover: Highlight
		--highcontrast-stepper-border-color-keyboard-focus: CanvasText
		--highcontrast-stepper-focus-indicator-color: Highlight
	.spectrum-Stepper.is-invalid
		--highcontrast-stepper-border-color: Highlight
		--highcontrast-stepper-border-color-hover: Highlight
		--highcontrast-stepper-border-color-focus: Highlight
		--highcontrast-stepper-border-color-focus-hover: Highlight
		--highcontrast-stepper-border-color-keyboard-focus: Highlight
	.spectrum-Stepper.is-disabled
		--highcontrast-stepper-border-color: GrayText
		--highcontrast-stepper-buttons-border-width: var(--mod-stepper-border-width, var(--spectrum-stepper-border-width))
	.spectrum-Stepper.is-focused@not(.is-disabled), .spectrum-Stepper@not(.is-disabled)@focus
		--highcontrast-stepper-border-color: var(--highcontrast-stepper-border-color-focus)
	.spectrum-Stepper@not(.is-disabled)@hover
		--highcontrast-stepper-border-color: var(--highcontrast-stepper-border-color-hover)
	.spectrum-Stepper.is-focused@not(.is-disabled)@hover, .spectrum-Stepper@not(.is-disabled)@focus@hover
		--highcontrast-stepper-border-color: var(--highcontrast-stepper-border-color-focus-hover)
	.spectrum-Stepper.is-keyboardFocused@not(.is-disabled), .spectrum-Stepper@not(.is-disabled)@focus-visible
		--highcontrast-stepper-border-color: var(--highcontrast-stepper-border-color-keyboard-focus)
	.spectrum-Textfield-input.spectrum-Stepper-input
		--highcontrast-textfield-border-color: var(--highcontrast-stepper-border-color)
	.spectrum-Stepper-button
		--highcontrast-infield-button-border-color: var(--highcontrast-stepper-border-color)
		--highcontrast-infield-button-border-color-active: var(--highcontrast-stepper-border-color)

global css .spectrum-Stepper
	--spectrum-stepper-border-color: var(--highcontrast-stepper-border-color, var(--mod-stepper-border-color, var(--spectrum-stepper-border-color-default)))
	--spectrum-stepper-border-radius: var(--mod-stepper-border-radius, var(--spectrum-corner-radius-100))
	--spectrum-stepper-focus-indicator-width: var(--mod-stepper-focus-indicator-width, var(--spectrum-focus-indicator-thickness))
	--spectrum-stepper-focus-indicator-gap: var(--mod-stepper-focus-indicator-gap, var(--spectrum-focus-indicator-gap))
	--spectrum-stepper-focus-indicator-color: var(--highcontrast-stepper-focus-indicator-color, var(--mod-stepper-focus-indicator-color, var(--spectrum-focus-indicator-color)))
	--spectrum-stepper-animation-duration: var(--mod-stepper-animation-duration, var(--spectrum-animation-duration-100))

global css .spectrum-Stepper, .spectrum-Stepper.spectrum-Stepper--sizeM
	--spectrum-stepper-button-width: var(--mod-stepper-button-width, var(--spectrum-in-field-button-width-stacked-medium))
	--spectrum-stepper-height: var(--mod-stepper-height, var(--spectrum-component-height-100))

global css .spectrum-Stepper.spectrum-Stepper--sizeS
	--spectrum-stepper-button-width: var(--mod-stepper-button-width, var(--spectrum-in-field-button-width-stacked-small))
	--spectrum-stepper-height: var(--mod-stepper-height, var(--spectrum-component-height-75))

global css .spectrum-Stepper.spectrum-Stepper--sizeL
	--spectrum-stepper-button-width: var(--mod-stepper-button-width, var(--spectrum-in-field-button-width-stacked-large))
	--spectrum-stepper-height: var(--mod-stepper-height, var(--spectrum-component-height-200))

global css .spectrum-Stepper.spectrum-Stepper--sizeXL
	--spectrum-stepper-button-width: var(--mod-stepper-button-width, var(--spectrum-in-field-button-width-stacked-extra-large))
	--spectrum-stepper-height: var(--mod-stepper-height, var(--spectrum-component-height-300))

global css .spectrum-Stepper.is-disabled
	--spectrum-stepper-buttons-border-width: var(--spectrum-stepper-button-border-width-disabled)
	--spectrum-stepper-buttons-background-color: var(--spectrum-stepper-buttons-background-color-disabled)

global css .spectrum-Stepper.is-invalid
	--mod-stepper-border-color: var(--mod-stepper-border-color-invalid, var(--spectrum-negative-border-color-default))
	--mod-stepper-border-color-hover: var(--mod-stepper-border-color-hover-invalid, var(--spectrum-negative-border-color-hover))
	--mod-stepper-border-color-focus: var(--mod-stepper-border-color-focus-invalid, var(--spectrum-negative-border-color-focus))
	--mod-stepper-border-color-focus-hover: var(--mod-stepper-border-color-focus-hover-invalid, var(--spectrum-negative-border-color-focus-hover))
	--mod-stepper-border-color-keyboard-focus: var(--mod-stepper-border-color-keyboard-focus-invalid, var(--spectrum-negative-border-color-key-focus))

global css .spectrum-Stepper.is-focused@not(.is-disabled), .spectrum-Stepper@not(.is-disabled)@focus
	--mod-stepper-border-color: var(--highcontrast-stepper-border-color-focus, var(--mod-stepper-border-color-focus, var(--spectrum-stepper-border-color-focus)))
	--mod-stepper-buttons-border-color: var(--highcontrast-stepper-border-color-focus, var(--mod-stepper-border-color-focus, var(--spectrum-stepper-border-color-focus)))

global css .spectrum-Stepper.is-keyboardFocused@not(.is-disabled)
	--mod-stepper-border-color: var(--highcontrast-stepper-border-color-focus, var(--mod-stepper-border-color-focus, var(--spectrum-stepper-border-color-keyboard-focus)))

global css .spectrum-Stepper.spectrum-Stepper--quiet
	--mod-stepper-buttons-background-color: rgb(0 0 0 / 0%)

global css .spectrum-Stepper.spectrum-Stepper--quiet.is-keyboardFocused@not(.is-disabled)
	--mod-stepper-focus-indicator-visibility: visible

global css .spectrum-Stepper.spectrum-Stepper--quiet.is-invalid
	--mod-stepper-border-color: var(--mod-stepper-border-color-invalid, var(--spectrum-negative-border-color-default))

global css .spectrum-Stepper
	--mod-infield-button-border-color: var(--mod-stepper-buttons-border-color, var(--spectrum-stepper-buttons-border-color))
	--mod-infield-button-border-color-quiet-disabled: var(--spectrum-disabled-border-color)
	--mod-infield-button-border-width: var(--mod-stepper-button-border-width, var(--spectrum-stepper-button-border-width))
	--mod-textfield-border-width: var(--mod-stepper-border-width, var(--spectrum-stepper-border-width))
	--mod-textfield-border-color: var(--spectrum-stepper-border-color)

global css .spectrum-Stepper@not(.spectrum-Stepper--quiet)
	--mod-textfield-border-color-disabled: var(--spectrum-stepper-border-color-disabled)

global css .spectrum-Stepper@not(.is-disabled) .is-focused, .spectrum-Stepper@not(.is-disabled)@focus
	--mod-infield-button-border-color: var(--highcontrast-stepper-border-color-focus, var(--mod-stepper-buttons-border-color-focus, var(--spectrum-stepper-buttons-border-color-focus)))
	--mod-textfield-focus-indicator-width: 0

global css .spectrum-Stepper.is-keyboardFocused@not(.is-disabled), .spectrum-Stepper@not(.is-disabled)@focus-visible
	--mod-infield-button-border-color: var(--highcontrast-stepper-border-color-keyboard-focus, var(--mod-stepper-buttons-border-color-keyboard-focus, var(--spectrum-stepper-buttons-border-color-keyboard-focus)))
	--mod-textfield-focus-indicator-width: 0
	--mod-textfield-border-color: var(--highcontrast-stepper-border-color-keyboard-focus, var(--mod-stepper-border-color-keyboard-focus, var(--spectrum-stepper-border-color-keyboard-focus)))
	outline: var(--spectrum-stepper-focus-indicator-width) solid
	outline-color: var(--spectrum-stepper-focus-indicator-color)
	outline-offset: var(--spectrum-stepper-focus-indicator-gap)

global css .spectrum-Stepper.is-invalid
	--mod-infield-button-border-color: var(--highcontrast-stepper-border-color, var(--mod-stepper-border-color-invalid, var(--spectrum-stepper-border-color-invalid)))
	--mod-textfield-icon-spacing-inline-start-invalid: 0

global css .spectrum-Stepper.is-invalid.is-focused, .spectrum-Stepper.is-invalid@focus
	--mod-infield-button-border-color: var(--highcontrast-stepper-border-color, var(--mod-stepper-border-color-focus-invalid, var(--spectrum-stepper-border-color-focus-invalid)))

global css .spectrum-Stepper.is-invalid.is-keyboardFocused, .spectrum-Stepper.is-invalid@focus-visible
	--mod-infield-button-border-color: var(--highcontrast-stepper-border-color, var(--mod-stepper-border-color-keyboard-focus-invalid, var(--spectrum-stepper-border-color-keyboard-focus-invalid)))

global css .spectrum-Stepper.spectrum-Stepper--quiet
	--mod-infield-button-width-stacked: var(--mod-stepper-button-width-quiet, var(--spectrum-stepper-button-width))
	--mod-infield-button-border-color: var(--spectrum-stepper-border-color)
	--mod-infield-button-border-color-quiet: var(--spectrum-stepper-border-color)
	--mod-infield-button-border-block-end-width: var(--mod-stepper-border-width, var(--spectrum-stepper-border-width))
	--mod-infield-button-stacked-bottom-border-block-end-width: var(--mod-stepper-border-width, var(--spectrum-stepper-border-width))
	--mod-infield-button-stacked-bottom-border-radius-end-end: 0
	--mod-infield-button-stacked-bottom-border-radius-end-start: 0
	--mod-infield-button-fill-justify-content: flex-end
	--mod-infield-button-inner-edge-to-fill: var(--spectrum-stepper-button-edge-to-fill)
	--mod-infield-button-edge-to-fill: var(--spectrum-stepper-button-edge-to-fill)
	--mod-textfield-focus-indicator-color: rgb(0 0 0 / 0%)
	--mod-textfield-background-color: rgb(0 0 0 / 0%)
	--mod-textfield-border-color-hover: var(--highcontrast-stepper-border-color, var(--mod-stepper-border-color-hover, var(--spectrum-stepper-border-color-hover)))

global css .spectrum-Stepper.spectrum-Stepper--quiet.is-focused@not(.is-disabled), .spectrum-Stepper.spectrum-Stepper--quiet@not(.is-disabled)@focus
	--mod-infield-button-border-color: var(--highcontrast-stepper-border-color, var(--mod-stepper-border-color-focus, var(--spectrum-stepper-border-color-focus)))

global css .spectrum-Stepper.spectrum-Stepper--quiet.is-keyboardFocused@not(.is-disabled)
	--mod-infield-button-border-color: var(--highcontrast-stepper-border-color, var(--mod-stepper-border-color-keyboard-focus, var(--spectrum-stepper-border-color-keyboard-focus)))

global css @media(hover: hover)
	.spectrum-Stepper@not(.is-disabled)@hover
		--mod-stepper-border-color: var(--highcontrast-stepper-border-color-hover, var(--mod-stepper-border-color-hover, var(--spectrum-stepper-border-color-hover)))
	.spectrum-Stepper.is-focused@not(.is-disabled)@hover, .spectrum-Stepper@not(.is-disabled)@focus@hover
		--mod-stepper-border-color: var(--highcontrast-stepper-border-color-focus-hover, var(--mod-stepper-border-color-focus-hover, var(--spectrum-stepper-border-color-focus-hover)))
		--mod-stepper-buttons-border-color: var(--highcontrast-stepper-border-color-focus-hover, var(--mod-stepper-border-color-focus-hover, var(--spectrum-stepper-border-color-focus-hover)))
	.spectrum-Stepper.spectrum-Stepper--quiet@not(.is-disabled)@hover
		--mod-stepper-buttons-background-color: rgb(0 0 0 / 0%)
	.spectrum-Stepper@hover@not(.is-invalid)@not(.is-disabled)@not(.is-focused)
		--mod-infield-button-border-color: var(--mod-stepper-buttons-border-color-hover, var(--spectrum-stepper-buttons-border-color-hover))
	.spectrum-Stepper@not(.is-disabled) .is-focused@hover, .spectrum-Stepper@not(.is-disabled)@focus@hover
		--mod-infield-button-border-color: var(--mod-stepper-buttons-border-color-focus-hover, var(--spectrum-stepper-buttons-border-color-focus-hover))
		--mod-textfield-focus-indicator-width: 0
		--mod-textfield-border-color: var(--highcontrast-stepper-border-color-focus-hover, var(--mod-stepper-border-color-focus-hover, var(--spectrum-stepper-border-color-focus-hover)))
	.spectrum-Stepper.is-invalid@hover
		--mod-infield-button-border-color: var(--highcontrast-stepper-border-color, var(--mod-stepper-border-color-hover-invalid, var(--spectrum-negative-border-color-hover)))
	.spectrum-Stepper.is-invalid.is-focused@hover, .spectrum-Stepper.is-invalid@focus@hover
		--mod-infield-button-border-color: var(--highcontrast-stepper-border-color, var(--mod-stepper-border-color-focus-hover-invalid, var(--spectrum-stepper-border-color-focus-hover-invalid)))
	.spectrum-Stepper.spectrum-Stepper--quiet@not(.is-disabled)@hover
		--mod-textfield-border-color-hover: var(--highcontrast-stepper-border-color, var(--mod-stepper-border-color-hover, var(--spectrum-stepper-border-color-hover)))
		--mod-infield-button-border-color: var(--highcontrast-stepper-border-color, var(--mod-stepper-border-color-hover, var(--spectrum-stepper-border-color-hover)))
	.spectrum-Stepper.spectrum-Stepper--quiet.is-focused@not(.is-disabled)@hover, .spectrum-Stepper.spectrum-Stepper--quiet@not(.is-disabled)@focus@hover
		--mod-infield-button-border-color: var(--highcontrast-stepper-border-color, var(--mod-stepper-border-color-focus-hover, var(--spectrum-stepper-border-color-focus-hover)))
	.spectrum-Stepper.spectrum-Stepper--quiet.is-keyboardFocused@not(.is-disabled)@hover
		--mod-infield-button-border-color: var(--highcontrast-stepper-border-color, var(--mod-stepper-border-color-hover, var(--spectrum-stepper-border-color-hover)))

global css .spectrum-Stepper
	--spectrum-stepper-width: var(--mod-stepper-width, calc(var(--spectrum-stepper-height) * var(--mod-stepper-min-width-multiplier, var(--spectrum-text-field-minimum-width-multiplier)) + var(--spectrum-stepper-button-width) + var(--mod-stepper-border-width, var(--spectrum-stepper-border-width)) * 2))
	position: relative
	display: inline-flex
	flex-flow: row nowrap
	inline-size: var(--spectrum-stepper-width)
	block-size: var(--spectrum-stepper-height)
	border-radius: var(--spectrum-stepper-border-radius)

global css .spectrum-Stepper@before
	content: ""

global css .spectrum-Textfield-input.spectrum-Stepper-input
	border-start-end-radius: 0
	border-end-end-radius: 0
	border-inline-end-width: 0

global css .spectrum-Stepper-buttons
	display: flex
	flex-direction: column
	justify-content: center
	box-sizing: border-box
	block-size: var(--spectrum-stepper-height)
	inline-size: var(--spectrum-stepper-button-width)
	border-color: var(--spectrum-stepper-border-color)
	border-style: var(--mod-stepper-buttons-border-style, var(--spectrum-stepper-buttons-border-style))
	border-width: var(--highcontrast-stepper-buttons-border-width, var(--mod-stepper-buttons-border-width, var(--spectrum-stepper-buttons-border-width)))
	border-inline-start-width: 0
	background-color: var(--mod-stepper-buttons-background-color, var(--spectrum-stepper-buttons-background-color))
	transition-property: border-color
	transition-duration: var(--spectrum-stepper-animation-duration)
	transition-timing-function: ease-in-out
	transition-delay: 0s

global css .spectrum-Stepper-buttons, .spectrum-Stepper.hide-stepper .spectrum-Textfield-input.spectrum-Stepper-input
	border-start-end-radius: var(--spectrum-stepper-border-radius)
	border-end-end-radius: var(--spectrum-stepper-border-radius)

global css .spectrum-Stepper.hide-stepper .spectrum-Textfield-input.spectrum-Stepper-input
	border-inline-end-width: var(--mod-stepper-border-width, var(--spectrum-stepper-border-width))

global css .spectrum-Stepper--quiet
	border-start-start-radius: 0
	border-start-end-radius: 0
	border-end-start-radius: 0
	border-end-end-radius: 0

global css .spectrum-Stepper--quiet.hide-stepper .spectrum-Textfield-input.spectrum-Stepper-input
	border-inline-end-width: 0
	border-end-end-radius: 0

global css .spectrum-Stepper--quiet@after
	visibility: var(--mod-stepper-focus-indicator-visibility, hidden)
	content: ""
	position: absolute
	inset-block-end: calc((var(--spectrum-stepper-focus-indicator-gap) + var(--spectrum-stepper-focus-indicator-width)) * -1)
	inset-inline-start: 0
	inline-size: 100%
	block-size: var(--spectrum-stepper-focus-indicator-width)
	background-color: var(--spectrum-stepper-focus-indicator-color)

global css .spectrum-Stepper--quiet.is-keyboardFocused@not(.is-disabled)
	outline: none

# ---- @spectrum-css/stepper/dist/themes/express.css

global css .spectrum.spectrum--express
	--system-stepper-border-width: var(--spectrum-border-width-200)
	--system-stepper-border-color-default: var(--spectrum-gray-400)
	--system-stepper-border-color-hover: var(--spectrum-gray-500)
	--system-stepper-border-color-focus: var(--spectrum-gray-800)
	--system-stepper-border-color-focus-hover: var(--spectrum-gray-900)
	--system-stepper-border-color-keyboard-focus: var(--spectrum-gray-900)
	--system-stepper-buttons-border-style: solid
	--system-stepper-buttons-border-width: var(--spectrum-border-width-200)
	--system-stepper-buttons-border-color: rgb(0 0 0 / 0%)
	--system-stepper-buttons-background-color: var(--spectrum-gray-50)
	--system-stepper-buttons-border-color-hover: rgb(0 0 0 / 0%)
	--system-stepper-buttons-border-color-focus: rgb(0 0 0 / 0%)
	--system-stepper-buttons-border-color-keyboard-focus: rgb(0 0 0 / 0%)
	--system-stepper-button-border-width: 0
	--system-stepper-border-color-invalid: rgb(0 0 0 / 0%)
	--system-stepper-border-color-focus-invalid: rgb(0 0 0 / 0%)
	--system-stepper-border-color-focus-hover-invalid: rgb(0 0 0 / 0%)
	--system-stepper-border-color-keyboard-focus-invalid: rgb(0 0 0 / 0%)
	--system-stepper-border-color-disabled: var(--spectrum-disabled-background-color)
	--system-stepper-button-border-width-disabled: 0
	--system-stepper-buttons-background-color-disabled: var(--spectrum-disabled-background-color)
	--system-stepper-quiet-buttons-border-style: none
	--system-stepper-quiet-button-edge-to-fill: 0

#
# Everything the Stepper adds to Spectrum. Spectrum's own rules are above.

# Label, field and help text in a column. `inline-block` was enough while the help text was a
# block of its own, but a HelpText is an inline flex row now and would sit beside the field.
global css .spectrum-Stepper-host
	display: inline-flex
	flex-direction: column

# The frame is as wide as the field inside it. That field is a Textfield and brings its own
# width; the buttons sit at the end of it rather than adding to it, so without this the whole
# thing shrinks to the width of the digits.
global css .spectrum-Stepper.spectrum-Stepper-field
	inline-size: var(--mod-textfield-width, var(--spectrum-textfield-width))

global css .spectrum-Stepper-textfield.spectrum-Textfield
	flex: 1
	min-inline-size: 0
	inline-size: auto

# ==== Mod hooks read by this file (generated by `bun run styles`) ====
#
# Spectrum's --mod-* custom properties are override hooks: nothing declares them, so every
# read here falls through to the --spectrum-* token behind it until an app — or the docs Mods
# panel, which sets them on the wrapper — gives one a value on the element or an ancestor.
# Declaring them here with a value of their own would shadow those overrides, so this is a
# list of what the file reads, not a declaration of it.
#
# Its own:
#   --mod-stepper-animation-duration
#   --mod-stepper-border-color
#   --mod-stepper-border-color-focus
#   --mod-stepper-border-color-focus-hover
#   --mod-stepper-border-color-focus-hover-invalid
#   --mod-stepper-border-color-focus-invalid
#   --mod-stepper-border-color-hover
#   --mod-stepper-border-color-hover-invalid
#   --mod-stepper-border-color-invalid
#   --mod-stepper-border-color-keyboard-focus
#   --mod-stepper-border-color-keyboard-focus-invalid
#   --mod-stepper-border-radius
#   --mod-stepper-border-width
#   --mod-stepper-button-border-width
#   --mod-stepper-button-width
#   --mod-stepper-button-width-quiet
#   --mod-stepper-buttons-background-color
#   --mod-stepper-buttons-border-color
#   --mod-stepper-buttons-border-color-focus
#   --mod-stepper-buttons-border-color-focus-hover
#   --mod-stepper-buttons-border-color-hover
#   --mod-stepper-buttons-border-color-keyboard-focus
#   --mod-stepper-buttons-border-style
#   --mod-stepper-buttons-border-width
#   --mod-stepper-focus-indicator-color
#   --mod-stepper-focus-indicator-gap
#   --mod-stepper-focus-indicator-visibility
#   --mod-stepper-focus-indicator-width
#   --mod-stepper-height
#   --mod-stepper-min-width-multiplier
#   --mod-stepper-width
#
# Another component's, read through this one:
#   --mod-textfield-width
