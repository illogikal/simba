# Spectrum in field button
#
# Copied from @spectrum-css/infieldbutton@6.2.0 (dist/index.css, dist/themes/express.css) and converted
# to Imba css by tools/spectrum-to-imba.ts. Regenerate with `bun run styles` after
# updating the package instead of editing this part. A component's own rules go in the
# "# ==== Local styles" section at the end, if the file has one: regenerating keeps it.
#
# Copyright Adobe. Licensed under the Apache License, Version 2.0
# <http://www.apache.org/licenses/LICENSE-2.0>. Distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND.

# ---- @spectrum-css/infieldbutton/dist/index.css

global css .spectrum-InfieldButton@disabled
	--spectrum-infield-button-border-color: var(--spectrum-gray-300)

global css .spectrum-InfieldButton
	--spectrum-infield-button-border-width: var(--spectrum-border-width-100)
	--spectrum-infield-button-border-color: inherit
	--spectrum-infield-button-border-radius: var(--spectrum-corner-radius-100)
	--spectrum-infield-button-border-radius-reset: 0
	--spectrum-infield-button-stacked-top-border-radius-start-start: var(--spectrum-infield-button-border-radius-reset)
	--spectrum-infield-button-stacked-bottom-border-radius-end-start: var(--spectrum-infield-button-border-radius-reset)
	--spectrum-infield-button-background-color: var(--spectrum-gray-100)
	--spectrum-infield-button-background-color-hover: var(--spectrum-gray-200)
	--spectrum-infield-button-background-color-down: var(--spectrum-gray-200)
	--spectrum-infield-button-background-color-key-focus: var(--spectrum-gray-200)
	--spectrum-infield-button-height: var(--spectrum-component-height-100)
	--spectrum-infield-button-width: var(--spectrum-component-height-100)
	--spectrum-infield-button-stacked-border-radius-reset: var(--spectrum-in-field-button-fill-stacked-inner-border-rounding)
	--spectrum-infield-button-edge-to-fill: var(--spectrum-in-field-button-edge-to-fill)
	--spectrum-infield-button-inner-edge-to-fill: var(--spectrum-in-field-button-stacked-inner-edge-to-fill)
	--spectrum-infield-button-fill-padding: 0px
	--spectrum-infield-button-stacked-fill-padding-inline: var(--spectrum-in-field-button-edge-to-disclosure-icon-stacked-medium)
	--spectrum-infield-button-stacked-fill-padding-outer: var(--spectrum-in-field-button-outer-edge-to-disclosure-icon-stacked-medium)
	--spectrum-infield-button-stacked-fill-padding-inner: var(--spectrum-in-field-button-inner-edge-to-disclosure-icon-stacked-medium)
	--spectrum-infield-button-icon-color: var(--spectrum-neutral-content-color-default)
	--spectrum-infield-button-icon-color-hover: var(--spectrum-neutral-content-color-hover)
	--spectrum-infield-button-icon-color-down: var(--spectrum-neutral-content-color-down)
	--spectrum-infield-button-icon-color-key-focus: var(--spectrum-neutral-content-color-key-focus)
	--spectrum-infield-button-fill-justify-content: center

global css .spectrum-InfieldButton@disabled
	--mod-infield-button-background-color: var(--mod-infield-button-background-color-disabled, var(--spectrum-disabled-background-color))
	--mod-infield-button-background-color-hover: var(--mod-infield-button-background-color-hover-disabled, var(--spectrum-disabled-background-color))
	--mod-infield-button-background-color-down: var(--mod-infield-button-background-color-down-disabled, var(--spectrum-disabled-background-color))
	--mod-infield-button-border-color: var(--mod-infield-button-border-color-disabled, var(--spectrum-infield-button-border-color))
	--mod-infield-button-icon-color: var(--mod-infield-button-icon-color-disabled, var(--spectrum-disabled-content-color))
	--mod-infield-button-icon-color-hover: var(--mod-infield-button-icon-color-hover-disabled, var(--spectrum-disabled-content-color))
	--mod-infield-button-icon-color-down: var(--mod-infield-button-icon-color-down-disabled, var(--spectrum-disabled-content-color))
	--mod-infield-button-icon-color-key-focus: var(--mod-infield-button-icon-color-key-focus-disabled, var(--spectrum-disabled-content-color))

