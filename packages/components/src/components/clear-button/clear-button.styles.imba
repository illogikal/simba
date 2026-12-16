# Spectrum clear button
#
# Copied from @spectrum-css/clearbutton@7.3.0 (dist/index.css, dist/themes/express.css) and converted
# to Imba css by tools/spectrum-to-imba.ts. Regenerate with `bun run styles` after
# updating the package instead of editing this part. A component's own rules go in the
# "# ==== Local styles" section at the end, if the file has one: regenerating keeps it.
#
# Copyright Adobe. Licensed under the Apache License, Version 2.0
# <http://www.apache.org/licenses/LICENSE-2.0>. Distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND.

# ---- @spectrum-css/clearbutton/dist/index.css

global css .spectrum-ClearButton.spectrum-ClearButton--staticWhite
	--spectrum-clear-button-background-color-hover: var(--spectrum-transparent-white-400)
	--spectrum-clear-button-background-color-down: var(--spectrum-transparent-white-500)
	--spectrum-clear-button-background-color-key-focus: var(--spectrum-transparent-white-400)

global css .spectrum-ClearButton
	--spectrum-clear-button-background-color: rgb(0 0 0 / 0%)
	--spectrum-clear-button-background-color-hover: rgb(0 0 0 / 0%)
	--spectrum-clear-button-background-color-down: rgb(0 0 0 / 0%)
	--spectrum-clear-button-background-color-key-focus: rgb(0 0 0 / 0%)
	--spectrum-clear-button-height: var(--spectrum-component-height-100)
	--spectrum-clear-button-width: var(--spectrum-component-height-100)
	--spectrum-clear-button-padding: var(--spectrum-in-field-button-edge-to-fill)
	--spectrum-clear-button-icon-color: var(--spectrum-neutral-content-color-default)
	--spectrum-clear-button-icon-color-hover: var(--spectrum-neutral-content-color-hover)
	--spectrum-clear-button-icon-color-down: var(--spectrum-neutral-content-color-down)
	--spectrum-clear-button-icon-color-key-focus: var(--spectrum-neutral-content-color-key-focus)
	block-size: var(--mod-clear-button-height, var(--spectrum-clear-button-height))
	inline-size: var(--mod-clear-button-width, var(--spectrum-clear-button-width))
	border-radius: 100%
	background-color: var(--mod-clear-button-background-color, rgb(0 0 0 / 0%))
	margin: 0
	padding: var(--mod-clear-button-padding, var(--spectrum-clear-button-padding))
	border: none
	color: var(--mod-clear-button-icon-color, var(--spectrum-clear-button-icon-color))

global css .spectrum-ClearButton.spectrum-ClearButton--sizeS
	--spectrum-clear-button-height: var(--spectrum-component-height-75)
	--spectrum-clear-button-width: var(--spectrum-component-height-75)

global css .spectrum-ClearButton.spectrum-ClearButton--sizeL
	--spectrum-clear-button-height: var(--spectrum-component-height-200)
	--spectrum-clear-button-width: var(--spectrum-component-height-200)

global css .spectrum-ClearButton.spectrum-ClearButton--sizeXL
	--spectrum-clear-button-height: var(--spectrum-component-height-300)
	--spectrum-clear-button-width: var(--spectrum-component-height-300)

global css .spectrum-ClearButton.spectrum-ClearButton--quiet
	--mod-clear-button-background-color: rgb(0 0 0 / 0%)
	--mod-clear-button-background-color-hover: rgb(0 0 0 / 0%)
	--mod-clear-button-background-color-down: rgb(0 0 0 / 0%)
	--mod-clear-button-background-color-key-focus: rgb(0 0 0 / 0%)

global css .spectrum-ClearButton.spectrum-ClearButton--staticWhite
	--mod-clear-button-icon-color: var(--spectrum-white)
	--mod-clear-button-icon-color-hover: var(--spectrum-white)
	--mod-clear-button-icon-color-down: var(--spectrum-white)
	--mod-clear-button-icon-color-key-focus: var(--spectrum-white)
	--mod-clear-button-icon-color-disabled: var(--spectrum-disabled-static-white-content-color)
	--mod-clear-button-background-color: rgb(0 0 0 / 0%)

global css .spectrum-ClearButton.is-disabled, .spectrum-ClearButton@disabled
	--mod-clear-button-icon-color: var(--mod-clear-button-icon-color-disabled, var(--spectrum-disabled-content-color))
	--mod-clear-button-icon-color-hover: var(--spectrum-disabled-content-color)
	--mod-clear-button-icon-color-down: var(--spectrum-disabled-content-color)
	--mod-clear-button-background-color: var(--mod-clear-button-background-color-disabled, rgb(0 0 0 / 0%))

global css .spectrum-ClearButton@not(@disabled)
	cursor: pointer

