# Spectrum picker button
#
# Every rule this component is drawn with. It started as @spectrum-css/pickerbutton, converted to
# Imba css by tools/spectrum-to-imba.ts, and is now the component's own: the package is no
# longer read and `bun run styles` no longer rewrites this file. Edit it here.
#
# Copyright Adobe. Licensed under the Apache License, Version 2.0
# <http://www.apache.org/licenses/LICENSE-2.0>. Distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND.

# ---- @spectrum-css/pickerbutton/dist/index.css

global css .spectrum-PickerButton
	--spectrum-picker-button-background-color: var(--spectrum-gray-100)
	--spectrum-picker-button-background-color-hover: var(--spectrum-gray-200)
	--spectrum-picker-button-background-color-down: var(--spectrum-gray-200)
	--spectrum-picker-button-background-color-key-focus: var(--spectrum-gray-200)
	--spectrum-picker-button-border-color: none
	--spectrum-picker-button-border-radius: var(--spectrum-corner-radius-75)
	--spectrum-picker-button-border-radius-rounded-sided: var(--spectrum-corner-radius-200)
	--spectrum-picker-button-border-radius-sided: var(--spectrum-corner-radius-75)
	--spectrum-picker-button-border-width: 0px
	--spectrum-picker-button-padding: 4px
	--spectrum-picker-button-height: var(--spectrum-component-height-100)
	--spectrum-picker-button-width: var(--spectrum-component-height-100)
	--spectrum-picker-button-gap: var(--spectrum-text-to-visual-50)
	--spectrum-picker-button-label-padding: var(--spectrum-text-to-visual-50)
	--spectrum-picker-button-fill-padding: var(--spectrum-field-edge-to-disclosure-icon-100)
	--spectrum-picker-button-icon-color: var(--spectrum-neutral-content-color-default)
	--spectrum-picker-button-icon-color-hover: var(--spectrum-neutral-content-color-hover)
	--spectrum-picker-button-icon-color-down: var(--spectrum-neutral-content-color-down)
	--spectrum-picker-button-icon-color-key-focus: var(--spectrum-neutral-content-color-key-focus)
	--spectrum-picker-button-font-color: var(--spectrum-neutral-content-color-default)
	--spectrum-picker-button-font-color-hover: var(--spectrum-neutral-content-color-hover)
	--spectrum-picker-button-font-color-down: var(--spectrum-neutral-content-color-down)
	--spectrum-picker-button-font-color-key-focus: var(--spectrum-neutral-content-color-key-focus)
	--spectrum-picker-button-font-family: var(--spectrum-sans-font-family-stack)
	--spectrum-picker-button-font-style: var(--spectrum-default-font-style)
	--spectrum-picker-button-font-weight: var(--spectrum-body-sans-serif-font-weight)
	--spectrum-picker-button-font-size: var(--spectrum-font-size-100)
	--spectrum-picker-button-border-radius-rounded: var(--spectrum-corner-radius-200)
	--spectrum-picker-button-background-animation-duration: var(--spectrum-animation-duration-100)

global css @media(hover: hover)
	.spectrum-PickerButton@hover
		--mod-picker-button-background-color: var(--mod-picker-button-background-color-hover, var(--spectrum-picker-button-background-color-hover))
		--mod-picker-button-font-color: var(--mod-picker-button-font-color-hover, var(--spectrum-picker-button-font-color-hover))
		--mod-picker-button-icon-color: var(--mod-picker-button-icon-color-hover, var(--spectrum-picker-button-icon-color-hover))

global css .spectrum-PickerButton.is-open, .spectrum-PickerButton@active
	--mod-picker-button-background-color: var(--mod-picker-button-background-color-down, var(--spectrum-picker-button-background-color-down))
	--mod-picker-button-font-color: var(--mod-picker-button-font-color-down, var(--spectrum-picker-button-font-color-down))
	--mod-picker-button-icon-color: var(--mod-picker-button-icon-color-down, var(--spectrum-picker-button-icon-color-down))

global css .spectrum-PickerButton.is-focused, .spectrum-PickerButton.is-keyboardFocused, .spectrum-PickerButton@focus, .spectrum-PickerButton@focus-visible
	--mod-picker-button-background-color: var(--mod-picker-button-background-color-key-focus, var(--spectrum-picker-button-background-color-key-focus))
	--mod-picker-button-font-color: var(--mod-picker-button-font-color-key-focus, var(--spectrum-picker-button-font-color-key-focus))
	--mod-picker-button-icon-color: var(--mod-picker-button-icon-color-key-focus, var(--spectrum-picker-button-icon-color-key-focus))

