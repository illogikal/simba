# Spectrum avatar
#
# Every rule this component is drawn with. It started as @spectrum-css/avatar, converted to
# Imba css by tools/spectrum-to-imba.ts, and is now the component's own: the package is no
# longer read and `bun run styles` no longer rewrites this file. Edit it here.
#
# Copyright Adobe. Licensed under the Apache License, Version 2.0
# <http://www.apache.org/licenses/LICENSE-2.0>. Distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND.

# ---- @spectrum-css/avatar/dist/index.css

global css .spectrum-Avatar
	--spectrum-avatar-color-opacity: 1
	--spectrum-avatar-inline-size: var(--spectrum-avatar-size-100)
	--spectrum-avatar-block-size: var(--spectrum-avatar-size-100)
	--spectrum-avatar-border-radius: var(--spectrum-avatar-block-size)
	--spectrum-avatar-focus-indicator-thickness: var(--spectrum-focus-indicator-thickness)
	--spectrum-avatar-focus-indicator-gap: var(--spectrum-focus-indicator-gap)
	--spectrum-avatar-focus-indicator-color: var(--spectrum-focus-indicator-color)
	--spectrum-avatar-color-opacity-disabled: var(--spectrum-avatar-opacity-disabled)

global css .spectrum-Avatar--size50
	--spectrum-avatar-inline-size: var(--spectrum-avatar-size-50)
	--spectrum-avatar-block-size: var(--spectrum-avatar-size-50)

global css .spectrum-Avatar--size75
	--spectrum-avatar-inline-size: var(--spectrum-avatar-size-75)
	--spectrum-avatar-block-size: var(--spectrum-avatar-size-75)

global css .spectrum-Avatar--size100
	--spectrum-avatar-inline-size: var(--spectrum-avatar-size-100)
	--spectrum-avatar-block-size: var(--spectrum-avatar-size-100)

global css .spectrum-Avatar--size200
	--spectrum-avatar-inline-size: var(--spectrum-avatar-size-200)
	--spectrum-avatar-block-size: var(--spectrum-avatar-size-200)

global css .spectrum-Avatar--size300
	--spectrum-avatar-inline-size: var(--spectrum-avatar-size-300)
	--spectrum-avatar-block-size: var(--spectrum-avatar-size-300)

global css .spectrum-Avatar--size400
	--spectrum-avatar-inline-size: var(--spectrum-avatar-size-400)
	--spectrum-avatar-block-size: var(--spectrum-avatar-size-400)

global css .spectrum-Avatar--size500
	--spectrum-avatar-inline-size: var(--spectrum-avatar-size-500)
	--spectrum-avatar-block-size: var(--spectrum-avatar-size-500)

global css .spectrum-Avatar--size600
	--spectrum-avatar-inline-size: var(--spectrum-avatar-size-600)
	--spectrum-avatar-block-size: var(--spectrum-avatar-size-600)

global css .spectrum-Avatar--size700
	--spectrum-avatar-inline-size: var(--spectrum-avatar-size-700)
	--spectrum-avatar-block-size: var(--spectrum-avatar-size-700)

global css @media(forced-colors: active)
	.spectrum-Avatar
		--highcontrast-avatar-focus-indicator-color: CanvasText

global css .spectrum-Avatar
	display: inline-block
	position: relative
	inline-size: var(--mod-avatar-inline-size, var(--spectrum-avatar-inline-size))
	block-size: var(--mod-avatar-block-size, var(--spectrum-avatar-block-size))
	border-radius: var(--mod-avatar-border-radius, var(--spectrum-avatar-border-radius))
	border-width: 0
	outline: none
	-webkit-user-drag: none
	-webkit-user-select: none
	user-select: none
	overflow: visible
	opacity: var(--mod-avatar-color-opacity, var(--spectrum-avatar-color-opacity))

global css .spectrum-Avatar.is-disabled
	opacity: var(--mod-avatar-color-opacity-disabled, var(--spectrum-avatar-color-opacity-disabled))

global css .spectrum-Avatar.is-focused@not(.is-disabled)@after, .spectrum-Avatar@not(.is-disabled) .spectrum-Avatar-link@focus-visible@after
	pointer-events: none
	content: ""
	position: absolute
	inset-block-start: calc((var(--mod-avatar-focus-indicator-gap, var(--spectrum-avatar-focus-indicator-gap)) + var(--mod-avatar-focus-indicator-thickness, var(--spectrum-avatar-focus-indicator-thickness))) * -1)
	inset-inline-start: calc((var(--mod-avatar-focus-indicator-gap, var(--spectrum-avatar-focus-indicator-gap)) + var(--mod-avatar-focus-indicator-thickness, var(--spectrum-avatar-focus-indicator-thickness))) * -1)
	inline-size: calc(var(--mod-avatar-inline-size, var(--spectrum-avatar-inline-size)) + var(--mod-avatar-focus-indicator-gap, var(--spectrum-avatar-focus-indicator-gap)) * 2)
	block-size: calc(var(--mod-avatar-inline-size, var(--spectrum-avatar-inline-size)) + var(--mod-avatar-focus-indicator-gap, var(--spectrum-avatar-focus-indicator-gap)) * 2)
	border-style: solid
	border-width: var(--mod-avatar-focus-indicator-thickness, var(--spectrum-avatar-focus-indicator-thickness))
	border-color: var(--highcontrast-avatar-focus-indicator-color, var(--mod-avatar-focus-indicator-color, var(--spectrum-avatar-focus-indicator-color)))
	border-radius: var(--mod-avatar-border-radius, var(--spectrum-avatar-border-radius))