global css .spectrum-InfieldButton.spectrum-InfieldButton--sizeS
	--spectrum-infield-button-height: var(--spectrum-component-height-75)
	--spectrum-infield-button-width: var(--spectrum-component-height-75)
	--spectrum-infield-button-stacked-fill-padding-inline: var(--spectrum-in-field-button-edge-to-disclosure-icon-stacked-small)
	--spectrum-infield-button-stacked-fill-padding-outer: var(--spectrum-in-field-button-outer-edge-to-disclosure-icon-stacked-small)
	--spectrum-infield-button-stacked-fill-padding-inner: var(--spectrum-in-field-button-inner-edge-to-disclosure-icon-stacked-small)

global css .spectrum-InfieldButton.spectrum-InfieldButton--sizeL
	--spectrum-infield-button-height: var(--spectrum-component-height-200)
	--spectrum-infield-button-width: var(--spectrum-component-height-200)
	--spectrum-infield-button-stacked-fill-padding-inline: var(--spectrum-in-field-button-edge-to-disclosure-icon-stacked-large)
	--spectrum-infield-button-stacked-fill-padding-outer: var(--spectrum-in-field-button-outer-edge-to-disclosure-icon-stacked-large)
	--spectrum-infield-button-stacked-fill-padding-inner: var(--spectrum-in-field-button-inner-edge-to-disclosure-icon-stacked-large)

global css .spectrum-InfieldButton.spectrum-InfieldButton--sizeXL
	--spectrum-infield-button-height: var(--spectrum-component-height-300)
	--spectrum-infield-button-width: var(--spectrum-component-height-300)
	--spectrum-infield-button-stacked-fill-padding-inline: var(--spectrum-in-field-button-edge-to-disclosure-icon-stacked-extra-large)
	--spectrum-infield-button-stacked-fill-padding-outer: var(--spectrum-in-field-button-outer-edge-to-disclosure-icon-stacked-extra-large)
	--spectrum-infield-button-stacked-fill-padding-inner: var(--spectrum-in-field-button-inner-edge-to-disclosure-icon-stacked-extra-large)

global css .spectrum-InfieldButton.spectrum-InfieldButton--bottom, .spectrum-InfieldButton.spectrum-InfieldButton--top
	--mod-infield-button-width: var(--mod-infield-button-width-stacked, var(--spectrum-in-field-button-width-stacked-medium))

global css .spectrum-InfieldButton.spectrum-InfieldButton--bottom.spectrum-InfieldButton--sizeS, .spectrum-InfieldButton.spectrum-InfieldButton--top.spectrum-InfieldButton--sizeS
	--mod-infield-button-width: var(--mod-infield-button-width-stacked, var(--spectrum-in-field-button-width-stacked-small))

global css .spectrum-InfieldButton.spectrum-InfieldButton--bottom.spectrum-InfieldButton--sizeL, .spectrum-InfieldButton.spectrum-InfieldButton--top.spectrum-InfieldButton--sizeL
	--mod-infield-button-width: var(--mod-infield-button-width-stacked, var(--spectrum-in-field-button-width-stacked-large))

global css .spectrum-InfieldButton.spectrum-InfieldButton--bottom.spectrum-InfieldButton--sizeXL, .spectrum-InfieldButton.spectrum-InfieldButton--top.spectrum-InfieldButton--sizeXL
	--mod-infield-button-width: var(--mod-infield-button-width-stacked, var(--spectrum-in-field-button-width-stacked-extra-large))

global css .spectrum-InfieldButton.spectrum-InfieldButton--quiet
	--mod-infield-button-background-color: var(--mod-infield-button-background-color-quiet, rgb(0 0 0 / 0%))
	--mod-infield-button-background-color-hover: var(--mod-infield-button-background-color-hover-quiet, rgb(0 0 0 / 0%))
	--mod-infield-button-background-color-down: var(--mod-infield-button-background-color-down-quiet, rgb(0 0 0 / 0%))
	--mod-infield-button-background-color-key-focus: var(--mod-infield-button-background-color-key-focus-quiet, rgb(0 0 0 / 0%))
	--mod-infield-border-color: var(--mod-infield-border-color-quiet, rgb(0 0 0 / 0%))
	--mod-infield-button-border-width: var(--mod-infield-button-border-width-quiet, 0)