global css .spectrum-PickerButton@disabled
	--mod-picker-button-background-color: var(--mod-picker-button-background-color-disabled, var(--spectrum-disabled-background-color))
	--mod-picker-button-background-color-hover: var(--mod-picker-button-background-color-hover-disabled, var(--spectrum-disabled-background-color))
	--mod-picker-button-background-color-down: var(--mod-picker-button-background-color-down-disabled, var(--spectrum-disabled-background-color))
	--mod-picker-button-border-color: var(--mod-picker-button-border-color-disabled, var(--spectrum-disabled-background-color))
	--mod-picker-button-font-color: var(--mod-picker-button-font-color-disabled, var(--spectrum-disabled-content-color))
	--mod-picker-button-font-color-hover: var(--mod-picker-button-font-color-hover-disabled, var(--spectrum-disabled-content-color))
	--mod-picker-button-font-color-down: var(--mod-picker-button-font-color-down-disabled, var(--spectrum-disabled-content-color))
	--mod-picker-button-icon-color: var(--mod-picker-button-icon-color-disabled, var(--spectrum-disabled-content-color))
	--mod-picker-button-icon-color-hover: var(--mod-picker-button-icon-color-hover-disabled, var(--spectrum-disabled-content-color))
	--mod-picker-button-icon-color-down: var(--mod-picker-button-icon-color-down-disabled, var(--spectrum-disabled-content-color))

global css .spectrum-PickerButton.spectrum-PickerButton--quiet
	--mod-picker-button-background-color: var(--mod-picker-button-background-color-quiet, rgb(0 0 0 / 0%))
	--mod-picker-button-background-color-hover: var(--mod-picker-button-background-color-hover-quiet, rgb(0 0 0 / 0%))
	--mod-picker-button-background-color-down: var(--mod-picker-button-background-color-down-quiet, rgb(0 0 0 / 0%))
	--mod-picker-button-background-color-key-focus: var(--mod-picker-button-background-color-key-focus-quiet, rgb(0 0 0 / 0%))
	--mod-picker-button-border-color: var(--mod-picker-button-border-color-quiet, rgb(0 0 0 / 0%))

global css .spectrum-PickerButton.spectrum-PickerButton--sizeS
	--spectrum-picker-button-height: var(--spectrum-component-height-75)
	--spectrum-picker-button-width: var(--spectrum-component-height-75)
	--spectrum-picker-button-label-padding: var(--spectrum-spacing-75)
	--spectrum-picker-button-font-size: var(--spectrum-font-size-75)
	--spectrum-picker-button-fill-padding: var(--spectrum-field-edge-to-disclosure-icon-75)

global css .spectrum-PickerButton.spectrum-PickerButton--sizeL
	--spectrum-picker-button-height: var(--spectrum-component-height-200)
	--spectrum-picker-button-width: var(--spectrum-component-height-200)
	--spectrum-picker-button-label-padding: var(--spectrum-text-to-visual-200)
	--spectrum-picker-button-font-size: var(--spectrum-font-size-200)
	--spectrum-picker-button-fill-padding: var(--spectrum-field-edge-to-disclosure-icon-200)

global css .spectrum-PickerButton.spectrum-PickerButton--sizeXL
	--spectrum-picker-button-height: var(--spectrum-component-height-300)
	--spectrum-picker-button-width: var(--spectrum-component-height-300)
	--spectrum-picker-button-label-padding: var(--spectrum-text-to-visual-300)
	--spectrum-picker-button-font-size: var(--spectrum-font-size-300)
	--spectrum-picker-button-fill-padding: var(--spectrum-field-edge-to-disclosure-icon-300)

global css .spectrum-PickerButton
	border-style: none
	background-color: initial
	block-size: var(--mod-picker-button-width, var(--spectrum-picker-button-width))
	display: flex
	justify-content: center
	align-items: center
	box-sizing: border-box
	padding: var(--mod-picker-button-padding, var(--spectrum-picker-button-padding))

global css .spectrum-PickerButton.spectrum-PickerButton--uiicononly
	inline-size: var(--mod-picker-button-height, var(--spectrum-picker-button-height))

