# Spectrum meter
#
# Every rule this component is drawn with. It started as @spectrum-css/meter, converted to
# Imba css by tools/spectrum-to-imba.ts, and is now the component's own: the package is no
# longer read and `bun run styles` no longer rewrites this file. Edit it here.
#
# Copyright Adobe. Licensed under the Apache License, Version 2.0
# <http://www.apache.org/licenses/LICENSE-2.0>. Distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND.

# ---- @spectrum-css/meter/dist/index.css

global css .spectrum-Meter
	--mod-progressbar-size-default: var(--mod-meter-inline-size, var(--spectrum-meter-default-width))
	--mod-progressbar-max-size: var(--mod-meter-max-width, var(--spectrum-meter-maximum-width))
	--mod-progressbar-min-size: var(--mod-meter-min-width, var(--spectrum-meter-minimum-width))

global css .spectrum-Meter, .spectrum-Meter.spectrum-Meter--sizeS
	--mod-progressbar-thickness: var(--spectrum-meter-thickness-small)
	--mod-progressbar-font-size: var(--spectrum-font-size-75)
	--mod-progressbar-spacing-top-to-text: var(--spectrum-component-top-to-text-75)

global css .spectrum-Meter.spectrum-Meter--sizeL
	--mod-progressbar-thickness: var(--spectrum-meter-thickness-large)
	--mod-progressbar-font-size: var(--spectrum-font-size-100)
	--mod-progressbar-spacing-top-to-text: var(--spectrum-component-top-to-text-200)

global css .spectrum-Meter.is-positive
	--mod-progressbar-fill-color: var(--spectrum-positive-visual-color)

global css .spectrum-Meter.is-notice
	--mod-progressbar-fill-color: var(--spectrum-notice-visual-color)

global css .spectrum-Meter.is-negative
	--mod-progressbar-fill-color: var(--spectrum-negative-visual-color)

# ---- @spectrum-css/progressbar/dist/index.css

global css .spectrum-ProgressBar
	--spectrum-progressbar-track-color: var(--spectrum-gray-200)
	--spectrum-progressbar-track-color-white: var(--spectrum-transparent-white-400)

global css .spectrum-ProgressBar, .spectrum-ProgressBar--sizeM
	--spectrum-progressbar-sized-size-default: var(--spectrum-progressbar-size-2400)
	--spectrum-progressbar-sized-font-size: var(--spectrum-font-size-75)
	--spectrum-progressbar-sized-thickness: var(--spectrum-progress-bar-thickness-large)
	--spectrum-progressbar-sized-spacing-top-to-text: var(--spectrum-component-top-to-text-100)

global css .spectrum-ProgressBar--sizeS
	--spectrum-progressbar-sized-size-default: var(--spectrum-progressbar-size-2400)
	--spectrum-progressbar-sized-font-size: var(--spectrum-font-size-75)
	--spectrum-progressbar-sized-thickness: var(--spectrum-progress-bar-thickness-small)
	--spectrum-progressbar-sized-spacing-top-to-text: var(--spectrum-component-top-to-text-75)

global css .spectrum-ProgressBar--sizeL
	--spectrum-progressbar-sized-size-default: var(--spectrum-progressbar-size-2500)
	--spectrum-progressbar-sized-font-size: var(--spectrum-font-size-100)
	--spectrum-progressbar-sized-thickness: var(--spectrum-progress-bar-thickness-large)
	--spectrum-progressbar-sized-spacing-top-to-text: var(--spectrum-component-top-to-text-200)

global css .spectrum-ProgressBar--sizeXL
	--spectrum-progressbar-sized-size-default: var(--spectrum-progressbar-size-2800)
	--spectrum-progressbar-sized-font-size: var(--spectrum-font-size-200)
	--spectrum-progressbar-sized-thickness: var(--spectrum-progress-bar-thickness-extra-large)
	--spectrum-progressbar-sized-spacing-top-to-text: var(--spectrum-component-top-to-text-300)

