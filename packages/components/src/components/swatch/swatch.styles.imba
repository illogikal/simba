# Spectrum swatch
#
# Every rule this component is drawn with. It started as @spectrum-css/swatch, converted to
# Imba css by tools/spectrum-to-imba.ts, and is now the component's own: the package is no
# longer read and `bun run styles` no longer rewrites this file. Edit it here.
#
# Copyright Adobe. Licensed under the Apache License, Version 2.0
# <http://www.apache.org/licenses/LICENSE-2.0>. Distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND.

# ---- @spectrum-css/swatch/dist/index.css

global css .spectrum-Swatch
	--spectrum-swatch-border-color: rgb(var(--spectrum-gray-1000-rgb), var(--spectrum-swatch-border-color-opacity))
	--spectrum-swatch-inner-border-color-selected: var(--spectrum-gray-25)
	--spectrum-swatch-border-radius: var(--spectrum-corner-radius-75)

global css @media(forced-colors: active)
	.spectrum-Swatch
		--highcontrast-swatch-disabled-icon-color: GrayText
		--highcontrast-swatch-focus-indicator-color: ButtonText
		--highcontrast-swatch-background-color-selected: Background
		--highcontrast-swatch-border-color-selected: Highlight
		--highcontrast-swatch-border-color: ButtonText
		--highcontrast-swatch-fill-foreground-color: ButtonText
	.spectrum-Swatch .spectrum-Swatch-fill
		forced-color-adjust: none
	.spectrum-Swatch.is-disabled, .spectrum-Swatch[disabled]
		--highcontrast-swatch-border-color: GrayText

global css .spectrum-Swatch, .spectrum-Swatch--sizeS
	--spectrum-swatch-size: var(--spectrum-swatch-size-small)
	--spectrum-swatch-disabled-icon-size: var(--spectrum-workflow-icon-size-75)
	--spectrum-swatch-slash-thickness: var(--spectrum-swatch-slash-thickness-small)

global css .spectrum-Swatch--sizeXS
	--spectrum-swatch-size: var(--spectrum-swatch-size-extra-small)
	--spectrum-swatch-disabled-icon-size: var(--spectrum-workflow-icon-size-50)
	--spectrum-swatch-slash-thickness: var(--spectrum-swatch-slash-thickness-extra-small)

global css .spectrum-Swatch--sizeM
	--spectrum-swatch-size: var(--spectrum-swatch-size-medium)
	--spectrum-swatch-disabled-icon-size: var(--spectrum-workflow-icon-size-100)
	--spectrum-swatch-slash-thickness: var(--spectrum-swatch-slash-thickness-medium)

global css .spectrum-Swatch--sizeL
	--spectrum-swatch-size: var(--spectrum-swatch-size-large)
	--spectrum-swatch-disabled-icon-size: var(--spectrum-workflow-icon-size-200)
	--spectrum-swatch-slash-thickness: var(--spectrum-swatch-slash-thickness-large)

global css .spectrum-Swatch
	--spectrum-swatch-focus-indicator-border-radius: 8px
	--spectrum-swatch-icon-border-color: rgb(var(--spectrum-black-rgb), var(--spectrum-swatch-disabled-icon-border-opacity))
	--spectrum-swatch-disabled-icon-color: var(--spectrum-white)
	--spectrum-swatch-border-thickness: var(--spectrum-border-width-100)
	--spectrum-swatch-border-thickness-selected: var(--spectrum-border-width-200)
	--spectrum-swatch-focus-indicator-thickness: var(--spectrum-focus-indicator-thickness)
	--spectrum-swatch-focus-indicator-gap: var(--spectrum-focus-indicator-gap)
	--spectrum-swatch-border-color-selected: var(--spectrum-gray-900)
	--spectrum-swatch-dash-icon-color: var(--spectrum-gray-800)
	--spectrum-swatch-slash-icon-color: var(--spectrum-red-900)
	--spectrum-swatch-focus-indicator-color: var(--spectrum-focus-indicator-color)
	inline-size: var(--mod-swatch-size, var(--spectrum-swatch-size))
	block-size: var(--mod-swatch-size, var(--spectrum-swatch-size))
	display: flex
	align-items: center
	justify-content: center
	position: relative
	outline: none
	-webkit-user-select: none
	user-select: none

