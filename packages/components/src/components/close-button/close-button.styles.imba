# Spectrum close button
#
# Copied from @spectrum-css/closebutton@6.2.0 (dist/index.css, dist/themes/express.css) and converted
# to Imba css by tools/spectrum-to-imba.ts. Regenerate with `bun run styles` after
# updating the package instead of editing this part. A component's own rules go in the
# "# ==== Local styles" section at the end, if the file has one: regenerating keeps it.
#
# Copyright Adobe. Licensed under the Apache License, Version 2.0
# <http://www.apache.org/licenses/LICENSE-2.0>. Distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND.

# ---- @spectrum-css/closebutton/dist/index.css

global css .spectrum-CloseButton.spectrum-CloseButton--staticBlack
	--spectrum-closebutton-static-background-color-hover: var(--spectrum-transparent-black-400)
	--spectrum-closebutton-static-background-color-down: var(--spectrum-transparent-black-500)
	--spectrum-closebutton-static-background-color-focus: var(--spectrum-transparent-black-400)

global css .spectrum-CloseButton.spectrum-CloseButton--staticWhite
	--spectrum-closebutton-static-background-color-hover: var(--spectrum-transparent-white-400)
	--spectrum-closebutton-static-background-color-down: var(--spectrum-transparent-white-500)
	--spectrum-closebutton-static-background-color-focus: var(--spectrum-transparent-white-400)

global css .spectrum-CloseButton
	--spectrum-closebutton-background-color-default: rgb(0 0 0 / 0%)
	--spectrum-closebutton-background-color-hover: var(--spectrum-gray-100)
	--spectrum-closebutton-background-color-down: var(--spectrum-gray-200)
	--spectrum-closebutton-background-color-focus: var(--spectrum-gray-100)
	cursor: pointer
	-webkit-user-select: none
	user-select: none
	overflow: visible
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

global css .spectrum-CloseButton::-moz-focus-inner
	border-style: none
	padding: 0

global css .spectrum-CloseButton@focus
	outline: none

global css .spectrum-CloseButton.is-disabled, .spectrum-CloseButton@disabled
	cursor: default

global css a.spectrum-CloseButton
	-webkit-user-select: none
	user-select: none
	-webkit-appearance: none

global css @media(forced-colors: active)
	.spectrum-CloseButton
		--highcontrast-closebutton-icon-color-disabled: GrayText
		--highcontrast-closebutton-icon-color-down: Highlight
		--highcontrast-closebutton-icon-color-hover: Highlight
		--highcontrast-closebutton-icon-color-focus: Highlight
		--highcontrast-closebutton-background-color-default: ButtonFace
		--highcontrast-closebutton-focus-indicator-color: ButtonText
	.spectrum-CloseButton@focus-visible@after
		forced-color-adjust: none
		margin: var(--mod-closebutton-focus-indicator-gap, var(--spectrum-closebutton-focus-indicator-gap))
		transition-property: opacity, margin
		transition-duration: var(--mod-closebutton-animation-duration, var(--spectrum-closebutton-animation-duration)), var(--mod-closebutton-animation-duraction, var(--spectrum-closebutton-animation-duration))
		transition-timing-function: ease-out, ease-out
		transition-delay: 0s, 0s
	.spectrum-CloseButton--staticBlack
		--highcontrast-closebutton-static-background-color-default: ButtonFace
		--highcontrast-closebutton-icon-color-default: Highlight
		--highcontrast-closebutton-icon-color-disabled: GrayText
	.spectrum-CloseButton--staticWhite
		--highcontrast-closebutton-static-background-color-default: ButtonFace
		--highcontrast-closebutton-icon-color-default: Highlight
		--highcontrast-closebutton-icon-color-disabled: Highlight

global css .spectrum-CloseButton
	--spectrum-closebutton-icon-color-default: var(--spectrum-neutral-content-color-default)
	--spectrum-closebutton-icon-color-hover: var(--spectrum-neutral-content-color-hover)
	--spectrum-closebutton-icon-color-down: var(--spectrum-neutral-content-color-down)
	--spectrum-closebutton-icon-color-focus: var(--spectrum-neutral-content-color-key-focus)
	--spectrum-closebutton-icon-color-disabled: var(--spectrum-disabled-content-color)
	--spectrum-closebutton-focus-indicator-thickness: var(--spectrum-focus-indicator-thickness)
	--spectrum-closebutton-focus-indicator-gap: var(--spectrum-focus-indicator-gap)
	--spectrum-closebutton-focus-indicator-color: var(--spectrum-focus-indicator-color)
	--spectrum-closebutton-animation-duration: var(--spectrum-animation-duration-100)
	block-size: var(--mod-closebutton-height, var(--spectrum-closebutton-size))
	inline-size: var(--mod-closebutton-width, var(--mod-closebutton-height, var(--spectrum-closebutton-size)))
	position: relative
	color: inherit
	border-color: rgb(0 0 0 / 0%)
	border-radius: var(--mod-closebutton-border-radius, var(--spectrum-closebutton-border-radius))
	border-width: 0
	justify-content: center
	align-items: center
	flex-direction: row
	display: inline-flex
	padding: 0
	transition-property: border-color
	transition-duration: var(--mod-closebutton-animation-duration, var(--spectrum-closebutton-animation-duration))
	transition-timing-function: ease-in-out
	transition-delay: 0s
	margin-inline: var(--mod-closebutton-margin-inline)
	margin-block-start: var(--mod-closebutton-margin-top)
	align-self: var(--mod-closebutton-align-self)