global css .spectrum-ProgressBar
	--spectrum-progressbar-size-default: var(--mod-progressbar-size-default, var(--spectrum-progressbar-sized-size-default))
	--spectrum-progressbar-font-size: var(--mod-progressbar-font-size, var(--spectrum-progressbar-sized-font-size))
	--spectrum-progressbar-thickness: var(--mod-progressbar-thickness, var(--spectrum-progressbar-sized-thickness))
	--spectrum-progressbar-spacing-top-to-text: var(--mod-progressbar-spacing-top-to-text, var(--spectrum-progressbar-sized-spacing-top-to-text))
	--spectrum-progressbar-animation-ease-in-out-indeterminate: var(--mod-progressbar-animation-ease-in-out-indeterminate, var(--spectrum-animation-ease-in-out))
	--spectrum-progressbar-animation-duration-indeterminate: var(--mod-progressbar-animation-duration-indeterminate, var(--spectrum-animation-duration-2000))
	--spectrum-progressbar-corner-radius: var(--spectrum-corner-radius-100)
	--spectrum-progressbar-fill-size-indeterminate: var(--mod-progressbar-fill-size-indeterminate, 70%)
	--spectrum-progressbar-dir-indeterminate-multiplier: 1
	--spectrum-progressbar-size-2400: 192px
	--spectrum-progressbar-size-2500: 200px
	--spectrum-progressbar-size-2800: 224px
	--spectrum-progressbar-line-height-cjk: var(--mod-progressbar-line-height-cjk, var(--spectrum-cjk-line-height-100))
	--spectrum-progressbar-min-size: var(--mod-progressbar-min-size, var(--spectrum-progress-bar-minimum-width))
	--spectrum-progressbar-max-size: var(--mod-progressbar-max-size, var(--spectrum-progress-bar-maximum-width))
	--spectrum-progressbar-line-height: var(--mod-progressbar-line-height, var(--spectrum-line-height-100))
	--spectrum-progressbar-spacing-label-to-progressbar: var(--mod-progressbar-spacing-label-to-progressbar, var(--spectrum-spacing-75))
	--spectrum-progressbar-spacing-label-to-text: var(--mod-progressbar-spacing-label-to-text, var(--spectrum-spacing-200))
	--spectrum-progressbar-fill-color: var(--highcontrast-progressbar-fill-color, var(--mod-progressbar-fill-color, var(--spectrum-accent-color-900)))
	--spectrum-progressbar-track-color-default: var(--highcontrast-progressbar-track-color, var(--mod-progressbar-track-color, var(--spectrum-progressbar-track-color)))
	--spectrum-progressbar-text-color: var(--mod-progressbar-text-color, var(--spectrum-neutral-content-color-default))
	--spectrum-progressbar-label-and-value-color-white: var(--mod-progressbar-label-and-value-color-white, var(--spectrum-white))
	--spectrum-progressbar-fill-color-white: var(--mod-progressbar-fill-color-white, var(--spectrum-white))
	--spectrum-progressbar-static-white-track-color: var(--spectrum-progressbar-track-color-white)
	--mod-fieldlabel-font-size: var(--spectrum-progressbar-font-size)

global css .spectrum-ProgressBar@dir(rtl), [dir="rtl"] .spectrum-ProgressBar
	--spectrum-progressbar-dir-indeterminate-multiplier: -1

global css .spectrum-ProgressBar@lang(ja), .spectrum-ProgressBar@lang(ko), .spectrum-ProgressBar@lang(zh)
	--mod-progressbar-line-height: var(--spectrum-progressbar-line-height-cjk)

global css @media(forced-colors: active)
	.spectrum-ProgressBar
		--highcontrast-progressbar-fill-color: ButtonText
		--highcontrast-progressbar-track-color: ButtonFace
	.spectrum-ProgressBar-track
		forced-color-adjust: none
		border: 1px solid ButtonText

global css .spectrum-ProgressBar
	position: relative
	display: inline-flex
	flex-flow: row wrap
	justify-content: space-between
	align-items: center
	vertical-align: top
	inline-size: var(--spectrum-progressbar-size-default)
	max-inline-size: var(--spectrum-progressbar-max-size)
	min-inline-size: var(--spectrum-progressbar-min-size)

global css .spectrum-ProgressBar.spectrum-ProgressBar--sideLabel
	flex-flow: row
	justify-content: space-between

global css .spectrum-ProgressBar.spectrum-ProgressBar--staticWhite
	--mod-progressbar-fill-color: var(--spectrum-progressbar-fill-color-white)
	--mod-progressbar-text-color: var(--spectrum-progressbar-label-and-value-color-white)
	--mod-progressbar-track-color: var(--spectrum-progressbar-static-white-track-color)

global css .spectrum-ProgressBar-label, .spectrum-ProgressBar-percentage
	text-align: start
	margin-block-start: var(--spectrum-progressbar-spacing-top-to-text)
	margin-block-end: var(--spectrum-progressbar-spacing-label-to-progressbar)
	line-height: var(--spectrum-progressbar-line-height)
	color: var(--spectrum-progressbar-text-color)

global css .spectrum-ProgressBar-label
	flex: 1 1 0%

global css .spectrum-ProgressBar--sideLabel .spectrum-ProgressBar-label
	flex-grow: 0
	margin-inline-end: var(--spectrum-progressbar-spacing-label-to-text)
	margin-block-end: 0

global css .spectrum-ProgressBar-percentage
	align-self: flex-start
	margin-inline-start: var(--spectrum-progressbar-spacing-label-to-text)

global css .spectrum-ProgressBar--sideLabel .spectrum-ProgressBar-percentage
	order: 3
	text-align: end
	margin-block-end: 0

global css .spectrum-ProgressBar-track
	overflow: hidden
	inline-size: 100%
	block-size: var(--spectrum-progressbar-thickness)
	border-radius: var(--spectrum-progressbar-corner-radius)
	background: var(--spectrum-progressbar-track-color-default)

