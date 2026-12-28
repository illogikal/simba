# Spectrum color wheel
#
# Every rule this component is drawn with. It started as @spectrum-css/colorwheel, converted to
# Imba css by tools/spectrum-to-imba.ts, and is now the component's own: the package is no
# longer read and `bun run styles` no longer rewrites this file. Edit it here.
#
# Copyright Adobe. Licensed under the Apache License, Version 2.0
# <http://www.apache.org/licenses/LICENSE-2.0>. Distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND.

# ---- @spectrum-css/colorwheel/dist/index.css

global css .spectrum-ColorWheel
	--spectrum-colorwheel-border-color: var(--spectrum-transparent-black-300)

global css @media(forced-colors: active)
	.spectrum-ColorWheel
		--highcontrast-colorwheel-border-color-disabled: GrayText
		--highcontrast-colorwheel-fill-color-disabled: Canvas
		forced-color-adjust: none

global css .spectrum-ColorWheel
	--spectrum-colorwheel-width: var(--mod-colorwheel-width, var(--spectrum-color-wheel-width))
	--spectrum-colorwheel-height: var(--mod-colorwheel-height, var(--spectrum-color-wheel-width))
	--spectrum-colorwheel-fill-color-disabled: var(--mod-colorwheel-fill-color-disabled, var(--spectrum-disabled-background-color))
	--spectrum-colorwheel-border-width: var(--mod-colorwheel-border-width, var(--spectrum-border-width-100))
	--spectrum-colorwheel-track-width: var(--mod-colorwheel-track-width, var(--spectrum-color-control-track-width))
	--_track-width: var(--spectrum-colorwheel-track-width)
	--_border-width: var(--spectrum-colorwheel-border-width)
	position: relative
	display: block
	min-inline-size: var(--mod-colorwheel-min-width, var(--spectrum-color-wheel-minimum-width))
	inline-size: var(--spectrum-colorwheel-width)
	block-size: var(--spectrum-colorwheel-height)
	-webkit-user-select: none
	user-select: none
	cursor: default

global css .spectrum-ColorWheel.is-focused
	z-index: 1

global css .spectrum-ColorWheel.is-disabled
	pointer-events: none

global css .spectrum-ColorWheel.is-dragged
	z-index: 1

global css .spectrum-ColorWheel-inner
	display: flex
	position: absolute
	inset-inline-start: 0
	inset-inline-end: 0
	inset-block-start: 0
	inset-block-end: 0
	inline-size: var(--mod-colorwheel-colorarea-container-size, var(--spectrum-colorwheel-colorarea-container-size))
	block-size: var(--mod-colorwheel-colorarea-container-size, var(--spectrum-colorwheel-colorarea-container-size))
	margin: auto

global css .spectrum-ColorWheel-colorarea-container
	block-size: auto
	inline-size: 100%
	display: flex
	align-items: center
	justify-content: center
	margin: var(--mod-colorwheel-colorarea-margin, var(--spectrum-color-wheel-color-area-margin))

global css .spectrum-ColorWheel-slider
	opacity: 0
	position: absolute
	inset-block-start: 0
	inset-inline-start: 0
	inline-size: 100%
	block-size: 100%
	z-index: 0
	margin: 0
	pointer-events: none

global css .spectrum-ColorWheel-handle
	transform: translate(calc(var(--spectrum-colorwheel-width) / 2 - var(--spectrum-colorwheel-track-width) / 2))
	inset-block-start: 50%
	inset-inline: 50%

global css .spectrum-ColorWheel-ColorArea-handle
	inset-block-start: 0
	inset-inline-end: 0

global css .spectrum-ColorWheel-ColorArea-handle@dir(rtl), [dir="rtl"] .spectrum-ColorWheel-ColorArea-handle
	inset-inline-start: 0

global css .spectrum-ColorWheel-border
	position: relative
	background-color: var(--mod-colorwheel-border-color, var(--spectrum-colorwheel-border-color))
	inline-size: var(--spectrum-colorwheel-width)
	block-size: var(--spectrum-colorwheel-height)
	clip-path: path(evenodd, var(--mod-colorwheel-borders-clip-path, var(--spectrum-colorwheel-borders-clip-path)))

global css .spectrum-ColorWheel-border.is-disabled
	background-color: var(--highcontrast-colorwheel-border-color-disabled, var(--spectrum-colorwheel-fill-color-disabled))

global css .spectrum-ColorWheel-wheel
	position: absolute
	background: conic-gradient(from 90deg, red, rgb(255 128 0), rgb(255 255 0), rgb(128 255 0), rgb(0 255 0), rgb(0 255 128), rgb(0 255 255), rgb(0 128 255), rgb(0 0 255), rgb(128 0 255), rgb(255 0 255), rgb(255 0 128), red)
	inset-block: var(--spectrum-colorwheel-border-width)
	inset-inline: var(--spectrum-colorwheel-border-width)
	clip-path: path(evenodd, var(--mod-colorwheel-clip-path, var(--spectrum-colorwheel-clip-path)))