global css .spectrum-PickerButton-label
	flex: 1 1 auto
	color: var(--mod-picker-button-font-color, var(--spectrum-picker-button-font-color))
	white-space: nowrap
	overflow: hidden
	padding-block-end: var(--mod-picker-button-label-padding, var(--spectrum-picker-button-label-padding))
	padding-block-start: var(--mod-picker-button-label-padding, var(--spectrum-picker-button-label-padding))
	font-family: var(--mod-picker-button-font-family, var(--spectrum-picker-button-font-family))
	font-style: var(--mod-picker-button-font-style, var(--spectrum-picker-button-font-style))
	font-weight: var(--mod-picker-button-font-weight, var(--spectrum-picker-button-font-weight))
	font-size: var(--mod-picker-button-font-size, var(--spectrum-picker-button-font-size))

global css .spectrum-PickerButton--uiicononly .spectrum-PickerButton-label
	display: none

global css .spectrum-PickerButton-fill
	display: flex
	align-items: center
	justify-content: center
	box-sizing: border-box
	block-size: 100%
	inline-size: 100%
	gap: var(--mod-picker-button-gap, var(--spectrum-picker-button-gap))
	background-color: var(--mod-picker-button-background-color, var(--spectrum-picker-button-background-color))
	border-color: var(--mod-picker-button-border-color, var(--spectrum-picker-button-border-color))
	border-width: var(--mod-picker-button-border-width, var(--spectrum-picker-button-border-width))
	border-style: solid
	padding: calc(var(--mod-picker-button-fill-padding, var(--spectrum-picker-button-fill-padding)) - var(--mod-picker-button-padding, var(--spectrum-picker-button-padding)) - var(--mod-picker-button-border-width, var(--spectrum-picker-button-border-width)))
	border-end-end-radius: var(--mod-picker-button-border-radius, var(--spectrum-picker-button-border-radius))
	border-end-start-radius: var(--mod-picker-button-border-radius, var(--spectrum-picker-button-border-radius))
	border-start-end-radius: var(--mod-picker-button-border-radius, var(--spectrum-picker-button-border-radius))
	border-start-start-radius: var(--mod-picker-button-border-radius, var(--spectrum-picker-button-border-radius))
	transition-property: border-color
	transition-duration: var(--mod-picker-button-background-animation-duration, var(--spectrum-picker-button-background-animation-duration))
	transition-timing-function: ease-in-out
	transition-delay: 0s

global css .spectrum-PickerButton--right .spectrum-PickerButton-fill
	border-end-start-radius: var(--mod-picker-button-border-radius-sided, var(--spectrum-picker-button-border-radius-sided))
	border-start-start-radius: var(--mod-picker-button-border-radius-sided, var(--spectrum-picker-button-border-radius-sided))

global css .spectrum-PickerButton--right.spectrum-PickerButton--rounded .spectrum-PickerButton-fill
	border-end-start-radius: var(--mod-picker-button-border-radius-rounded-sided, var(--spectrum-picker-button-border-radius-rounded-sided))
	border-start-start-radius: var(--mod-picker-button-border-radius-rounded-sided, var(--spectrum-picker-button-border-radius-rounded-sided))

global css .spectrum-PickerButton--left .spectrum-PickerButton-fill
	border-end-end-radius: var(--mod-picker-button-border-radius-sided, var(--spectrum-picker-button-border-radius-sided))
	border-start-end-radius: var(--mod-picker-button-border-radius-sided, var(--spectrum-picker-button-border-radius-sided))

global css .spectrum-PickerButton--left.spectrum-PickerButton--rounded .spectrum-PickerButton-fill
	border-end-end-radius: var(--mod-picker-button-border-radius-rounded-sided, var(--spectrum-picker-button-border-radius-rounded-sided))
	border-start-end-radius: var(--mod-picker-button-border-radius-rounded-sided, var(--spectrum-picker-button-border-radius-rounded-sided))

global css .spectrum-PickerButton--rounded .spectrum-PickerButton-fill
	border-end-end-radius: var(--mod-picker-button-border-radius-rounded, var(--spectrum-picker-button-border-radius-rounded))
	border-end-start-radius: var(--mod-picker-button-border-radius-rounded, var(--spectrum-picker-button-border-radius-rounded))
	border-start-end-radius: var(--mod-picker-button-border-radius-rounded, var(--spectrum-picker-button-border-radius-rounded))
	border-start-start-radius: var(--mod-picker-button-border-radius-rounded, var(--spectrum-picker-button-border-radius-rounded))