global css .spectrum-ClearButton > .spectrum-Icon
	margin-block: 0
	margin-inline: auto

global css @media(hover: hover)
	.spectrum-ClearButton@not(@disabled)@hover
		color: var(--highcontrast-clear-button-icon-color-hover, var(--mod-clear-button-icon-color-hover, var(--spectrum-clear-button-icon-color-hover)))
	.spectrum-ClearButton@not(@disabled)@hover .spectrum-ClearButton-fill
		background-color: var(--mod-clear-button-background-color-hover, var(--spectrum-clear-button-background-color-hover))

global css .spectrum-ClearButton@not(@disabled)@active
	color: var(--mod-clear-button-icon-color-down, var(--spectrum-clear-button-icon-color-down))

global css .spectrum-ClearButton@not(@disabled)@active .spectrum-ClearButton-fill
	background-color: var(--mod-clear-button-background-color-down, var(--spectrum-clear-button-background-color-down))

global css .spectrum-ClearButton@not(@disabled)@focus-visible, .spectrum-ClearButton@not(@disabled)@focus-within
	color: var(--mod-clear-button-icon-color-key-focus, var(--spectrum-clear-button-icon-color-key-focus))

global css .spectrum-ClearButton@not(@disabled)@focus-visible .spectrum-ClearButton-fill, .spectrum-ClearButton@not(@disabled)@focus-within .spectrum-ClearButton-fill
	background-color: var(--mod-clear-button-background-color-key-focus, var(--spectrum-clear-button-background-color-key-focus))

global css .spectrum-ClearButton-icon
	color: inherit

global css .spectrum-ClearButton-fill
	background-color: var(--mod-clear-button-background-color, var(--spectrum-clear-button-background-color))
	inline-size: 100%
	block-size: 100%
	border-radius: 100%
	display: flex
	align-items: center
	justify-content: center

global css .spectrum-ClearButton--overBackground@focus-visible, .spectrum-ClearButton--staticWhite@focus-visible
	outline: none

global css @media(forced-colors: active)
	.spectrum-ClearButton@not(@disabled)
		--highcontrast-clear-button-icon-color-hover: Highlight

# ---- @spectrum-css/clearbutton/dist/themes/express.css

global css .spectrum.spectrum--express
	--system-clear-button-background-color: var(--spectrum-gray-200)
	--system-clear-button-background-color-hover: var(--spectrum-gray-300)
	--system-clear-button-background-color-down: var(--spectrum-gray-400)
	--system-clear-button-background-color-key-focus: var(--spectrum-gray-300)
	--system-clear-button-static-white-background-color-hover: var(--spectrum-transparent-white-300)
	--system-clear-button-static-white-background-color-down: var(--spectrum-transparent-white-400)
	--system-clear-button-static-white-background-color-key-focus: var(--spectrum-transparent-white-300)

# ==== Local styles of the ClearButton tag (kept by `bun run styles`) ====
#
# Everything the ClearButton adds to Spectrum. Spectrum's own rules are above.

global css .isn-ClearButton
	display: inline-block

# Spectrum colours the cross and leaves its drawing to whoever builds it, as it does for the
# close button — including its size, so a button that grew with `size` kept a cross that did
# not, and the four sizes looked like one. The cross follows the button, at the sizes
# Spectrum's own UI icons come in.
global css .isn-ClearButton .spectrum-ClearButton-icon
	inline-size: 10px
	block-size: 10px

global css .isn-ClearButton .spectrum-ClearButton--sizeS .spectrum-ClearButton-icon
	inline-size: 8px
	block-size: 8px

global css .isn-ClearButton .spectrum-ClearButton--sizeL .spectrum-ClearButton-icon
	inline-size: 12px
	block-size: 12px

global css .isn-ClearButton .spectrum-ClearButton--sizeXL .spectrum-ClearButton-icon
	inline-size: 14px
	block-size: 14px

# The fill is the round background the cross sits in; Spectrum draws it only in some variants,
# so it centres the icon here whatever the variant.
global css .isn-ClearButton .spectrum-ClearButton-fill
	display: flex
	align-items: center
	justify-content: center
	inline-size: 100%
	block-size: 100%

global css .isn-ClearButton .spectrum-ClearButton@disabled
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
#   --mod-clear-button-background-color
#   --mod-clear-button-background-color-disabled
#   --mod-clear-button-background-color-down
#   --mod-clear-button-background-color-hover
#   --mod-clear-button-background-color-key-focus
#   --mod-clear-button-height
#   --mod-clear-button-icon-color
#   --mod-clear-button-icon-color-disabled
#   --mod-clear-button-icon-color-down
#   --mod-clear-button-icon-color-hover
#   --mod-clear-button-icon-color-key-focus
#   --mod-clear-button-padding
#   --mod-clear-button-width
