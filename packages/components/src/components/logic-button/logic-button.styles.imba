# Spectrum logic button
#
# Copied from @spectrum-css/logicbutton@6.2.0 (dist/index.css, dist/themes/express.css) and converted
# to Imba css by tools/spectrum-to-imba.ts. Regenerate with `bun run styles` after
# updating the package instead of editing this part. A component's own rules go in the
# "# ==== Local styles" section at the end, if the file has one: regenerating keeps it.
#
# Copyright Adobe. Licensed under the Apache License, Version 2.0
# <http://www.apache.org/licenses/LICENSE-2.0>. Distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND.

# ---- @spectrum-css/logicbutton/dist/index.css

global css .spectrum-LogicButton
	--spectrum-logic-button-and-background-color-disabled: var(--spectrum-gray-100)
	--spectrum-logic-button-and-border-color-disabled: var(--spectrum-gray-100)
	--spectrum-logic-button-and-background-color-hover-disabled: var(--spectrum-gray-100)
	--spectrum-logic-button-and-border-color-hover-disabled: var(--spectrum-gray-100)
	--spectrum-logic-button-or-background-color-disabled: var(--spectrum-gray-100)
	--spectrum-logic-button-or-border-color-disabled: var(--spectrum-gray-100)
	--spectrum-logic-button-or-background-color-hover-disabled: var(--spectrum-gray-100)
	--spectrum-logic-button-or-border-color-hover-disabled: var(--spectrum-gray-100)
	cursor: pointer
	-webkit-user-select: none
	user-select: none
	position: relative
	overflow: visible
	display: inline-flex
	align-items: center
	justify-content: center
	box-sizing: border-box
	margin: 0
	font-family: var(--mod-button-font-family, var(--mod-sans-font-family-stack, var(--spectrum-sans-font-family-stack)))
	-webkit-font-smoothing: antialiased
	-moz-osx-font-smoothing: grayscale
	line-height: var(--mod-button-line-height, var(--mod-line-height-100, var(--spectrum-line-height-100)))
	-webkit-text-decoration: none
	text-decoration: none
	text-transform: none
	vertical-align: top
	-webkit-appearance: button
	border-style: solid
	transition-property: background, border-color, color, box-shadow
	transition-duration: var(--mod-button-animation-duration, var(--mod-animation-duration-100, var(--spectrum-animation-duration-100))), var(--mod-button-animation-duration, var(--mod-animation-duration-100, var(--spectrum-animation-duration-100))), var(--mod-button-animation-duration, var(--mod-animation-duration-100, var(--spectrum-animation-duration-100))), var(--mod-button-animation-duration, var(--mod-animation-duration-100, var(--spectrum-animation-duration-100)))
	transition-timing-function: ease-out, ease-out, ease-out, ease-out
	transition-delay: 0s, 0s, 0s, 0s

global css .spectrum-LogicButton::-moz-focus-inner
	border-style: none
	padding: 0

global css .spectrum-LogicButton@focus
	outline: none

global css .spectrum-LogicButton.is-disabled, .spectrum-LogicButton@disabled
	cursor: default

global css .spectrum-LogicButton@after
	content: ""
	position: absolute
	inset-block-start: 0
	inset-block-end: 0
	inset-inline-start: 0
	inset-inline-end: 0
	display: block
	margin: calc(var(--mod-button-focus-indicator-gap, var(--spectrum-focus-indicator-gap)) * -1)
	transition-property: opacity, margin
	transition-duration: var(--mod-button-animation-duration, var(--mod-button-animation-duration, var(--spectrum-animation-duration-100))), var(--mod-button-animation-duration, var(--mod-button-animation-duration, var(--spectrum-animation-duration-100)))
	transition-timing-function: ease-out, ease-out
	transition-delay: 0s, 0s

global css .spectrum-LogicButton@focus-visible@after
	margin: calc(var(--mod-focus-indicator-gap, var(--spectrum-focus-indicator-gap)) * -2)