global css .spectrum-ColorWheel-wheel.is-disabled
	pointer-events: none
	background: var(--highcontrast-colorwheel-fill-color-disabled, var(--spectrum-colorwheel-fill-color-disabled))

# ---- @spectrum-css/colorwheel/dist/themes/express.css

global css .spectrum.spectrum--express
	--system-color-wheel-border-color: var(--spectrum-transparent-black-200)

# ---- What the ColorWheel tag adds to the rules above ----
#
# Everything the ColorWheel adds to Spectrum. Spectrum's own rules are above.

# A handle grows while it is held, the way Spectrum grows a focused one, and shrinks again when
# it is let go — no state to keep.
# Imba marks the element a gesture is on with `_touch_` for the length of the drag: the
# control itself when the press landed on it, the handle when the handle was grabbed.
global css .spectrum-ColorWheel-host .spectrum-ColorWheel._touch_ .spectrum-ColorWheel-handle, .spectrum-ColorWheel-host .spectrum-ColorWheel-handle._touch_
	transform: scale(1.25)

global css @media(prefers-reduced-motion: no-preference)
	global css .spectrum-ColorWheel-host .spectrum-ColorWheel-handle
		transition: transform var(--spectrum-animation-duration-100) ease-out

global css .spectrum-ColorWheel-host
	display: inline-block

# Spectrum clips its ring with a path drawn for one size of wheel. A mask cut from the track
# width holds at any size, and leaves the hole in the middle free for what is nested there.
global css .spectrum-ColorWheel-ring
	position: absolute
	inset: 0
	clip-path: none
	border-radius: 100%
	mask: radial-gradient(circle at center, rgb(0 0 0 / 0%) calc(50% - var(--spectrum-colorwheel-track-width)), #000 calc(50% - var(--spectrum-colorwheel-track-width)))

global css .spectrum-ColorWheel.is-disabled .spectrum-ColorWheel-ring
	background: var(--highcontrast-colorwheel-fill-color-disabled, var(--spectrum-colorwheel-fill-color-disabled))

# The hairline on both edges of the ring, which is what keeps a pale hue from floating off a
# pale page.
global css .spectrum-ColorWheel-border
	position: absolute
	inset: 0
	clip-path: none
	border-radius: 100%
	pointer-events: none
	box-shadow: inset 0 0 0 var(--spectrum-colorwheel-border-width) var(--spectrum-colorwheel-border-color)
	mask: radial-gradient(circle at center, rgb(0 0 0 / 0%) calc(50% - var(--spectrum-colorwheel-track-width)), #000 calc(50% - var(--spectrum-colorwheel-track-width)))

# What is nested inside a wheel — a color area, usually — sits in the hole, as the square that
# fits inside the circle: the diameter less the ring, over the square root of two.
# Spectrum's own rule above also pins the far edges (`inset… 0`) with `margin: auto`; left in
# place, those pulled the square off the middle by a quarter of the difference between it and the
# half-wheel — 2px at 240px, 8px when the wheel is drawn bigger than its square needs.
global css .spectrum-ColorWheel-host .spectrum-ColorWheel-inner
	position: absolute
	inset-block-start: 50%
	inset-inline-start: 50%
	inset-block-end: auto
	inset-inline-end: auto
	margin: 0
	transform: translate(-50%, -50%)
	display: flex
	align-items: center
	justify-content: center
	inline-size: calc((var(--spectrum-colorwheel-width) - var(--spectrum-colorwheel-track-width) * 2) / 1.414)
	block-size: calc((var(--spectrum-colorwheel-height) - var(--spectrum-colorwheel-track-width) * 2) / 1.414)

# A component nested in the hole is a custom element with a height of its own to work out, and
# a `block-size: 100%` inside it would resolve against nothing. This gives it the hole.
global css .spectrum-ColorWheel-host .spectrum-ColorWheel-inner > *
	inline-size: 100%
	block-size: 100%

# Pressing anywhere on it moves the handle there, so the whole of it shows the hand. Spectrum
# gives it the arrow; a disabled one keeps that.
global css .spectrum-ColorWheel
	cursor: pointer

global css .spectrum-ColorWheel.is-disabled
	cursor: default

# The range inputs lie over the whole surface (invisibly, for the keyboard and screen
# readers), so they take the cursor from it rather than showing the browser's own arrow.
global css .spectrum-ColorWheel .spectrum-ColorWheel-slider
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
#   --mod-colorwheel-border-color
#   --mod-colorwheel-border-width
#   --mod-colorwheel-borders-clip-path
#   --mod-colorwheel-clip-path
#   --mod-colorwheel-colorarea-container-size
#   --mod-colorwheel-colorarea-margin
#   --mod-colorwheel-fill-color-disabled
#   --mod-colorwheel-height
#   --mod-colorwheel-min-width
#   --mod-colorwheel-track-width
#   --mod-colorwheel-width