global css .spectrum-CloseButton.spectrum-CloseButton--sizeS
	--spectrum-closebutton-size: var(--spectrum-component-height-75)
	--spectrum-closebutton-border-radius: var(--spectrum-component-height-75)

global css .spectrum-CloseButton, .spectrum-CloseButton.spectrum-CloseButton--sizeM
	--spectrum-closebutton-size: var(--spectrum-component-height-100)
	--spectrum-closebutton-border-radius: var(--spectrum-component-height-100)

global css .spectrum-CloseButton.spectrum-CloseButton--sizeL
	--spectrum-closebutton-size: var(--spectrum-component-height-200)
	--spectrum-closebutton-border-radius: var(--spectrum-component-height-200)

global css .spectrum-CloseButton.spectrum-CloseButton--sizeXL
	--spectrum-closebutton-size: var(--spectrum-component-height-300)
	--spectrum-closebutton-border-radius: var(--spectrum-component-height-300)

global css .spectrum-CloseButton.spectrum-CloseButton--staticWhite
	--spectrum-closebutton-static-background-color-default: rgb(0 0 0 / 0%)
	--spectrum-closebutton-icon-color-default: var(--spectrum-white)
	--spectrum-closebutton-icon-color-disabled: var(--spectrum-disabled-static-white-content-color)
	--spectrum-closebutton-focus-indicator-color: var(--spectrum-static-white-focus-indicator-color)

global css .spectrum-CloseButton.spectrum-CloseButton--staticBlack
	--spectrum-closebutton-static-background-color-default: rgb(0 0 0 / 0%)
	--spectrum-closebutton-icon-color-default: var(--spectrum-black)
	--spectrum-closebutton-icon-color-disabled: var(--spectrum-disabled-static-black-content-color)
	--spectrum-closebutton-focus-indicator-color: var(--spectrum-static-black-focus-indicator-color)

global css .spectrum-CloseButton@after
	pointer-events: none
	content: ""
	position: absolute
	inset-inline-start: 0
	inset-inline-end: 0
	inset-block-end: 0
	inset-block-start: 0
	margin: calc(var(--mod-closebutton-focus-indicator-gap, var(--spectrum-closebutton-focus-indicator-gap)) * -1)
	border-radius: calc(var(--mod-closebutton-size, var(--spectrum-closebutton-size)) + var(--mod-closebutton-focus-indicator-gap, var(--spectrum-closebutton-focus-indicator-gap)))
	transition-property: box-shadow
	transition-duration: var(--mod-closebutton-animation-duration, var(--spectrum-closebutton-animation-duration))
	transition-timing-function: ease-in-out
	transition-delay: 0s

global css .spectrum-CloseButton@focus-visible
	box-shadow: none
	outline: none

global css .spectrum-CloseButton@focus-visible@after
	box-shadow: 0 0 0 var(--mod-closebutton-focus-indicator-thickness, var(--spectrum-closebutton-focus-indicator-thickness)) var(--highcontrast-closebutton-focus-indicator-color, var(--mod-closebutton-focus-indicator-color, var(--spectrum-closebutton-focus-indicator-color)))

global css .spectrum-CloseButton@not(@disabled)
	background-color: var(--highcontrast-closebutton-background-color-default, var(--mod-closebutton-background-color-default, var(--spectrum-closebutton-background-color-default)))

global css .spectrum-CloseButton@not(@disabled)@active
	background-color: var(--mod-closebutton-background-color-down, var(--spectrum-closebutton-background-color-down))

global css .spectrum-CloseButton@not(@disabled)@active .spectrum-CloseButton-UIIcon
	color: var(--highcontrast-closebutton-icon-color-down, var(--mod-closebutton-icon-color-down, var(--spectrum-closebutton-icon-color-down)))