global css .spectrum-InfieldButton.spectrum-InfieldButton--quiet@disabled
	--mod-infield-button-background-color: var(--mod-infield-button-background-color-quiet-disabled, rgb(0 0 0 / 0%))
	--mod-infield-button-border-color: var(--mod-infield-button-border-color-quiet-disabled, rgb(0 0 0 / 0%))

global css @media(hover: hover)
	.spectrum-InfieldButton@hover
		--mod-infield-button-background-color: var(--mod-infield-button-background-color-hover, var(--spectrum-infield-button-background-color-hover))
		--mod-infield-button-icon-color: var(--mod-infield-button-icon-color-hover, var(--spectrum-infield-button-icon-color-hover))

global css .spectrum-InfieldButton@active
	--mod-infield-button-background-color: var(--mod-infield-button-background-color-down, var(--spectrum-infield-button-background-color-down))
	--mod-infield-button-icon-color: var(--mod-infield-button-icon-color-down, var(--spectrum-infield-button-icon-color-down))

global css .spectrum-InfieldButton@focus-visible
	--mod-infield-button-background-color: var(--mod-infield-button-background-color-key-focus, var(--spectrum-infield-button-background-color-key-focus))
	--mod-infield-button-icon-color: var(--mod-infield-button-icon-color-key-focus, var(--spectrum-infield-button-icon-color-key-focus))

global css @media(forced-colors: active)
	.spectrum-InfieldButton
		--highcontrast-infield-button-border-color: ButtonText
		--highcontrast-infield-button-border-color-active: Highlight
	.spectrum-InfieldButton@disabled
		--highcontrast-infield-button-border-color: inherit
	.spectrum-InfieldButton@not(@disabled)@active, .spectrum-InfieldButton@not(@disabled)@focus-visible
		--highcontrast-infield-button-border-color: var(--highcontrast-infield-button-border-color-active)
	.spectrum-InfieldButton@not(@disabled)@hover
		--highcontrast-infield-button-border-color: var(--highcontrast-infield-button-border-color-active)

global css .spectrum-InfieldButton
	border-style: none
	background-color: initial
	cursor: pointer
	display: flex
	justify-content: center
	align-items: center
	block-size: var(--mod-infield-button-height, var(--spectrum-infield-button-height))
	inline-size: var(--mod-infield-button-width, var(--spectrum-infield-button-width))
	padding: var(--mod-infield-button-edge-to-fill, var(--spectrum-infield-button-edge-to-fill))

global css .spectrum-InfieldButton@disabled
	cursor: auto

global css .spectrum-InfieldButton@focus-visible
	outline: none

global css .spectrum-InfieldButton.spectrum-InfieldButton--bottom, .spectrum-InfieldButton.spectrum-InfieldButton--top
	block-size: calc(var(--mod-infield-button-height, var(--spectrum-infield-button-height)) / 2)

global css .spectrum-InfieldButton.spectrum-InfieldButton--top
	padding-block-end: var(--mod-infield-button-inner-edge-to-fill, var(--spectrum-infield-button-inner-edge-to-fill))

global css .spectrum-InfieldButton.spectrum-InfieldButton--bottom
	padding-block-start: var(--mod-infield-button-inner-edge-to-fill, var(--spectrum-infield-button-inner-edge-to-fill))

global css .spectrum-InfieldButton-fill
	block-size: 100%
	inline-size: 100%
	background-color: var(--mod-infield-button-background-color, var(--spectrum-infield-button-background-color))
	border-width: var(--mod-infield-button-border-width, var(--spectrum-infield-button-border-width))
	border-style: solid
	border-color: var(--highcontrast-infield-button-border-color, var(--mod-infield-button-border-color, var(--spectrum-infield-button-border-color)))
	border-end-end-radius: var(--mod-infield-button-border-radius, var(--spectrum-infield-button-border-radius))
	border-start-end-radius: var(--mod-infield-button-border-radius, var(--spectrum-infield-button-border-radius))
	border-end-start-radius: var(--mod-infield-button-border-radius, var(--spectrum-infield-button-border-radius))
	border-start-start-radius: var(--mod-infield-button-border-radius, var(--spectrum-infield-button-border-radius))
	padding: var(--mod-infield-button-fill-padding, var(--spectrum-infield-button-fill-padding))
	display: flex
	align-items: center
	justify-content: var(--mod-infield-button-fill-justify-content, var(--spectrum-infield-button-fill-justify-content))
	transition-property: border-color
	transition-duration: var(--spectrum-animation-duration-100)
	transition-timing-function: ease-in-out
	transition-delay: 0s

