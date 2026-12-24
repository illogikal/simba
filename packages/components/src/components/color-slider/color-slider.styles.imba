# Spectrum color slider
#
# Every rule this component is drawn with. It started as @spectrum-css/colorslider, converted to
# Imba css by tools/spectrum-to-imba.ts, and is now the component's own: the package is no
# longer read and `bun run styles` no longer rewrites this file. Edit it here.
#
# Copyright Adobe. Licensed under the Apache License, Version 2.0
# <http://www.apache.org/licenses/LICENSE-2.0>. Distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND.

# ---- @spectrum-css/colorslider/dist/index.css

global css @media(forced-colors: active)
	.spectrum-ColorSlider
		--highcontrast-color-slider-border-color: CanvasText
		--highcontrast-color-slider-border-color-disabled: GrayText
		--highcontrast-color-slider-background-color-disabled: Canvas
		forced-color-adjust: none

global css .spectrum-ColorSlider
	--spectrum-color-slider-border-color-default: rgb(var(--spectrum-gray-900-rgb), var(--spectrum-color-slider-border-opacity))
	--mod-colorhandle-hitarea-border-radius: var(--mod-color-slider-handle-hitarea-border-radius, 0px)
	position: relative
	display: block
	min-inline-size: var(--mod-color-slider-minimum-length, var(--spectrum-color-slider-minimum-length))
	inline-size: var(--mod-color-slider-length, var(--spectrum-color-slider-length))
	block-size: var(--mod-color-slider-control-track-width, var(--spectrum-color-control-track-width))
	-webkit-user-select: none
	user-select: none
	cursor: default

global css .spectrum-ColorSlider.is-focused
	z-index: 2

global css .spectrum-ColorSlider.is-disabled
	pointer-events: none

global css .spectrum-ColorSlider.is-disabled .spectrum-ColorSlider-gradient
	display: none

global css .spectrum-ColorSlider--vertical
	display: inline-block
	min-block-size: var(--mod-color-slider-vertical-minimum-height, var(--mod-color-slider-minimum-length, var(--spectrum-color-slider-minimum-length)))
	block-size: var(--mod-color-slider-vertical-height, var(--mod-color-slider-length, var(--spectrum-color-slider-length)))
	min-inline-size: 0
	inline-size: var(--mod-color-slider-vertical-control-track-width, var(--mod-color-slider-control-track-height, var(--spectrum-color-control-track-width)))

global css .spectrum-ColorSlider--vertical .spectrum-ColorSlider-handle
	inset-inline-start: 50%
	inset-block-start: 0

global css .spectrum-ColorSlider-handle
	inset-inline-start: 0
	inset-block-start: 50%

global css .spectrum-ColorSlider-checkerboard
	--spectrum-color-slider-border-color-local: var(--highcontrast-color-slider-border-color, var(--mod-color-slider-border-color, var(--spectrum-color-slider-border-color-default)))

global css .spectrum-ColorSlider-checkerboard@before
	content: ""
	z-index: 1
	position: absolute
	inset-block: 0
	inset-inline: 0
	box-shadow: inset 0 0 0 var(--mod-color-slider-border-width, var(--spectrum-color-slider-border-width)) var(--spectrum-color-slider-border-color-local)
	border-radius: var(--mod-color-slider-border-rounding, var(--spectrum-color-slider-border-rounding))

global css .spectrum-ColorSlider.is-disabled .spectrum-ColorSlider-checkerboard
	--spectrum-color-slider-border-color-local: var(--highcontrast-color-slider-border-color-disabled, var(--mod-color-slider-border-color-disabled, var(--spectrum-disabled-background-color)))
	background: var(--highcontrast-color-slider-background-color-disabled, var(--mod-color-slider-background-color-disabled, var(--spectrum-disabled-background-color)))

global css .spectrum-ColorSlider-checkerboard, .spectrum-ColorSlider-gradient
	inline-size: 100%
	block-size: 100%
	border-radius: var(--mod-color-slider-border-rounding, var(--spectrum-color-slider-border-rounding))

