# Spectrum coach indicator
#
# Every rule this component is drawn with. It started as @spectrum-css/coachindicator, converted to
# Imba css by tools/spectrum-to-imba.ts, and is now the component's own: the package is no
# longer read and `bun run styles` no longer rewrites this file. Edit it here.
#
# Copyright Adobe. Licensed under the Apache License, Version 2.0
# <http://www.apache.org/licenses/LICENSE-2.0>. Distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND.

# ---- @spectrum-css/coachindicator/dist/index.css

global css .spectrum-CoachIndicator
	--spectrum-coach-indicator-ring-border-size: var(--spectrum-border-width-200)
	--spectrum-coach-indicator-sizing-multiple: 3
	--spectrum-coach-indicator-ring-diameter-size: var(--mod-coach-indicator-ring-diameter, var(--spectrum-coach-indicator-ring-diameter))
	--spectrum-coach-indicator-min-inline-size: calc(var(--spectrum-coach-indicator-ring-diameter-size) * var(--spectrum-coach-indicator-sizing-multiple))
	--spectrum-coach-indicator-min-block-size: calc(var(--spectrum-coach-indicator-ring-diameter-size) * var(--spectrum-coach-indicator-sizing-multiple))
	--spectrum-coach-indicator-inline-size: var(--mod-coach-indicator-inline-size, var(--spectrum-coach-indicator-min-inline-size))
	--spectrum-coach-indicator-block-size: var(--mod-coach-indicator-block-size, var(--spectrum-coach-indicator-min-block-size))
	--spectrum-coach-animation-indicator-ring-duration: var(--spectrum-animation-duration-6000)
	--spectrum-coach-indicator-animation-keyframe-scale-initial: 1
	--spectrum-coach-indicator-animation-ring-inner-delay-multiple: var(--mod-coach-indicator-inner-animation-delay-multiple, -0.5)
	position: relative
	margin: var(--mod-coach-indicator-gap, var(--spectrum-coach-indicator-gap))
	min-inline-size: var(--mod-coach-indicator-min-inline-size, var(--spectrum-coach-indicator-min-inline-size))
	min-block-size: var(--mod-coach-indicator-min-block-size, var(--spectrum-coach-indicator-min-block-size))
	inline-size: var(--spectrum-coach-indicator-inline-size)
	block-size: var(--spectrum-coach-indicator-block-size)

global css .spectrum-CoachIndicator.spectrum-CoachIndicator--quiet
	--spectrum-coach-indicator-animation-keyframe-scale-initial: 0.8
	--spectrum-coach-indicator-sizing-multiple: 2.75
	--spectrum-coach-indicator-ring-diameter-size: var(--mod-coach-indicator-quiet-ring-diameter, var(--spectrum-coach-indicator-quiet-ring-diameter))
	--spectrum-coach-indicator-animation-ring-inner-delay-multiple: var(--mod-coach-indicator-quiet-animation-ring-inner-delay-multiple, -0.33)

global css .spectrum-CoachIndicator.spectrum-CoachIndicator--light
	--spectrum-coach-indicator-ring-default-color: var(--mod-coach-indicator-ring-light-color, var(--spectrum-white))

global css .spectrum-CoachIndicator.spectrum-CoachIndicator--dark
	--spectrum-coach-indicator-ring-default-color: var(--mod-coach-indicator-ring-dark-color, var(--spectrum-black))

global css .spectrum-CoachIndicator.spectrum-CoachIndicator--staticWhite
	--spectrum-coach-indicator-ring-default-color: var(--spectrum-white)

global css .spectrum-CoachIndicator.spectrum-CoachIndicator--staticBlack
	--spectrum-coach-indicator-ring-default-color: var(--spectrum-black)

global css .spectrum-CoachIndicator-ring
	display: block
	position: absolute
	border-style: solid
	border-width: var(--mod-coach-indicator-ring-border-size, var(--spectrum-coach-indicator-ring-border-size))
	border-radius: 50%
	border-color: var(--mod-coach-indicator-ring-default-color, var(--spectrum-coach-indicator-ring-default-color))
	inset-block-start: var(--mod-coach-indicator-top, calc(var(--spectrum-coach-indicator-block-size) / 3 - var(--spectrum-coach-indicator-ring-border-size)))
	inset-inline-start: var(--mod-coach-indicator-left, calc(var(--spectrum-coach-indicator-inline-size) / 3 - var(--spectrum-coach-indicator-ring-border-size)))
	inline-size: var(--mod-coach-indicator-ring-inline-size, var(--spectrum-coach-indicator-ring-diameter-size))
	block-size: var(--mod-coach-indicator-ring-block-size, var(--spectrum-coach-indicator-ring-diameter-size))
	animation: var(--mod-coach-indicator-animation-name, pulse) var(--mod-coach-animation-indicator-ring-duration, var(--spectrum-coach-animation-indicator-ring-duration)) linear infinite