global css .spectrum-ProgressBar--sideLabel .spectrum-ProgressBar-track
	flex: 1 1 var(--spectrum-progressbar-size-default)

global css .spectrum-ProgressBar-fill
	block-size: var(--spectrum-progressbar-thickness)
	border: none
	background: var(--spectrum-progressbar-fill-color)
	transition-property: width
	transition-duration: 1s
	transition-timing-function: ease
	transition-delay: 0s

global css .spectrum-ProgressBar--indeterminate .spectrum-ProgressBar-fill
	position: relative
	inline-size: var(--spectrum-progressbar-fill-size-indeterminate)
	will-change: transform
	animation-name: indeterminate-loop
	animation-timing-function: var(--spectrum-progressbar-animation-ease-in-out-indeterminate)
	animation-duration: var(--spectrum-progressbar-animation-duration-indeterminate)
	animation-iteration-count: infinite

global css @keyframes indeterminate-loop
	0%
		transform: translate(calc(var(--spectrum-progressbar-dir-indeterminate-multiplier) * -1 * var(--spectrum-progressbar-fill-size-indeterminate)))
	to
		transform: translate(calc(var(--spectrum-progressbar-dir-indeterminate-multiplier) * var(--spectrum-progressbar-size-default)))

#
# Everything the Meter adds to Spectrum. Spectrum's own rules are above.

# `display` is left to Spectrum's rule above: the meter is the progress bar's own inline-flex
# row — label, value, then the track wrapping onto its own line — and a display here would
# quietly win over it and stack the three.
global css .spectrum-Meter
	max-inline-size: 100%

# With the label beside the bar rather than above it, the three sit in one line: Spectrum
# starts the value at the top of its row, which leaves the bar a few pixels above the middle
# of the words. In this shape they are all centred on the same line.
global css .spectrum-Meter.spectrum-ProgressBar--sideLabel
	align-items: center

global css .spectrum-Meter.spectrum-ProgressBar--sideLabel .spectrum-ProgressBar-percentage, .spectrum-Meter.spectrum-ProgressBar--sideLabel .spectrum-ProgressBar-track
	align-self: center

# Spectrum gives the label and the value a top margin for the stacked layout, where they sit
# above the track. In a row that margin is counted by `align-items: center`, which left the words
# two pixels below the line they are supposed to sit beside.
global css .spectrum-Meter.spectrum-ProgressBar--sideLabel .spectrum-ProgressBar-label, .spectrum-Meter.spectrum-ProgressBar--sideLabel .spectrum-ProgressBar-percentage
	margin-block: 0

# A meter that fills what it is given, instead of Spectrum's fixed width. Two classes so it
# outranks the rule that sets that width.
#
# The floor is Spectrum's own width, and it earns its place: a bar has no width of its own to
# ask for, so in a holder that sizes itself to its contents — a flex item, a table cell, the
# docs' own stage — a plain 100% leaves the bar nothing and it disappears, taking the fill with
# it. With the floor it is never narrower than an ordinary meter and grows from there.
global css .spectrum-Meter.spectrum-Meter--fullWidth
	inline-size: 100%
	min-inline-size: var(--mod-progressbar-size-default, var(--spectrum-progressbar-size-default))

# With the label beside it the row shares its space out instead of stretching, so the bar takes
# whatever the words leave.
global css .spectrum-Meter--fullWidth.spectrum-ProgressBar--sideLabel .spectrum-ProgressBar-track
	flex: 1

# ==== Mod hooks read by this file (generated by `bun run styles`) ====
#
# Spectrum's --mod-* custom properties are override hooks: nothing declares them, so every
# read here falls through to the --spectrum-* token behind it until an app — or the docs Mods
# panel, which sets them on the wrapper — gives one a value on the element or an ancestor.
# Declaring them here with a value of their own would shadow those overrides, so this is a
# list of what the file reads, not a declaration of it.
#
# Its own:
#   --mod-meter-inline-size
#   --mod-meter-max-width
#   --mod-meter-min-width
#
# Another component's, read through this one:
#   --mod-progressbar-animation-duration-indeterminate
#   --mod-progressbar-animation-ease-in-out-indeterminate
#   --mod-progressbar-fill-color
#   --mod-progressbar-fill-color-white
#   --mod-progressbar-fill-size-indeterminate
#   --mod-progressbar-font-size
#   --mod-progressbar-label-and-value-color-white
#   --mod-progressbar-line-height
#   --mod-progressbar-line-height-cjk
#   --mod-progressbar-max-size
#   --mod-progressbar-min-size
#   --mod-progressbar-size-default
#   --mod-progressbar-spacing-label-to-progressbar
#   --mod-progressbar-spacing-label-to-text
#   --mod-progressbar-spacing-top-to-text
#   --mod-progressbar-text-color
#   --mod-progressbar-thickness
#   --mod-progressbar-track-color