global css .spectrum-ColorSlider-gradient@dir(rtl), [dir="rtl"] .spectrum-ColorSlider-gradient
	transform: scaleX(-1)

global css .spectrum-ColorSlider-slider
	opacity: 0
	position: absolute
	inset-block-start: 0
	inset-inline-start: 0
	inline-size: 100%
	block-size: 100%
	z-index: 0
	margin: 0
	pointer-events: none

# ---- What the ColorSlider tag adds to the rules above ----
#
# Everything the ColorSlider adds to Spectrum. Spectrum's own rules are above.

# A handle grows while it is held, the way Spectrum grows a focused one, and shrinks again when
# it is let go — no state to keep.
# Imba marks the element a gesture is on with `_touch_` for the length of the drag: the
# control itself when the press landed on it, the handle when the handle was grabbed.
global css .spectrum-ColorSlider-host .spectrum-ColorSlider._touch_ .spectrum-ColorSlider-handle, .spectrum-ColorSlider-host .spectrum-ColorSlider-handle._touch_
	transform: scale(1.25)

global css @media(prefers-reduced-motion: no-preference)
	global css .spectrum-ColorSlider-host .spectrum-ColorSlider-handle
		transition: transform var(--spectrum-animation-duration-100) ease-out

# A slider asked to fill its column takes the width it is given, rather than its own length.
global css .spectrum-ColorSlider-host.is-full-width
	display: block
	inline-size: 100%

global css .spectrum-ColorSlider-host.is-full-width .spectrum-ColorSlider
	inline-size: 100%

global css .spectrum-ColorSlider-host
	display: inline-block

# What shows through a part-transparent color on an alpha track. Spectrum names the squares
# and leaves the drawing to the page.
global css .spectrum-ColorSlider-checkerboard
	position: absolute
	inset: 0
	overflow: hidden
	background-image: linear-gradient(45deg, var(--spectrum-opacity-checkerboard-square-dark) 25%, rgb(0 0 0 / 0%) 25%), linear-gradient(-45deg, var(--spectrum-opacity-checkerboard-square-dark) 25%, rgb(0 0 0 / 0%) 25%), linear-gradient(45deg, rgb(0 0 0 / 0%) 75%, var(--spectrum-opacity-checkerboard-square-dark) 75%), linear-gradient(-45deg, rgb(0 0 0 / 0%) 75%, var(--spectrum-opacity-checkerboard-square-dark) 75%)
	background-size: 16px 16px
	background-position: 0 0, 0 8px, 8px -8px, -8px 0px
	background-color: var(--spectrum-opacity-checkerboard-square-light)

# Pressing anywhere on it moves the handle there, so the whole of it shows the hand. Spectrum
# gives it the arrow; a disabled one keeps that.
global css .spectrum-ColorSlider
	cursor: pointer

global css .spectrum-ColorSlider.is-disabled
	cursor: default

# The range inputs lie over the whole surface (invisibly, for the keyboard and screen
# readers), so they take the cursor from it rather than showing the browser's own arrow.
global css .spectrum-ColorSlider .spectrum-ColorSlider-slider
	cursor: inherit

# ==== Mod hooks read by this file (generated by `bun run styles`) ====
#
# Spectrum's --mod-* custom properties are override hooks: nothing declares them, so every
# read here falls through to the --spectrum-* token behind it until an app — or the docs Mods
# panel, which sets them on the wrapper — gives one a value on the element or an ancestor.
# Declaring them here with a value of their own would shadow those overrides, so this is a
# list of what the file reads, not a declaration of it.
#
# Its own:
#   --mod-color-slider-background-color-disabled
#   --mod-color-slider-border-color
#   --mod-color-slider-border-color-disabled
#   --mod-color-slider-border-rounding
#   --mod-color-slider-border-width
#   --mod-color-slider-control-track-height
#   --mod-color-slider-control-track-width
#   --mod-color-slider-handle-hitarea-border-radius
#   --mod-color-slider-length
#   --mod-color-slider-minimum-length
#   --mod-color-slider-vertical-control-track-width
#   --mod-color-slider-vertical-height
#   --mod-color-slider-vertical-minimum-height