global css .spectrum-CoachIndicator-ring@first-child
	animation-delay: calc(var(--mod-coach-animation-indicator-ring-duration, var(--spectrum-coach-animation-indicator-ring-duration)) * var(--spectrum-coach-indicator-animation-ring-inner-delay-multiple))

global css .spectrum-CoachIndicator-ring@nth-child(2)
	animation-delay: calc(var(--mod-coach-animation-indicator-ring-duration, var(--spectrum-coach-animation-indicator-ring-duration)) * var(--mod-coach-animation-indicator-ring-center-delay-multiple, -0.66))

global css .spectrum-CoachIndicator-ring@nth-child(3)
	animation-delay: calc(var(--mod-coach-animation-indicator-ring-duration, var(--spectrum-coach-animation-indicator-ring-duration)) * var(--mod-coach-animation-indicator-ring-outer-delay-multiple, -1))

global css @media(prefers-reduced-motion: reduce)
	.spectrum-CoachIndicator-ring
		animation: none

global css @keyframes pulse
	0%
		transform: scale(var(--spectrum-coach-indicator-animation-keyframe-scale-initial))
		opacity: 0
	50%
		transform: scale(1.5)
		opacity: 1
	to
		transform: scale(2)
		opacity: 0

# ---- What the CoachIndicator tag adds to the rules above ----
#
# Everything the CoachIndicator adds to Spectrum. Spectrum's own rules are above.

global css .spectrum-CoachIndicator
	display: inline-block
	line-height: 0

# Spectrum staggers the three rings by nth-child, and a quiet indicator keeps only the first,
# which has no delay of its own: it reads as a ring that is there rather than one that pulses.
global css .spectrum-CoachIndicator.spectrum-CoachIndicator--quiet .spectrum-CoachIndicator-ring
	animation: none

global css .spectrum-CoachIndicator--accent .spectrum-CoachIndicator-ring
	border-color: var(--spectrum-accent-background-color-default)

global css .spectrum-CoachIndicator--primary .spectrum-CoachIndicator-ring
	border-color: var(--spectrum-neutral-background-color-default)

global css .spectrum-CoachIndicator--secondary .spectrum-CoachIndicator-ring
	border-color: var(--spectrum-gray-600)

global css .spectrum-CoachIndicator--success .spectrum-CoachIndicator-ring
	border-color: var(--spectrum-positive-background-color-default)

global css .spectrum-CoachIndicator--danger .spectrum-CoachIndicator-ring
	border-color: var(--spectrum-negative-background-color-default)

global css .spectrum-CoachIndicator--info .spectrum-CoachIndicator-ring
	border-color: var(--spectrum-informative-background-color-default)

# Warning takes the Button's own yellow, which is set per theme because the yellow scale runs
# the other way in a dark one.
global css .spectrum-CoachIndicator--warning .spectrum-CoachIndicator-ring
	border-color: var(--mod-button-warning-fill, var(--spectrum-button-warning-fill, var(--spectrum-yellow-400)))

# ==== Mod hooks read by this file (generated by `bun run styles`) ====
#
# Spectrum's --mod-* custom properties are override hooks: nothing declares them, so every
# read here falls through to the --spectrum-* token behind it until an app — or the docs Mods
# panel, which sets them on the wrapper — gives one a value on the element or an ancestor.
# Declaring them here with a value of their own would shadow those overrides, so this is a
# list of what the file reads, not a declaration of it.
#
# Its own:
#   --mod-coach-indicator-animation-name
#   --mod-coach-indicator-block-size
#   --mod-coach-indicator-gap
#   --mod-coach-indicator-inline-size
#   --mod-coach-indicator-inner-animation-delay-multiple
#   --mod-coach-indicator-left
#   --mod-coach-indicator-min-block-size
#   --mod-coach-indicator-min-inline-size
#   --mod-coach-indicator-quiet-animation-ring-inner-delay-multiple
#   --mod-coach-indicator-quiet-ring-diameter
#   --mod-coach-indicator-ring-block-size
#   --mod-coach-indicator-ring-border-size
#   --mod-coach-indicator-ring-dark-color
#   --mod-coach-indicator-ring-default-color
#   --mod-coach-indicator-ring-diameter
#   --mod-coach-indicator-ring-inline-size
#   --mod-coach-indicator-ring-light-color
#   --mod-coach-indicator-top
#
# Another component's, read through this one:
#   --mod-button-warning-fill
#
# Global, for a token of the same name (see theme/tokens.styles.imba):
#   --mod-coach-animation-indicator-ring-center-delay-multiple
#   --mod-coach-animation-indicator-ring-duration
#   --mod-coach-animation-indicator-ring-outer-delay-multiple