global css .spectrum-Swatch .spectrum-Swatch-disabledIcon
	inline-size: var(--mod-swatch-disabled-icon-size, var(--spectrum-swatch-disabled-icon-size))
	block-size: var(--mod-swatch-disabled-icon-size, var(--spectrum-swatch-disabled-icon-size))

global css .spectrum-Swatch, .spectrum-Swatch@before
	border-radius: var(--mod-swatch-border-radius, var(--spectrum-swatch-border-radius))

global css .spectrum-Swatch.is-selected
	background: var(--highcontrast-swatch-background-color-selected, var(--mod-swatch-inner-border-color-selected, var(--spectrum-swatch-inner-border-color-selected)))

global css .spectrum-Swatch.is-selected .spectrum-Swatch-fill
	clip-path: polygon( calc(var(--mod-swatch-border-thickness-selected, var(--spectrum-swatch-border-thickness-selected)) * 2) calc(var(--mod-swatch-border-thickness-selected, var(--spectrum-swatch-border-thickness-selected)) * 2), calc(100% - var(--mod-swatch-border-thickness-selected, var(--spectrum-swatch-border-thickness-selected)) * 2) calc(var(--mod-swatch-border-thickness-selected, var(--spectrum-swatch-border-thickness-selected)) * 2), calc(100% - var(--mod-swatch-border-thickness-selected, var(--spectrum-swatch-border-thickness-selected)) * 2) calc(100% - var(--mod-swatch-border-thickness-selected, var(--spectrum-swatch-border-thickness-selected)) * 2), calc(var(--mod-swatch-border-thickness-selected, var(--spectrum-swatch-border-thickness-selected)) * 2) calc(100% - var(--mod-swatch-border-thickness-selected, var(--spectrum-swatch-border-thickness-selected)) * 2) )
	border-radius: 0

global css .spectrum-Swatch.is-selected .spectrum-Swatch-fill@before
	border-radius: 0
	box-shadow: none

global css .spectrum-Swatch.is-selected@before
	opacity: 1

global css .spectrum-Swatch.is-image .spectrum-Swatch-fill@before
	background: rgb(0 0 0 / 0%)

global css .spectrum-Swatch.is-mixedValue .spectrum-Swatch-fill
	background: var(--spectrum-picked-color, rgb(0 0 0 / 0%))

global css .spectrum-Swatch.is-mixedValue .spectrum-Swatch-mixedValueIcon
	color: var(--spectrum-swatch-dash-icon-color)
	display: block

global css .spectrum-Swatch.is-nothing .spectrum-Swatch-fill
	background: var(--spectrum-picked-color, rgb(0 0 0 / 0%))
	background-image: none

global css .spectrum-Swatch.is-nothing .spectrum-Swatch-fill@after
	inline-size: var(--mod-swatch-slash-thickness, var(--spectrum-swatch-slash-thickness))
	content: ""
	position: absolute
	transform: rotate(-45deg)
	block-size: 200%
	background: var(--highcontrast-swatch-fill-foreground-color, var(--mod-swatch-slash-icon-color, var(--spectrum-swatch-slash-icon-color)))

global css .spectrum-Swatch.is-nothing.spectrum-Swatch--rectangle .spectrum-Swatch-fill@after
	transform: rotate(-25deg)

global css .spectrum-Swatch.is-disabled .spectrum-Swatch-disabledIcon, .spectrum-Swatch[disabled] .spectrum-Swatch-disabledIcon
	display: block