global css .spectrum-CloseButton.is-keyboardFocused@not(@disabled), .spectrum-CloseButton@not(@disabled)@focus-visible
	background-color: var(--mod-closebutton-background-color-focus, var(--spectrum-closebutton-background-color-focus))

global css .spectrum-CloseButton.is-keyboardFocused@not(@disabled) .spectrum-CloseButton-UIIcon, .spectrum-CloseButton@not(@disabled)@focus-visible .spectrum-CloseButton-UIIcon
	color: var(--highcontrast-closebutton-icon-color-focus, var(--mod-closebutton-icon-color-focus, var(--spectrum-closebutton-icon-color-focus)))

global css .spectrum-CloseButton@not(@disabled) .spectrum-CloseButton-UIIcon
	color: var(--mod-closebutton-icon-color-default, var(--spectrum-closebutton-icon-color-default))

global css .spectrum-CloseButton.is-focused@not(@disabled) .spectrum-CloseButton-UIIcon, .spectrum-CloseButton@not(@disabled)@focus .spectrum-CloseButton-UIIcon
	color: var(--highcontrast-closebutton-icon-color-focus, var(--mod-closebutton-icon-color-focus, var(--spectrum-closebutton-icon-color-focus)))

global css .spectrum-CloseButton@disabled
	background-color: var(--mod-closebutton-background-color-default, var(--spectrum-closebutton-background-color-default))

global css .spectrum-CloseButton@disabled .spectrum-CloseButton-UIIcon
	color: var(--highcontrast-closebutton-icon-color-disabled, var(--mod-closebutton-icon-color-disabled, var(--spectrum-closebutton-icon-color-disabled)))

global css .spectrum-CloseButton--staticBlack@not(@disabled), .spectrum-CloseButton--staticWhite@not(@disabled)
	background-color: var(--highcontrast-closebutton-static-background-color-default, var(--mod-closebutton-static-background-color-default, var(--spectrum-closebutton-static-background-color-default)))

global css @media(hover: hover)
	.spectrum-CloseButton@not(@disabled)@hover
		background-color: var(--mod-closebutton-background-color-hover, var(--spectrum-closebutton-background-color-hover))
	.spectrum-CloseButton@not(@disabled)@hover .spectrum-CloseButton-UIIcon
		color: var(--highcontrast-closebutton-icon-color-hover, var(--mod-closebutton-icon-color-hover, var(--spectrum-closebutton-icon-color-hover)))
	.spectrum-CloseButton--staticBlack@not(@disabled)@hover, .spectrum-CloseButton--staticWhite@not(@disabled)@hover
		background-color: var(--mod-closebutton-static-background-color-hover, var(--spectrum-closebutton-static-background-color-hover))
	.spectrum-CloseButton--staticBlack@not(@disabled)@hover .spectrum-CloseButton-UIIcon, .spectrum-CloseButton--staticWhite@not(@disabled)@hover .spectrum-CloseButton-UIIcon
		color: var(--highcontrast-closebutton-icon-color-default, var(--mod-closebutton-icon-color-default, var(--spectrum-closebutton-icon-color-default)))

global css .spectrum-CloseButton--staticBlack@not(@disabled)@active, .spectrum-CloseButton--staticWhite@not(@disabled)@active
	background-color: var(--mod-closebutton-static-background-color-down, var(--spectrum-closebutton-static-background-color-down))

global css .spectrum-CloseButton--staticBlack@not(@disabled)@active .spectrum-CloseButton-UIIcon, .spectrum-CloseButton--staticWhite@not(@disabled)@active .spectrum-CloseButton-UIIcon
	color: var(--highcontrast-closebutton-icon-color-default, var(--mod-closebutton-icon-color-default, var(--spectrum-closebutton-icon-color-default)))

global css .spectrum-CloseButton--staticBlack.is-keyboardFocused@not(@disabled), .spectrum-CloseButton--staticBlack@not(@disabled)@focus-visible, .spectrum-CloseButton--staticWhite.is-keyboardFocused@not(@disabled), .spectrum-CloseButton--staticWhite@not(@disabled)@focus-visible
	background-color: var(--mod-closebutton-static-background-color-focus, var(--spectrum-closebutton-static-background-color-focus))