global css .spectrum-PickerButton--uiicononly .spectrum-PickerButton-fill
	padding: 0

global css .spectrum-PickerButton--textuiicon .spectrum-PickerButton-fill
	inline-size: auto

global css .spectrum-PickerButton-icon
	flex-shrink: 0
	color: var(--mod-picker-button-icon-color, var(--spectrum-picker-button-icon-color))

# ---- @spectrum-css/pickerbutton/dist/themes/express.css

global css .spectrum.spectrum--express
	--system-picker-button-background-color: var(--spectrum-gray-200)
	--system-picker-button-background-color-hover: var(--spectrum-gray-300)
	--system-picker-button-background-color-down: var(--spectrum-gray-400)
	--system-picker-button-background-color-key-focus: var(--spectrum-gray-300)
	--system-picker-button-border-color: none
	--system-picker-button-border-radius: var(--spectrum-corner-radius-75)
	--system-picker-button-border-radius-rounded-sided: var(--spectrum-corner-radius-200)
	--system-picker-button-border-radius-sided: var(--spectrum-corner-radius-75)
	--system-picker-button-border-width: 0px
	--system-picker-button-padding: var(--spectrum-infield-button-edge-to-fill)

#
# Everything the PickerButton adds to Spectrum. Spectrum's own rules are above.

# The tag element adds nothing to the layout: a picker button is a child of a field, and
# Spectrum's own rules for a combo box or a date picker lay out `.spectrum-PickerButton` as a
# direct child of the field. An element of ours in between (Imba gives every custom tag a
# `display: block`) would be the thing the field laid out instead, and the button inside it
# would lose its height (COMPONENT_NOTES.md, batch 12).
global css .spectrum-PickerButton-host
	display: contents

# A mark with nothing but a viewBox has no size of its own, and the fill is a flex row: the
# chevron grew to the height of the button and pushed the words out of it. Spectrum sizes its
# own marks through the icon sprite, which these drawn ones do not use (COMPONENT_NOTES.md,
# batch 12).
global css .spectrum-PickerButton-mark
	flex: 0 0 auto

# It opens a list: the hand, like the Picker it belongs to; a disabled one the arrow.
global css .spectrum-PickerButton
	cursor: pointer

global css .spectrum-PickerButton@disabled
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
#   --mod-picker-button-background-animation-duration
#   --mod-picker-button-background-color
#   --mod-picker-button-background-color-disabled
#   --mod-picker-button-background-color-down
#   --mod-picker-button-background-color-down-disabled
#   --mod-picker-button-background-color-down-quiet
#   --mod-picker-button-background-color-hover
#   --mod-picker-button-background-color-hover-disabled
#   --mod-picker-button-background-color-hover-quiet
#   --mod-picker-button-background-color-key-focus
#   --mod-picker-button-background-color-key-focus-quiet
#   --mod-picker-button-background-color-quiet
#   --mod-picker-button-border-color
#   --mod-picker-button-border-color-disabled
#   --mod-picker-button-border-color-quiet
#   --mod-picker-button-border-radius
#   --mod-picker-button-border-radius-rounded
#   --mod-picker-button-border-radius-rounded-sided
#   --mod-picker-button-border-radius-sided
#   --mod-picker-button-border-width
#   --mod-picker-button-fill-padding
#   --mod-picker-button-font-color
#   --mod-picker-button-font-color-disabled
#   --mod-picker-button-font-color-down
#   --mod-picker-button-font-color-down-disabled
#   --mod-picker-button-font-color-hover
#   --mod-picker-button-font-color-hover-disabled
#   --mod-picker-button-font-color-key-focus
#   --mod-picker-button-font-family
#   --mod-picker-button-font-size
#   --mod-picker-button-font-style
#   --mod-picker-button-font-weight
#   --mod-picker-button-gap
#   --mod-picker-button-height
#   --mod-picker-button-icon-color
#   --mod-picker-button-icon-color-disabled
#   --mod-picker-button-icon-color-down
#   --mod-picker-button-icon-color-down-disabled
#   --mod-picker-button-icon-color-hover
#   --mod-picker-button-icon-color-hover-disabled
#   --mod-picker-button-icon-color-key-focus
#   --mod-picker-button-label-padding
#   --mod-picker-button-padding
#   --mod-picker-button-width