global css .spectrum-Swatch@before
	content: ""
	position: absolute
	inset-block: 0
	inset-inline: 0
	border-width: var(--mod-swatch-border-thickness-selected, var(--spectrum-swatch-border-thickness-selected))
	border-style: solid
	border-color: var(--highcontrast-swatch-border-color-selected, var(--mod-swatch-border-color-selected, var(--spectrum-swatch-border-color-selected)))
	opacity: 0
	pointer-events: none

global css .spectrum-Swatch@after
	content: ""
	position: absolute
	inset-block: calc(var(--mod-swatch-focus-indicator-gap, var(--spectrum-swatch-focus-indicator-gap)) * -2)
	inset-inline: calc(var(--mod-swatch-focus-indicator-gap, var(--spectrum-swatch-focus-indicator-gap)) * -2)
	opacity: 0
	border-width: var(--mod-swatch-focus-indicator-thickness, var(--spectrum-swatch-focus-indicator-thickness))
	border-style: solid
	border-color: var(--highcontrast-swatch-focus-indicator-color, var(--mod-swatch-focus-indicator-color, var(--spectrum-swatch-focus-indicator-color)))
	border-radius: var(--mod-swatch-focus-indicator-border-radius, var(--spectrum-swatch-focus-indicator-border-radius))
	transition-property: opacity
	transition-duration: var(--mod-animation-duration-100, var(--spectrum-animation-duration-100))
	transition-timing-function: ease-in-out
	transition-delay: 0s

global css .spectrum-Swatch@focus-visible@after
	opacity: 1

global css .spectrum-Swatch-fill
	display: flex
	align-items: center
	justify-content: center
	inline-size: 100%
	block-size: 100%
	box-sizing: border-box
	position: relative
	overflow: hidden

global css .spectrum-Swatch-fill, .spectrum-Swatch-fill@before
	border-radius: var(--mod-swatch-border-radius, var(--spectrum-swatch-border-radius))

global css .spectrum-Swatch-fill@before
	content: ""
	position: absolute
	inset-block: 0
	inset-inline: 0
	z-index: 0
	background: var(--spectrum-picked-color, rgb(0 0 0 / 0%))
	box-shadow: inset 0 0 0 var(--mod-swatch-border-thickness, var(--spectrum-swatch-border-thickness)) var(--highcontrast-swatch-border-color, var(--mod-swatch-border-color, var(--spectrum-swatch-border-color)))

global css .spectrum-Swatch--noBorder .spectrum-Swatch-fill@before
	box-shadow: none
	background: var(--spectrum-picked-color, rgb(0 0 0 / 0%))

global css .spectrum-Swatch--lightBorder .spectrum-Swatch-fill@before
	box-shadow: inset 0 0 0 var(--mod-swatch-border-thickness, var(--spectrum-swatch-border-thickness)) var(--mod-swatch-border-color-light, var(--spectrum-swatch-border-color-light))

global css .spectrum-Swatch-mixedValueIcon
	display: none
	pointer-events: none
	color: var(--spectrum-picked-color, rgb(0 0 0 / 0%))
	position: absolute

global css .spectrum-Swatch-disabledIcon
	position: absolute
	z-index: 1
	display: none
	pointer-events: none
	color: var(--highcontrast-swatch-disabled-icon-color, var(--mod-swatch-disabled-icon-color, var(--spectrum-swatch-disabled-icon-color)))
	stroke: var(--highcontrast-swatch-disabled-icon-color, var(--mod-swatch-disabled-icon-color, var(--spectrum-swatch-disabled-icon-color)))

global css .spectrum-Swatch-disabledIcon path@first-child
	fill: var(--highcontrast-swatch-disabled-icon-color, var(--mod-swatch-disabled-icon-color, var(--spectrum-swatch-disabled-icon-color)))

global css .spectrum-Swatch-disabledIcon path@last-child
	fill: var(--mod-swatch-icon-border-color, var(--spectrum-swatch-icon-border-color))

global css .spectrum-Swatch--rectangle
	inline-size: calc(var(--mod-swatch-size, var(--spectrum-swatch-size)) * 2)