global css .spectrum-LogicButton
	--spectrum-logic-button-border-radius: var(--spectrum-corner-radius-100)
	--spectrum-logic-button-and-text-color: var(--spectrum-white)
	--spectrum-logic-button-and-background-color-hover: var(--spectrum-blue-1100)
	--spectrum-logic-button-and-border-color-hover: var(--spectrum-blue-1100)
	--spectrum-logic-button-or-text-color: var(--spectrum-white)
	--spectrum-logic-button-text-color-disabled: var(--spectrum-gray-500)
	block-size: var(--mod-logic-button-height, 24px)
	padding: var(--mod-logic-button-padding, var(--spectrum-component-edge-to-text-50))
	border-width: var(--mod-logic-button-border-width, var(--spectrum-border-width-200))
	border-radius: var(--mod-logic-button-border-radius, var(--spectrum-logic-button-border-radius))
	font-size: var(--mod-logic-button-font-size, var(--spectrum-font-size-100))
	font-weight: var(--mod-logic-button-font-weight, var(--spectrum-bold-font-weight))
	line-height: 0

global css .spectrum-LogicButton@after
	border-radius: calc(var(--mod-logic-button-border-radius, var(--spectrum-logic-button-border-radius)) + var(--mod-logic-button-focus-indicator-gap, var(--spectrum-focus-indicator-gap)))

global css .spectrum-LogicButton@focus-visible
	outline: none

global css .spectrum-LogicButton@focus-visible@after
	box-shadow: 0 0 0 var(--mod-logic-button-focus-indicator-width, var(--spectrum-focus-indicator-thickness)) var(--highcontrast-logic-button-focus-indicator-color, var(--mod-logic-button-focus-indicator-color, var(--spectrum-focus-indicator-color)))

global css .spectrum-LogicButton.is-disabled, .spectrum-LogicButton@disabled
	--mod-logic-button-and-background-color: var(--mod-logic-button-and-background-color-disabled, var(--spectrum-logic-button-and-background-color-disabled))
	--mod-logic-button-and-border-color: var(--mod-logic-button-and-border-color-disabled, var(--spectrum-logic-button-and-border-color-disabled))
	--mod-logic-button-and-text-color: var(--mod-logic-button-and-text-color-disabled, var(--spectrum-logic-button-text-color-disabled))
	--mod-logic-button-and-background-color-hover: var(--mod-logic-button-and-background-color-hover-disabled, var(--spectrum-logic-button-and-background-color-hover-disabled))
	--mod-logic-button-and-border-color-hover: var(--mod-logic-button-and-border-color-hover-disabled, var(--spectrum-logic-button-and-border-color-hover-disabled))
	--mod-logic-button-or-background-color: var(--mod-logic-button-or-background-color-disabled, var(--spectrum-logic-button-or-background-color-disabled))
	--mod-logic-button-or-border-color: var(--mod-logic-button-or-border-color-disabled, var(--spectrum-logic-button-or-border-color-disabled))
	--mod-logic-button-or-text-color: var(--mod-logic-button-or-text-color-disabled, var(--spectrum-logic-button-text-color-disabled))
	--mod-logic-button-or-background-color-hover: var(--mod-logic-button-or-background-color-hover-disabled, var(--spectrum-logic-button-or-background-color-hover-disabled))
	--mod-logic-button-or-border-color-hover: var(--mod-logic-button-or-border-color-hover-disabled, var(--spectrum-logic-button-or-border-color-hover-disabled))

global css .spectrum-LogicButton--and
	background-color: var(--highcontrast-logic-button-and-background-color, var(--mod-logic-button-and-background-color, var(--spectrum-logic-button-and-background-color)))
	border-color: var(--highcontrast-logic-button-and-border-color, var(--mod-logic-button-and-border-color, var(--spectrum-logic-button-and-border-color)))
	color: var(--highcontrast-logic-button-and-text-color, var(--mod-logic-button-and-text-color, var(--spectrum-logic-button-and-text-color)))

global css .spectrum-LogicButton--or
	background-color: var(--highcontrast-logic-button-or-background-color, var(--mod-logic-button-or-background-color, var(--spectrum-logic-button-or-background-color)))
	border-color: var(--highcontrast-logic-button-or-border-color, var(--mod-logic-button-or-border-color, var(--spectrum-logic-button-or-border-color)))
	color: var(--highcontrast-logic-button-or-text-color, var(--mod-logic-button-or-text-color, var(--spectrum-logic-button-or-text-color)))

global css @media(hover: hover)
	.spectrum-LogicButton--and@hover@not([disabled])
		background-color: var(--highcontrast-logic-button-and-background-color-hover, var(--mod-logic-button-and-background-color-hover, var(--spectrum-logic-button-and-background-color-hover)))
		border-color: var(--highcontrast-logic-button-and-border-color-hover, var(--mod-logic-button-and-border-color-hover, var(--spectrum-logic-button-and-border-color-hover)))
	.spectrum-LogicButton--or@hover@not([disabled])
		background-color: var(--highcontrast-logic-button-or-background-color-hover, var(--mod-logic-button-or-background-color-hover, var(--spectrum-logic-button-or-background-color-hover)))
		border-color: var(--highcontrast-logic-button-or-border-color-hover, var(--mod-logic-button-or-border-color-hover, var(--spectrum-logic-button-or-border-color-hover)))