global css .spectrum-Avatar-link
	outline: 0

global css .spectrum-Avatar-image
	inline-size: var(--mod-avatar-inline-size, var(--spectrum-avatar-inline-size))
	block-size: var(--mod-avatar-block-size, var(--spectrum-avatar-block-size))
	border-radius: var(--mod-avatar-border-radius, var(--spectrum-avatar-border-radius))

# ---- What the Avatar tag adds to the rules above ----
#
# Everything the Avatar adds to Spectrum. Spectrum's own rules are above.

# The initials and the status dot: Spectrum's avatar is a picture and nothing else, so both
# are ours. The dot sits on the ring of the circle, a 10th of the avatar's size, and never
# smaller than 6px — at size50 a proportional dot would be a speck.
global css .spectrum-Avatar
	position: relative
	display: inline-flex

# the size comes from .spectrum-Avatar-image, which this span also carries
global css .spectrum-Avatar-initials
	background: var(--mod-avatar-initials-background-color-light, var(--spectrum-avatar-initials-background-color-light, var(--spectrum-gray-900)))
	display: flex
	align-items: center
	justify-content: center
	overflow: hidden
	color: var(--spectrum-white)
	font-family: var(--spectrum-sans-font-family-stack)
	font-size: calc(var(--mod-avatar-block-size, var(--spectrum-avatar-block-size)) * 0.42)
	font-weight: var(--spectrum-bold-font-weight)
	line-height: 1
	user-select: none

# the dark theme's colors are brighter, so white sits on a step darker there
global css .spectrum--dark .spectrum-Avatar-initials
	background: var(--mod-avatar-initials-background-color-dark, var(--spectrum-avatar-initials-background-color-dark, var(--spectrum-gray-800)))

# the person's name inside the link: there for readers and for voice control, not on screen
global css .spectrum-Avatar-name
	position: absolute
	inline-size: 1px
	block-size: 1px
	margin: -1px
	padding: 0
	overflow: hidden
	clip-path: inset(50%)
	white-space: nowrap
	border: 0

# A disabled avatar dims the picture, but initials are text: dimming them to Spectrum's 0.3
# takes them below the contrast floor, and WCAG's exemption for inactive controls is not
# something a checker can see. So the photo fades and the initials go grey instead — grey
# that still reads, which is a step darker in the light theme and lighter in the dark one.
global css .spectrum-Avatar.is-disabled
	opacity: 1

global css .spectrum-Avatar.is-disabled img.spectrum-Avatar-image
	opacity: var(--mod-avatar-opacity-disabled, var(--spectrum-avatar-opacity-disabled, 0.3))

global css .spectrum-Avatar.is-disabled .spectrum-Avatar-initials
	background: var(--spectrum-gray-600)

global css .spectrum--dark .spectrum-Avatar.is-disabled .spectrum-Avatar-initials
	background: var(--spectrum-gray-500)

# an avatar is a picture, not a word: the browser's link underline runs across the initials
global css .spectrum-Avatar .spectrum-Avatar-link
	text-decoration: none
	color: inherit

global css .spectrum-Avatar-status
	position: absolute
	inset-block-end: 0
	inset-inline-end: 0
	inline-size: max(6px, 28%)
	block-size: max(6px, 28%)
	border-radius: 50%
	border: 2px solid var(--spectrum-background-layer-1-color, var(--spectrum-gray-50))
	background: var(--spectrum-gray-500)
	transition-property: background
	transition-duration: var(--mod-avatar-animation-duration, var(--mod-animation-duration-100, var(--spectrum-animation-duration-100))), var(--mod-avatar-animation-duration, var(--mod-animation-duration-100, var(--spectrum-animation-duration-100))), var(--mod-avatar-animation-duration, var(--mod-animation-duration-100, var(--spectrum-animation-duration-100))), var(--mod-avatar-animation-duration, var(--mod-animation-duration-100, var(--spectrum-animation-duration-100)))
	transition-timing-function: ease-out, ease-out, ease-out, ease-out
	transition-delay: 0s, 0s, 0s, 0s

global css .spectrum-Avatar--online .spectrum-Avatar-status
	background: var(--spectrum-positive-visual-color)

global css .spectrum-Avatar--idle .spectrum-Avatar-status
	background: var(--spectrum-notice-visual-color)

global css .spectrum-Avatar--busy .spectrum-Avatar-status
	background: var(--spectrum-negative-visual-color)

global css .spectrum-Avatar--offline .spectrum-Avatar-status
	background: var(--spectrum-gray-400)

# ==== Mod hooks read by this file (generated by `bun run styles`) ====
#
# Spectrum's --mod-* custom properties are override hooks: nothing declares them, so every
# read here falls through to the --spectrum-* token behind it until an app — or the docs Mods
# panel, which sets them on the wrapper — gives one a value on the element or an ancestor.
# Declaring them here with a value of their own would shadow those overrides, so this is a
# list of what the file reads, not a declaration of it.
#
# Its own:
#   --mod-avatar-animation-duration
#   --mod-avatar-block-size
#   --mod-avatar-border-radius
#   --mod-avatar-color-opacity
#   --mod-avatar-color-opacity-disabled
#   --mod-avatar-focus-indicator-color
#   --mod-avatar-focus-indicator-gap
#   --mod-avatar-focus-indicator-thickness
#   --mod-avatar-initials-background-color-dark
#   --mod-avatar-initials-background-color-light
#   --mod-avatar-inline-size
#   --mod-avatar-opacity-disabled
#
# Global, for a token of the same name (see theme/tokens.styles.imba):
#   --mod-animation-duration-100