global css .spectrum-Swatch--roundingNone, .spectrum-Swatch--roundingNone .spectrum-Swatch-fill, .spectrum-Swatch--roundingNone .spectrum-Swatch-fill@before, .spectrum-Swatch--roundingNone.is-selected .spectrum-Swatch-fill, .spectrum-Swatch--roundingNone.is-selected .spectrum-Swatch-fill@before, .spectrum-Swatch--roundingNone@after, .spectrum-Swatch--roundingNone@before
	border-radius: 0

global css .spectrum-Swatch--roundingFull.is-selected@not(.spectrum-Swatch--rectangle) .spectrum-Swatch-fill, .spectrum-Swatch--roundingFull.is-selected@not(.spectrum-Swatch--rectangle) .spectrum-Swatch-fill@before, .spectrum-Swatch--roundingFull@not(.spectrum-Swatch--rectangle), .spectrum-Swatch--roundingFull@not(.spectrum-Swatch--rectangle) .spectrum-Swatch-fill, .spectrum-Swatch--roundingFull@not(.spectrum-Swatch--rectangle) .spectrum-Swatch-fill@before, .spectrum-Swatch--roundingFull@not(.spectrum-Swatch--rectangle)@after, .spectrum-Swatch--roundingFull@not(.spectrum-Swatch--rectangle)@before
	border-radius: 100%

global css .spectrum-Swatch--roundingFull.is-selected@not(.spectrum-Swatch--rectangle) .spectrum-Swatch-fill
	clip-path: circle(calc(50% - var(--mod-swatch-border-thickness-selected, var(--spectrum-swatch-border-thickness-selected)) * 2) at 50% 50%)

global css .spectrum-Swatch-image
	object-fit: contain
	inline-size: 100%
	block-size: 100%
	transition-property: width, height
	transition-duration: var(--mod-animation-duration-100, var(--spectrum-animation-duration-100)), var(--mod-animation-duration-100, var(--spectrum-animation-duration-100))
	transition-timing-function: ease-in-out, ease-in-out
	transition-delay: 0s, 0s

# ---- @spectrum-css/swatch/dist/themes/express.css

global css .spectrum.spectrum--express
	--system-swatch-border-color: rgb(var(--spectrum-gray-900-rgb), var(--spectrum-swatch-border-color-opacity))
	--system-swatch-inner-border-color-selected: var(--spectrum-gray-50)
	--system-swatch-border-radius: var(--spectrum-corner-radius-100)

#
# Everything the Swatch adds to Spectrum. Spectrum's own rules are above.

# The dash and the crossed-out mark sit over the fill and say nothing to a screen reader, so a
# press goes through them to the fill underneath, which is what takes it.
global css .spectrum-Swatch-mixedValueIcon, .spectrum-Swatch-disabledIcon
	pointer-events: none

# A swatch is always a button (it picks its color), so it shows the hand; a disabled one the arrow.
global css .spectrum-Swatch[role='button']
	cursor: pointer

global css .spectrum-Swatch[role='button'].is-disabled, .spectrum-Swatch[role='button'][aria-disabled='true']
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
#   --mod-swatch-border-color
#   --mod-swatch-border-color-light
#   --mod-swatch-border-color-selected
#   --mod-swatch-border-radius
#   --mod-swatch-border-thickness
#   --mod-swatch-border-thickness-selected
#   --mod-swatch-disabled-icon-color
#   --mod-swatch-disabled-icon-size
#   --mod-swatch-focus-indicator-border-radius
#   --mod-swatch-focus-indicator-color
#   --mod-swatch-focus-indicator-gap
#   --mod-swatch-focus-indicator-thickness
#   --mod-swatch-icon-border-color
#   --mod-swatch-inner-border-color-selected
#   --mod-swatch-size
#   --mod-swatch-slash-icon-color
#   --mod-swatch-slash-thickness
#
# Global, for a token of the same name (see theme/tokens.styles.imba):
#   --mod-animation-duration-100