global css @media(forced-colors: active)
	.spectrum-LogicButton@after
		--highcontrast-logic-button-focus-indicator-color: Highlight
		forced-color-adjust: none
	.spectrum-LogicButton
		--highcontrast-logic-button-and-background-color: ButtonFace
		--highcontrast-logic-button-and-background-color-hover: ButtonFace
		--highcontrast-logic-button-and-border-color: ButtonText
		--highcontrast-logic-button-and-border-color-hover: Highlight
		--highcontrast-logic-button-and-text-color: ButtonText
		--highcontrast-logic-button-or-background-color: ButtonFace
		--highcontrast-logic-button-or-background-color-hover: ButtonFace
		--highcontrast-logic-button-or-border-color: ButtonText
		--highcontrast-logic-button-or-border-color-hover: Highlight
		--highcontrast-logic-button-or-text-color: ButtonText
		forced-color-adjust: none
	.spectrum-LogicButton.is-disabled, .spectrum-LogicButton@disabled
		--highcontrast-logic-button-and-background-color: ButtonFace
		--highcontrast-logic-button-and-border-color: GrayText
		--highcontrast-logic-button-and-text-color: GrayText
		--highcontrast-logic-button-or-background-color: ButtonFace
		--highcontrast-logic-button-or-border-color: GrayText
		--highcontrast-logic-button-or-text-color: GrayText

# ---- @spectrum-css/logicbutton/dist/themes/express.css

global css .spectrum.spectrum--express
	--system-logic-button-and-background-color-disabled: var(--spectrum-gray-200)
	--system-logic-button-and-border-color-disabled: var(--spectrum-gray-200)
	--system-logic-button-and-background-color-hover-disabled: var(--spectrum-gray-200)
	--system-logic-button-and-border-color-hover-disabled: var(--spectrum-gray-200)
	--system-logic-button-or-background-color-disabled: var(--spectrum-gray-200)
	--system-logic-button-or-border-color-disabled: var(--spectrum-gray-200)
	--system-logic-button-or-background-color-hover-disabled: var(--spectrum-gray-200)
	--system-logic-button-or-border-color-hover-disabled: var(--spectrum-gray-200)

# ==== Local styles of the LogicButton tag (kept by `bun run styles`) ====
#
# Everything the LogicButton adds to Spectrum. Spectrum's own rules are above.

global css .isn-LogicButton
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
#   --mod-logic-button-and-background-color
#   --mod-logic-button-and-background-color-disabled
#   --mod-logic-button-and-background-color-hover
#   --mod-logic-button-and-background-color-hover-disabled
#   --mod-logic-button-and-border-color
#   --mod-logic-button-and-border-color-disabled
#   --mod-logic-button-and-border-color-hover
#   --mod-logic-button-and-border-color-hover-disabled
#   --mod-logic-button-and-text-color
#   --mod-logic-button-and-text-color-disabled
#   --mod-logic-button-border-radius
#   --mod-logic-button-border-width
#   --mod-logic-button-focus-indicator-color
#   --mod-logic-button-focus-indicator-gap
#   --mod-logic-button-focus-indicator-width
#   --mod-logic-button-font-size
#   --mod-logic-button-font-weight
#   --mod-logic-button-height
#   --mod-logic-button-or-background-color
#   --mod-logic-button-or-background-color-disabled
#   --mod-logic-button-or-background-color-hover
#   --mod-logic-button-or-background-color-hover-disabled
#   --mod-logic-button-or-border-color
#   --mod-logic-button-or-border-color-disabled
#   --mod-logic-button-or-border-color-hover
#   --mod-logic-button-or-border-color-hover-disabled
#   --mod-logic-button-or-text-color
#   --mod-logic-button-or-text-color-disabled
#   --mod-logic-button-padding
#
# Another component's, read through this one:
#   --mod-button-animation-duration
#   --mod-button-focus-indicator-gap
#   --mod-button-font-family
#   --mod-button-line-height
#
# Global, for a token of the same name (see theme/tokens.styles.imba):
#   --mod-animation-duration-100
#   --mod-focus-indicator-gap
#   --mod-line-height-100
#   --mod-sans-font-family-stack