global css .spectrum-InfieldButton--right .spectrum-InfieldButton-fill
	border-end-start-radius: var(--mod-infield-button-border-radius-reset, var(--spectrum-infield-button-border-radius-reset))
	border-start-start-radius: var(--mod-infield-button-border-radius-reset, var(--spectrum-infield-button-border-radius-reset))

global css .spectrum-InfieldButton--left .spectrum-InfieldButton-fill
	border-end-end-radius: var(--mod-infield-button-border-radius-reset, var(--spectrum-infield-button-border-radius-reset))
	border-start-end-radius: var(--mod-infield-button-border-radius-reset, var(--spectrum-infield-button-border-radius-reset))

global css .spectrum-InfieldButton--bottom .spectrum-InfieldButton-fill, .spectrum-InfieldButton--top .spectrum-InfieldButton-fill
	box-sizing: border-box
	padding-inline-start: calc(var(--mod-infield-button-stacked-fill-padding-inline, var(--spectrum-infield-button-stacked-fill-padding-inline)) - var(--mod-infield-button-edge-to-fill, var(--spectrum-infield-button-edge-to-fill)) - var(--mod-infield-button-border-width, var(--spectrum-infield-button-border-width)))
	padding-inline-end: calc(var(--mod-infield-button-stacked-fill-padding-inline, var(--spectrum-infield-button-stacked-fill-padding-inline)) - var(--mod-infield-button-edge-to-fill, var(--spectrum-infield-button-edge-to-fill)) - var(--mod-infield-button-border-width, var(--spectrum-infield-button-border-width)))

global css .spectrum-InfieldButton--top .spectrum-InfieldButton-fill
	padding-block-start: calc(var(--mod-infield-button-stacked-fill-padding-outer, var(--spectrum-infield-button-stacked-fill-padding-outer)) - var(--mod-infield-button-edge-to-fill, var(--spectrum-infield-button-edge-to-fill)) - var(--mod-infield-button-border-width, var(--spectrum-infield-button-border-width)))
	padding-block-end: calc(var(--mod-infield-button-stacked-fill-padding-inner, var(--spectrum-infield-button-stacked-fill-padding-inner)) - var(--mod-infield-button-inner-edge-to-fill, var(--spectrum-infield-button-inner-edge-to-fill)))
	border-block-end: none
	border-start-start-radius: var(--mod-infield-button-stacked-top-border-radius-start-start, var(--spectrum-infield-button-stacked-top-border-radius-start-start))
	border-end-start-radius: var(--mod-infield-button-stacked-border-radius-reset, var(--spectrum-infield-button-stacked-border-radius-reset))
	border-end-end-radius: var(--mod-infield-button-stacked-border-radius-reset, var(--spectrum-infield-button-stacked-border-radius-reset))

global css .spectrum-InfieldButton--bottom .spectrum-InfieldButton-fill
	padding-block-start: calc(var(--mod-infield-button-stacked-fill-padding-inner, var(--spectrum-infield-button-stacked-fill-padding-inner)) - var(--mod-infield-button-edge-to-fill, var(--spectrum-infield-button-edge-to-fill)) - var(--mod-infield-button-border-width, var(--spectrum-infield-button-border-width)))
	padding-block-end: calc(var(--mod-infield-button-stacked-fill-padding-outer, var(--spectrum-infield-button-stacked-fill-padding-outer)) - var(--mod-infield-button-inner-edge-to-fill, var(--spectrum-infield-button-inner-edge-to-fill)) - var(--mod-infield-button-border-width, var(--spectrum-infield-button-border-width)))
	border-end-start-radius: var(--mod-infield-button-stacked-bottom-border-radius-end-start, var(--spectrum-infield-button-stacked-bottom-border-radius-end-start))
	border-start-start-radius: var(--mod-infield-button-stacked-border-radius-reset, var(--spectrum-infield-button-stacked-border-radius-reset))
	border-start-end-radius: var(--mod-infield-button-stacked-border-radius-reset, var(--spectrum-infield-button-stacked-border-radius-reset))
	border-end-end-radius: var(--mod-infield-button-stacked-bottom-border-radius-end-end, var(--mod-infield-button-border-radius, var(--spectrum-infield-button-border-radius)))
	border-block-end-width: var(--mod-infield-button-stacked-bottom-border-block-end-width, var(--mod-infield-button-border-width, var(--spectrum-infield-button-border-width)))