global css .spectrum-CloseButton--staticBlack.is-focused@not(@disabled) .spectrum-CloseButton-UIIcon, .spectrum-CloseButton--staticBlack.is-keyboardFocused@not(@disabled) .spectrum-CloseButton-UIIcon, .spectrum-CloseButton--staticBlack@not(@disabled)@focus .spectrum-CloseButton-UIIcon, .spectrum-CloseButton--staticBlack@not(@disabled)@focus-visible .spectrum-CloseButton-UIIcon, .spectrum-CloseButton--staticWhite.is-focused@not(@disabled) .spectrum-CloseButton-UIIcon, .spectrum-CloseButton--staticWhite.is-keyboardFocused@not(@disabled) .spectrum-CloseButton-UIIcon, .spectrum-CloseButton--staticWhite@not(@disabled)@focus .spectrum-CloseButton-UIIcon, .spectrum-CloseButton--staticWhite@not(@disabled)@focus-visible .spectrum-CloseButton-UIIcon
	color: var(--highcontrast-closebutton-icon-color-default, var(--mod-closebutton-icon-color-default, var(--spectrum-closebutton-icon-color-default)))

global css .spectrum-CloseButton--staticBlack@not(@disabled) .spectrum-CloseButton-UIIcon, .spectrum-CloseButton--staticWhite@not(@disabled) .spectrum-CloseButton-UIIcon
	color: var(--mod-closebutton-icon-color-default, var(--spectrum-closebutton-icon-color-default))

global css .spectrum-CloseButton--staticBlack@disabled .spectrum-CloseButton-UIIcon, .spectrum-CloseButton--staticWhite@disabled .spectrum-CloseButton-UIIcon
	color: var(--mod-closebutton-icon-color-disabled, var(--spectrum-closebutton-icon-color-disabled))

global css .spectrum-CloseButton-UIIcon
	margin: 0

# ---- @spectrum-css/closebutton/dist/themes/express.css

global css .spectrum.spectrum--express
	--system-close-button-background-color-default: rgb(0 0 0 / 0%)
	--system-close-button-background-color-hover: var(--spectrum-gray-300)
	--system-close-button-background-color-down: var(--spectrum-gray-400)
	--system-close-button-background-color-focus: var(--spectrum-gray-300)
	--system-close-button-static-white-static-background-color-hover: var(--spectrum-transparent-white-300)
	--system-close-button-static-white-static-background-color-down: var(--spectrum-transparent-white-400)
	--system-close-button-static-white-static-background-color-focus: var(--spectrum-transparent-white-300)
	--system-close-button-static-black-static-background-color-hover: var(--spectrum-transparent-black-300)
	--system-close-button-static-black-static-background-color-down: var(--spectrum-transparent-black-400)
	--system-close-button-static-black-static-background-color-focus: var(--spectrum-transparent-black-300)

# ==== Local styles of the CloseButton tag (kept by `bun run styles`) ====
#
# Everything the CloseButton adds to Spectrum. Spectrum's own rules are above.

# The wrapper is inline-flex, not inline-block: an inline box would add a baseline gap under
# the button, which shows up as a one-pixel shift when a close button sits next to text.
global css .isn-CloseButton
	display: inline-flex

# ==== Mod hooks read by this file (generated by `bun run styles`) ====
#
# Spectrum's --mod-* custom properties are override hooks: nothing declares them, so every
# read here falls through to the --spectrum-* token behind it until an app — or the docs Mods
# panel, which sets them on the wrapper — gives one a value on the element or an ancestor.
# Declaring them here with a value of their own would shadow those overrides, so this is a
# list of what the file reads, not a declaration of it.
#
# Its own:
#   --mod-closebutton-align-self
#   --mod-closebutton-animation-duraction
#   --mod-closebutton-animation-duration
#   --mod-closebutton-background-color-default
#   --mod-closebutton-background-color-down
#   --mod-closebutton-background-color-focus
#   --mod-closebutton-background-color-hover
#   --mod-closebutton-border-radius
#   --mod-closebutton-focus-indicator-color
#   --mod-closebutton-focus-indicator-gap
#   --mod-closebutton-focus-indicator-thickness
#   --mod-closebutton-height
#   --mod-closebutton-icon-color-default
#   --mod-closebutton-icon-color-disabled
#   --mod-closebutton-icon-color-down
#   --mod-closebutton-icon-color-focus
#   --mod-closebutton-icon-color-hover
#   --mod-closebutton-margin-inline
#   --mod-closebutton-margin-top
#   --mod-closebutton-size
#   --mod-closebutton-static-background-color-default
#   --mod-closebutton-static-background-color-down
#   --mod-closebutton-static-background-color-focus
#   --mod-closebutton-static-background-color-hover
#   --mod-closebutton-width
#
# Another component's, read through this one:
#   --mod-button-animation-duration
#   --mod-button-font-family
#   --mod-button-line-height
#
# Global, for a token of the same name (see theme/tokens.styles.imba):
#   --mod-animation-duration-100
#   --mod-line-height-100
#   --mod-sans-font-family-stack
