# Spectrum color handle
#
# Copied from @spectrum-css/colorhandle@10.2.0 (dist/index.css) and converted
# to Imba css by tools/spectrum-to-imba.ts. Regenerate with `bun run styles` after
# updating the package instead of editing this part. A component's own rules go in the
# "# ==== Local styles" section at the end, if the file has one: regenerating keeps it.
#
# Copyright Adobe. Licensed under the Apache License, Version 2.0
# <http://www.apache.org/licenses/LICENSE-2.0>. Distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND.

# ---- @spectrum-css/colorhandle/dist/index.css

global css @media(forced-colors: active)
	.spectrum-ColorHandle
		forced-color-adjust: none
	.spectrum-ColorHandle.is-disabled
		--highcontrast-colorhandle-border-color-disabled: GrayText
		--highcontrast-colorhandle-fill-color-disabled: Canvas

global css .spectrum-ColorHandle
	--spectrum-colorhandle-outer-border-color: rgb(var(--spectrum-black-rgb), var(--spectrum-color-handle-outer-border-opacity))
	--spectrum-colorhandle-outer-border-width: var(--spectrum-color-handle-outer-border-width)
	--spectrum-colorhandle-inner-border-color: rgb(var(--spectrum-black-rgb), var(--spectrum-color-handle-inner-border-opacity))
	--mod-opacity-checkerboard-position: 50%
	display: block
	position: absolute
	z-index: 1
	box-sizing: border-box
	inline-size: var(--mod-colorhandle-size, var(--spectrum-color-handle-size))
	block-size: var(--mod-colorhandle-size, var(--spectrum-color-handle-size))
	margin-inline: calc(var(--mod-colorhandle-size, var(--spectrum-color-handle-size)) / 2 * -1)
	margin-block: calc(var(--mod-colorhandle-size, var(--spectrum-color-handle-size)) / 2 * -1)
	border-width: var(--mod-colorhandle-border-width, var(--spectrum-color-handle-border-width))
	border-color: var(--mod-colorhandle-border-color, var(--spectrum-white))
	border-style: solid
	box-shadow: 0 0 0 var(--mod-colorhandle-outer-border-width, var(--spectrum-colorhandle-outer-border-width)) var(--mod-colorhandle-outer-border-color, var(--spectrum-colorhandle-outer-border-color))
	border-radius: 100%
	transition-property: all
	transition-duration: var(--mod-colorhandle-animation-duration, var(--spectrum-animation-duration-100))
	transition-timing-function: ease
	transition-delay: var(--mod-colorhandle-animation-easing, ease-in-out)

global css .spectrum-ColorHandle@after
	content: ""
	inset-inline: calc(50% - var(--mod-colorhandle-hitarea-size, var(--spectrum-color-control-track-width)) / 2)
	inset-block: calc(50% - var(--mod-colorhandle-hitarea-size, var(--spectrum-color-control-track-width)) / 2)
	position: absolute
	display: block
	inline-size: var(--mod-colorhandle-hitarea-size, var(--spectrum-color-control-track-width))
	block-size: var(--mod-colorhandle-hitarea-size, var(--spectrum-color-control-track-width))
	border-radius: var(--mod-colorhandle-hitarea-border-radius, 100%)

global css .spectrum-ColorHandle.is-focused, .spectrum-ColorHandle@focus-visible
	inline-size: var(--mod-colorhandle-focused-size, var(--spectrum-color-handle-size-key-focus))
	block-size: var(--mod-colorhandle-focused-size, var(--spectrum-color-handle-size-key-focus))
	margin-inline: calc(var(--mod-colorhandle-size, var(--spectrum-color-handle-size)) * -1)
	margin-block: calc(var(--mod-colorhandle-size, var(--spectrum-color-handle-size)) * -1)
	outline: none

global css .spectrum-ColorHandle.is-disabled
	pointer-events: none
	border-color: var(--highcontrast-colorhandle-border-color-disabled, var(--mod-colorhandle-border-color-disabled, var(--spectrum-disabled-content-color)))
	background: var(--highcontrast-colorhandle-fill-color-disabled, var(--mod-colorhandle-fill-color-disabled, var(--spectrum-disabled-background-color)))
	box-shadow: none

global css .spectrum-ColorHandle.is-disabled .spectrum-ColorHandle-inner
	display: none

global css .spectrum-ColorHandle-inner
	border-radius: 100%
	inline-size: 100%
	block-size: 100%
	box-shadow: inset 0 0 0 var(--mod-colorhandle-inner-border-width, var(--spectrum-color-handle-inner-border-width)) var(--mod-colorhandle-inner-border-color, var(--spectrum-colorhandle-inner-border-color))
	background-color: var(--spectrum-picked-color)

# ==== Local styles of the ColorHandle tag (kept by `bun run styles`) ====
#
# Everything the ColorHandle adds to Spectrum. Spectrum's own rules are above.

global css .isn-ColorHandle
	# Spectrum's own rules give the handle its size, its border and its shadow; it is the
	# element they are written for. (An earlier `display: contents` here landed on the same
	# element and left the handle with no box at all — 0 by 0, invisible.)
	box-sizing: border-box

# What shows through a part-transparent colour: the squares go on the handle itself, under the
# element Spectrum paints the colour onto. (As a div of its own it would have to be positioned,
# and a positioned box paints over its unpositioned siblings — which is the colour.)
global css .isn-ColorHandle
	background-image: linear-gradient(45deg, var(--spectrum-opacity-checkerboard-square-dark) 25%, rgb(0 0 0 / 0%) 25%), linear-gradient(-45deg, var(--spectrum-opacity-checkerboard-square-dark) 25%, rgb(0 0 0 / 0%) 25%), linear-gradient(45deg, rgb(0 0 0 / 0%) 75%, var(--spectrum-opacity-checkerboard-square-dark) 75%), linear-gradient(-45deg, rgb(0 0 0 / 0%) 75%, var(--spectrum-opacity-checkerboard-square-dark) 75%)
	background-size: 8px 8px
	background-position: 0 0, 0 4px, 4px -4px, -4px 0px
	background-color: var(--spectrum-opacity-checkerboard-square-light)

# ==== Mod hooks read by this file (generated by `bun run styles`) ====
#
# Spectrum's --mod-* custom properties are override hooks: nothing declares them, so every
# read here falls through to the --spectrum-* token behind it until an app — or the docs Mods
# panel, which sets them on the wrapper — gives one a value on the element or an ancestor.
# Declaring them here with a value of their own would shadow those overrides, so this is a
# list of what the file reads, not a declaration of it.
#
# Its own:
#   --mod-colorhandle-animation-duration
#   --mod-colorhandle-animation-easing
#   --mod-colorhandle-border-color
#   --mod-colorhandle-border-color-disabled
#   --mod-colorhandle-border-width
#   --mod-colorhandle-fill-color-disabled
#   --mod-colorhandle-focused-size
#   --mod-colorhandle-hitarea-border-radius
#   --mod-colorhandle-hitarea-size
#   --mod-colorhandle-inner-border-color
#   --mod-colorhandle-inner-border-width
#   --mod-colorhandle-outer-border-color
#   --mod-colorhandle-outer-border-width
#   --mod-colorhandle-size
