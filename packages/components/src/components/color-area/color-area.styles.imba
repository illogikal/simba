# Spectrum color area
#
# Every rule this component is drawn with. It started as @spectrum-css/colorarea, converted to
# Imba css by tools/spectrum-to-imba.ts, and is now the component's own: the package is no
# longer read and `bun run styles` no longer rewrites this file. Edit it here.
#
# Copyright Adobe. Licensed under the Apache License, Version 2.0
# <http://www.apache.org/licenses/LICENSE-2.0>. Distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND.

# ---- @spectrum-css/colorarea/dist/index.css

global css @media(forced-colors: active)
	.spectrum-ColorArea
		--highcontrast-colorarea-border-color-disabled: GrayText
		--highcontrast-colorarea-border-color: Canvas
		--highcontrast-colorarea-fill-color-disabled: Canvas
	.spectrum-ColorArea-gradient, .spectrum-ColorArea.is-disabled, .spectrum-ColorHandle-color
		forced-color-adjust: none

global css .spectrum-ColorArea
	--spectrum-colorarea-border-color: rgb(0 0 0 / 10%)
	position: relative
	display: inline-block
	cursor: default
	-webkit-user-select: none
	user-select: none
	min-inline-size: var(--mod-colorarea-min-width, var(--spectrum-color-area-minimum-width))
	min-block-size: var(--mod-colorarea-min-height, var(--spectrum-color-area-minimum-height))
	inline-size: var(--mod-colorarea-width, var(--spectrum-color-area-width))
	block-size: var(--mod-colorarea-height, var(--spectrum-color-area-height))
	box-sizing: border-box
	border-radius: var(--mod-colorarea-border-radius, var(--spectrum-color-area-border-rounding))
	border: var(--mod-colorarea-border-width, var(--spectrum-color-area-border-width)) solid var(--highcontrast-colorarea-border-color, var(--mod-colorarea-border-color, var(--spectrum-colorarea-border-color)))

global css .spectrum-ColorArea.is-focused
	z-index: 1

global css .spectrum-ColorArea.is-disabled
	pointer-events: none
	background: var(--highcontrast-colorarea-fill-color-disabled, var(--mod-colorarea-disabled-background-color, var(--spectrum-disabled-background-color)))
	border: var(--mod-colorarea-border-width, var(--spectrum-color-area-border-width)) solid var(--highcontrast-colorarea-border-color-disabled)

global css .spectrum-ColorArea.is-disabled .spectrum-ColorArea-gradient
	display: none

global css .spectrum-ColorArea-handle
	transform: translate(calc(var(--mod-colorarea-width, var(--spectrum-color-area-width)) - var(--spectrum-color-area-border-width)))
	inset-block-start: 0

global css .spectrum-ColorArea-handle@dir(rtl), [dir="rtl"] .spectrum-ColorArea-handle
	inset-inline-end: 0

global css .spectrum-ColorArea-gradient
	inline-size: 100%
	block-size: 100%
	border-radius: var(--mod-colorarea-border-radius, var(--spectrum-color-area-border-rounding))

global css .spectrum-ColorArea-slider
	opacity: 0
	position: absolute
	inset-block-start: 0
	inset-inline-start: 0
	inline-size: 100%
	block-size: 100%
	z-index: 0
	margin: 0
	pointer-events: none

# ---- What the ColorArea tag adds to the rules above ----
#
# Everything the ColorArea adds to Spectrum. Spectrum's own rules are above.

# A handle grows while it is held, the way Spectrum grows a focused one, and shrinks again when
# it is let go — no state to keep.
# Imba marks the element a gesture is on with `_touch_` for the length of the drag: the
# control itself when the press landed on it, the handle when the handle was grabbed.
global css .spectrum-ColorArea-host .spectrum-ColorArea._touch_ .spectrum-ColorArea-handle, .spectrum-ColorArea-host .spectrum-ColorArea-handle._touch_
	transform: scale(1.25)

global css @media(prefers-reduced-motion: no-preference)
	global css .spectrum-ColorArea-host .spectrum-ColorArea-handle
		transition: transform var(--spectrum-animation-duration-100) ease-out

global css .spectrum-ColorArea-host
	display: inline-block

# Spectrum pushes an unplaced handle to the right-hand edge; this one is placed, by a left and
# a top of its own, so that reach is cancelled.
global css .spectrum-ColorArea-host .spectrum-ColorArea-handle
	transform: none

# OKLCH is painted pixel by pixel into a small canvas and stretched: its gamut edge is a curve
# that no pair of gradients follows. The browser smooths it on the way up.
global css .spectrum-ColorArea-canvas
	display: block
	inline-size: 100%
	block-size: 100%
	border-radius: inherit

# A painted square draws on the canvas over this element, so Spectrum's own two gradients
# would only show through at the edges. (This matched `--oklch` before okhsv arrived, a class
# the tag has never set — the rule did nothing, and `--painted` is the one it meant.)
global css .spectrum-ColorArea--painted .spectrum-ColorArea-gradient
	background: none

# Pressing anywhere on it moves the handle there, so the whole of it shows the hand. Spectrum
# gives it the arrow; a disabled one keeps that.
global css .spectrum-ColorArea
	cursor: pointer

global css .spectrum-ColorArea.is-disabled
	cursor: default

# The range inputs lie over the whole surface (invisibly, for the keyboard and screen
# readers), so they take the cursor from it rather than showing the browser's own arrow.
global css .spectrum-ColorArea .spectrum-ColorArea-slider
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
#   --mod-colorarea-border-color
#   --mod-colorarea-border-radius
#   --mod-colorarea-border-width
#   --mod-colorarea-disabled-background-color
#   --mod-colorarea-height
#   --mod-colorarea-min-height
#   --mod-colorarea-min-width
#   --mod-colorarea-width