global css .spectrum-InfieldButton-icon
	display: initial
	flex-shrink: 0
	margin@important: 0
	color: var(--mod-infield-button-icon-color, var(--spectrum-infield-button-icon-color))

# ---- @spectrum-css/infieldbutton/dist/themes/express.css

global css .spectrum.spectrum--express
	--system-infield-button-border-width: 0
	--system-infield-button-border-color: rgb(0 0 0 / 0%)
	--system-infield-button-border-radius: var(--spectrum-corner-radius-75)
	--system-infield-button-border-radius-reset: var(--spectrum-corner-radius-75)
	--system-infield-button-stacked-top-border-radius-start-start: var(--spectrum-corner-radius-75)
	--system-infield-button-stacked-bottom-border-radius-end-start: var(--spectrum-corner-radius-75)
	--system-infield-button-background-color: var(--spectrum-gray-200)
	--system-infield-button-background-color-hover: var(--spectrum-gray-300)
	--system-infield-button-background-color-down: var(--spectrum-gray-400)
	--system-infield-button-background-color-key-focus: var(--spectrum-gray-300)
	--system-infield-button-disabled-border-color: var(--spectrum-gray-200)

# ==== Local styles of the InFieldButton tag (kept by `bun run styles`) ====
#
# Everything the InFieldButton adds to Spectrum. Spectrum's own rules are above.

global css .isn-InFieldButton
	display: inline-block

# ==== Mod hooks read by this file (generated by `bun run styles`) ====
#
# Spectrum's --mod-* custom properties are override hooks: nothing declares them, so every
# read here falls through to the --spectrum-* token behind it until an app — or the docs Mods
# panel, which sets them on the wrapper — gives one a value on the element or an ancestor.
# Declaring them here with a value of their own would shadow those overrides, so this is a
# list of what the file reads, not a declaration of it.
#
# Its own:
#   --mod-infield-button-background-color
#   --mod-infield-button-background-color-disabled
#   --mod-infield-button-background-color-down
#   --mod-infield-button-background-color-down-disabled
#   --mod-infield-button-background-color-down-quiet
#   --mod-infield-button-background-color-hover
#   --mod-infield-button-background-color-hover-disabled
#   --mod-infield-button-background-color-hover-quiet
#   --mod-infield-button-background-color-key-focus
#   --mod-infield-button-background-color-key-focus-quiet
#   --mod-infield-button-background-color-quiet
#   --mod-infield-button-background-color-quiet-disabled
#   --mod-infield-button-border-color
#   --mod-infield-button-border-color-disabled
#   --mod-infield-button-border-color-quiet-disabled
#   --mod-infield-button-border-radius
#   --mod-infield-button-border-radius-reset
#   --mod-infield-button-border-width
#   --mod-infield-button-border-width-quiet
#   --mod-infield-button-edge-to-fill
#   --mod-infield-button-fill-justify-content
#   --mod-infield-button-fill-padding
#   --mod-infield-button-height
#   --mod-infield-button-icon-color
#   --mod-infield-button-icon-color-disabled
#   --mod-infield-button-icon-color-down
#   --mod-infield-button-icon-color-down-disabled
#   --mod-infield-button-icon-color-hover
#   --mod-infield-button-icon-color-hover-disabled
#   --mod-infield-button-icon-color-key-focus
#   --mod-infield-button-icon-color-key-focus-disabled
#   --mod-infield-button-inner-edge-to-fill
#   --mod-infield-button-stacked-border-radius-reset
#   --mod-infield-button-stacked-bottom-border-block-end-width
#   --mod-infield-button-stacked-bottom-border-radius-end-end
#   --mod-infield-button-stacked-bottom-border-radius-end-start
#   --mod-infield-button-stacked-fill-padding-inline
#   --mod-infield-button-stacked-fill-padding-inner
#   --mod-infield-button-stacked-fill-padding-outer
#   --mod-infield-button-stacked-top-border-radius-start-start
#   --mod-infield-button-width
#   --mod-infield-button-width-stacked
#
# Global, for a token of the same name (see theme/tokens.styles.imba):
#   --mod-infield-border-color-quiet
