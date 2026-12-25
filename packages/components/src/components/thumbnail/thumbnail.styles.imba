# Spectrum thumbnail
#
# Copied from @spectrum-css/thumbnail@8.2.0 (dist/index.css, dist/themes/express.css) and converted
# to Imba css by tools/spectrum-to-imba.ts. Regenerate with `bun run styles` after
# updating the package instead of editing this part. A component's own rules go in the
# "# ==== Local styles" section at the end, if the file has one: regenerating keeps it.
#
# Copyright Adobe. Licensed under the Apache License, Version 2.0
# <http://www.apache.org/licenses/LICENSE-2.0>. Distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND.

# ---- @spectrum-css/thumbnail/dist/index.css

global css .spectrum-Thumbnail
	--spectrum-thumbnail-border-radius: 2px

global css .spectrum-Thumbnail, .spectrum-Thumbnail--size500
	--spectrum-thumbnail-sized-size: var(--spectrum-thumbnail-size-500)

global css .spectrum-Thumbnail--size50
	--spectrum-thumbnail-sized-size: var(--spectrum-thumbnail-size-50)

global css .spectrum-Thumbnail--size75
	--spectrum-thumbnail-sized-size: var(--spectrum-thumbnail-size-75)

global css .spectrum-Thumbnail--size100
	--spectrum-thumbnail-sized-size: var(--spectrum-thumbnail-size-100)

global css .spectrum-Thumbnail--size200
	--spectrum-thumbnail-sized-size: var(--spectrum-thumbnail-size-200)

global css .spectrum-Thumbnail--size300
	--spectrum-thumbnail-sized-size: var(--spectrum-thumbnail-size-300)

global css .spectrum-Thumbnail--size400
	--spectrum-thumbnail-sized-size: var(--spectrum-thumbnail-size-400)

global css .spectrum-Thumbnail--size600
	--spectrum-thumbnail-sized-size: var(--spectrum-thumbnail-size-600)

global css .spectrum-Thumbnail--size700
	--spectrum-thumbnail-sized-size: var(--spectrum-thumbnail-size-700)

global css .spectrum-Thumbnail--size800
	--spectrum-thumbnail-sized-size: var(--spectrum-thumbnail-size-800)

global css .spectrum-Thumbnail--size900
	--spectrum-thumbnail-sized-size: var(--spectrum-thumbnail-size-900)

global css .spectrum-Thumbnail--size1000
	--spectrum-thumbnail-sized-size: var(--spectrum-thumbnail-size-1000)

global css .spectrum-Thumbnail
	--spectrum-thumbnail-size: var(--mod-thumbnail-size, var(--spectrum-thumbnail-sized-size))
	--spectrum-thumbnail-border-color: var(--highcontrast-thumbnail-border-color, var(--mod-thumbnail-border-color, rgb(var(--spectrum-gray-800-rgb), var(--spectrum-thumbnail-border-opacity))))
	--spectrum-thumbnail-border-color-selected: var(--highcontrast-thumbnail-border-color-selected, var(--mod-thumbnail-border-color-selected, var(--spectrum-accent-color-800)))
	--spectrum-thumbnail-border-width: var(--mod-thumbnail-border-width, var(--spectrum-border-width-100))
	--spectrum-thumbnail-border-width-selected: var(--mod-thumbnail-border-width-selected, var(--spectrum-border-width-200))
	--spectrum-thumbnail-border-radius-default: var(--mod-thumbnail-border-radius, var(--spectrum-thumbnail-border-radius))
	--spectrum-thumbnail-layer-border-color-inner: var(--highcontrast-thumbnail-layer-border-color-inner, var(--mod-thumbnail-layer-border-color-inner, var(--spectrum-white)))
	--spectrum-thumbnail-layer-border-color-outer: var(--highcontrast-thumbnail-layer-border-color-outer, var(--mod-thumbnail-layer-border-color-outer, var(--spectrum-gray-500)))
	--spectrum-thumbnail-layer-border-width-inner: var(--mod-thumbnail-layer-border-width-inner, var(--spectrum-border-width-400))
	--spectrum-thumbnail-layer-border-width-outer: var(--mod-thumbnail-layer-border-width-outer, var(--spectrum-border-width-100))
	--spectrum-thumbnail-focus-indicator-thickness: var(--mod-thumbnail-focus-indicator-thickness, var(--spectrum-focus-indicator-thickness))
	--spectrum-thumbnail-focus-indicator-gap: var(--mod-thumbnail-focus-indicator-gap, var(--spectrum-focus-indicator-gap))
	--spectrum-thumbnail-focus-indicator-color: var(--highcontrast-thumbnail-focus-indicator-color, var(--mod-thumbnail-focus-indicator-color, var(--spectrum-focus-indicator-color)))
	--spectrum-thumbnail-color-opacity-disabled: var(--spectrum-thumbnail-opacity-disabled)
	position: relative
	margin: 0
	padding: 0
	display: block
	inline-size: var(--spectrum-thumbnail-size)
	block-size: var(--spectrum-thumbnail-size)
	overflow: hidden
	z-index: 0

global css .spectrum-Thumbnail, .spectrum-Thumbnail@before
	border-radius: var(--spectrum-thumbnail-border-radius-default)

global css .spectrum-Thumbnail@before
	content: ""
	z-index: 2
	position: absolute
	inline-size: 100%
	block-size: 100%
	box-shadow: inset 0 0 0 var(--spectrum-thumbnail-border-width) var(--spectrum-thumbnail-border-color)

global css .spectrum-Thumbnail.is-disabled
	opacity: var(--mod-thumbnail-color-opacity-disabled, var(--spectrum-thumbnail-color-opacity-disabled))

global css .spectrum-Thumbnail.is-focused
	overflow: visible

global css .spectrum-Thumbnail.is-focused@after
	content: ""
	border-style: solid
	border-width: var(--spectrum-thumbnail-focus-indicator-thickness)
	border-color: var(--spectrum-thumbnail-focus-indicator-color)
	border-radius: var(--spectrum-thumbnail-border-radius-default)
	position: absolute
	inset-inline-start: calc((var(--spectrum-thumbnail-focus-indicator-gap) + var(--spectrum-thumbnail-focus-indicator-thickness)) * -1)
	inset-inline-end: calc((var(--spectrum-thumbnail-focus-indicator-gap) + var(--spectrum-thumbnail-focus-indicator-thickness)) * -1)
	inset-block-end: calc((var(--spectrum-thumbnail-focus-indicator-gap) + var(--spectrum-thumbnail-focus-indicator-thickness)) * -1)
	inset-block-start: calc((var(--spectrum-thumbnail-focus-indicator-gap) + var(--spectrum-thumbnail-focus-indicator-thickness)) * -1)

global css .spectrum-Thumbnail.is-focused .spectrum-Thumbnail-image-wrapper
	overflow: hidden
	border-radius: var(--spectrum-thumbnail-border-radius-default)

global css .spectrum-Thumbnail-layer
	border-style: solid
	border-width: var(--spectrum-thumbnail-layer-border-width-outer)
	border-color: var(--spectrum-thumbnail-layer-border-color-outer)
	box-sizing: border-box
	display: flex
	align-items: center
	justify-content: center

global css .spectrum-Thumbnail-layer@before
	content: none

global css .spectrum-Thumbnail-layer.is-selected
	outline-style: solid
	outline-color: var(--spectrum-thumbnail-border-color-selected)
	outline-width: var(--spectrum-thumbnail-border-width-selected)
	outline-offset: calc(var(--spectrum-thumbnail-border-width-selected) - var(--spectrum-thumbnail-layer-border-width-inner))

global css .spectrum-Thumbnail-layer-inner
	display: flex
	align-items: center
	justify-content: center
	inline-size: calc(var(--spectrum-thumbnail-size) - var(--spectrum-thumbnail-layer-border-width-inner) * 2)
	block-size: calc(var(--spectrum-thumbnail-size) - var(--spectrum-thumbnail-layer-border-width-inner) * 2)
	outline-style: solid
	outline-color: var(--spectrum-thumbnail-layer-border-color-inner)
	outline-width: calc(var(--spectrum-thumbnail-layer-border-width-inner) - var(--spectrum-thumbnail-layer-border-width-outer))

global css .spectrum-Thumbnail-image-wrapper
	display: flex
	align-items: center
	justify-content: center
	inline-size: 100%
	block-size: 100%

global css .spectrum-Thumbnail-image
	position: relative
	max-inline-size: 100%
	max-block-size: 100%
	z-index: 1

global css .spectrum-Thumbnail--cover .spectrum-Thumbnail-image
	block-size: 100%
	inline-size: 100%
	object-fit: cover
	object-position: center

global css .spectrum-Thumbnail-background
	position: absolute
	z-index: 0
	inset-inline-start: 0
	inset-block-start: 0
	inset-inline-end: 0
	inset-block-end: 0
	block-size: 100%
	inline-size: 100%
	background-size: cover
	background-position: 50%
	border-radius: var(--spectrum-thumbnail-border-radius-default)

global css @media(forced-colors: active)
	.spectrum-Thumbnail
		--highcontrast-thumbnail-border-color-selected: Highlight
		--highcontrast-thumbnail-focus-indicator-color: Highlight
		--highcontrast-thumbnail-border-color: CanvasText
		--highcontrast-thumbnail-layer-border-color-inner: Canvas
		--highcontrast-thumbnail-layer-border-color-outer: CanvasText
		forced-color-adjust: none

# ---- @spectrum-css/thumbnail/dist/themes/express.css

global css .spectrum.spectrum--express
	--system-thumbnail-border-radius: var(--spectrum-corner-radius-75)

# ==== Local styles of the Thumbnail tag (kept by `bun run styles`) ====
#
# Everything the Thumbnail adds to Spectrum. Spectrum's own rules are above.

global css .spectrum-Thumbnail
	display: inline-block

# Spectrum draws a selected state only for a layer thumbnail. A plain or a backgrounded one
# takes the same ring, from the same tokens (so `--mod-thumbnail-border-color-selected` and
# `--mod-thumbnail-border-width-selected` reach it), drawn just outside its corners.
global css .spectrum-Thumbnail.is-selected@not(.spectrum-Thumbnail-layer)
	outline-style: solid
	outline-color: var(--spectrum-thumbnail-border-color-selected)
	outline-width: var(--spectrum-thumbnail-border-width-selected)
	outline-offset: 0

# ==== Mod hooks read by this file (generated by `bun run styles`) ====
#
# Spectrum's --mod-* custom properties are override hooks: nothing declares them, so every
# read here falls through to the --spectrum-* token behind it until an app — or the docs Mods
# panel, which sets them on the wrapper — gives one a value on the element or an ancestor.
# Declaring them here with a value of their own would shadow those overrides, so this is a
# list of what the file reads, not a declaration of it.
#
# Its own:
#   --mod-thumbnail-border-color
#   --mod-thumbnail-border-color-selected
#   --mod-thumbnail-border-radius
#   --mod-thumbnail-border-width
#   --mod-thumbnail-border-width-selected
#   --mod-thumbnail-color-opacity-disabled
#   --mod-thumbnail-focus-indicator-color
#   --mod-thumbnail-focus-indicator-gap
#   --mod-thumbnail-focus-indicator-thickness
#   --mod-thumbnail-layer-border-color-inner
#   --mod-thumbnail-layer-border-color-outer
#   --mod-thumbnail-layer-border-width-inner
#   --mod-thumbnail-layer-border-width-outer
#   --mod-thumbnail-size
