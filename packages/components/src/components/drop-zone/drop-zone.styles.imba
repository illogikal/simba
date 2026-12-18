# Spectrum drop zone
#
# Copied from @spectrum-css/dropzone@8.2.0 (dist/index.css, dist/themes/express.css),
# @spectrum-css/illustratedmessage@9.2.0 (dist/index.css) and converted
# to Imba css by tools/spectrum-to-imba.ts. Regenerate with `bun run styles` after
# updating the package instead of editing this part. A component's own rules go in the
# "# ==== Local styles" section at the end, if the file has one: regenerating keeps it.
#
# Copyright Adobe. Licensed under the Apache License, Version 2.0
# <http://www.apache.org/licenses/LICENSE-2.0>. Distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND.

# ---- @spectrum-css/dropzone/dist/index.css

global css .spectrum-DropZone
	--spectrum-drop-zone-border-color: var(--spectrum-gray-200)
	--spectrum-drop-zone-border-width: var(--spectrum-border-width-200)
	--spectrum-drop-zone-background-color: var(--spectrum-drop-zone-background-color-rgb)
	--spectrum-drop-zone-border-color-hover: var(--spectrum-accent-visual-color)
	--spectrum-drop-zone-illustration-color: var(--spectrum-neutral-visual-color)
	--spectrum-drop-zone-content-background-color: var(--spectrum-accent-visual-color)
	--mod-illustrated-message-content-maximum-width: var(--mod-drop-zone-content-maximum-width, var(--spectrum-drop-zone-content-maximum-width))
	--mod-illustrated-message-illustration-color: var(--mod-drop-zone-illustration-color, var(--spectrum-drop-zone-illustration-color))
	--mod-illustrated-message-title-to-heading: var(--mod-drop-zone-illustration-to-heading, var(--spectrum-spacing-400))
	--mod-illustrated-message-heading-to-body: var(--mod-drop-zone-heading-to-body, var(--spectrum-spacing-75))
	--mod-illustrated-message-title-font-family: var(--mod-drop-zone-heading-font-family, var(--spectrum-sans-font-family-stack))
	--mod-illustrated-message-title-font-weight: var(--mod-drop-zone-heading-font-weight, var(--spectrum-heading-sans-serif-font-weight))
	--mod-illustrated-message-title-font-style: var(--mod-drop-zone-heading-font-style, var(--spectrum-heading-sans-serif-font-style))
	--mod-illustrated-message-title-font-size: var(--mod-drop-zone-heading-font-size, var(--spectrum-drop-zone-title-size))
	--mod-illustrated-message-title-line-height: var(--mod-drop-zone-heading-line-height, var(--spectrum-heading-line-height))
	--mod-illustrated-message-title-color: var(--mod-drop-zone-heading-color, var(--spectrum-heading-color))
	--mod-illustrated-message-description-position: relative
	--mod-illustrated-message-description-z-index: 1
	--mod-illustrated-message-heading-to-description: 0
	--mod-illustrated-message-description-font-family: var(--mod-drop-zone-body-font-family, var(--spectrum-sans-font-family-stack))
	--mod-illustrated-message-description-font-weight: var(--mod-drop-zone-body-font-weight, var(--spectrum-body-sans-serif-font-weight))
	--mod-illustrated-message-description-font-style: var(--mod-drop-zone-body-font-style, var(--spectrum-body-sans-serif-font-style))
	--mod-illustrated-message-description-font-size: var(--mod-drop-zone-body-font-size, var(--spectrum-drop-zone-body-size))
	--mod-illustrated-message-description-line-height: var(--mod-drop-zone-body-line-height, var(--spectrum-body-line-height))
	--mod-illustrated-message-description-color: var(--mod-drop-zone-body-color, var(--spectrum-body-color))
	--mod-actionbutton-font-size: var(--mod-drop-zone-content-font-size, var(--spectrum-font-size-300))
	--mod-actionbutton-label-color: var(--mod-drop-zone-content-color, var(--spectrum-white))
	--mod-actionbutton-edge-to-text: var(--mod-drop-zone-content-edge-to-text, var(--spectrum-component-edge-to-text-300))
	box-sizing: border-box
	inline-size: var(--mod-drop-zone-width, var(--spectrum-drop-zone-width))
	padding: calc(var(--mod-drop-zone-padding, var(--spectrum-spacing-400)) - var(--mod-drop-zone-border-width, var(--spectrum-drop-zone-border-width)))
	text-align: center
	border-color: var(--mod-drop-zone-border-color, var(--spectrum-drop-zone-border-color))
	border-width: var(--mod-drop-zone-border-width, var(--spectrum-drop-zone-border-width))
	border-radius: var(--mod-drop-zone-corner-radius, var(--spectrum-corner-radius-100))
	border-style: var(--mod-drop-zone-border-style, dashed)
	background-color: var(--mod-drop-zone-background-color, var(--spectrum-drop-zone-background-color))
	background-size: cover

global css .spectrum-DropZone@lang(ja), .spectrum-DropZone@lang(ko), .spectrum-DropZone@lang(zh)
	--mod-illustrated-message-title-font-size: var(--spectrum-drop-zone-cjk-title-size)

global css .spectrum-DropZone.is-dragged
	--mod-drop-zone-border-style: var(--mod-drop-zone-border-style-dragged, solid)
	--mod-drop-zone-background-color: rgb(var(--spectrum-drop-zone-background-color), var(--mod-drop-zone-background-color-opacity, var(--spectrum-drop-zone-background-color-opacity)))
	--mod-drop-zone-border-color: var(--highcontrast-drop-zone-border-color-hover, var(--mod-drop-zone-border-color-hover, var(--spectrum-drop-zone-border-color-hover)))
	--mod-illustrated-message-illustration-color: var(--mod-drop-zone-illustration-color-hover, var(--spectrum-accent-visual-color))

global css .spectrum-DropZone.is-filled
	--mod-drop-zone-background-color: rgb(var(--spectrum-drop-zone-background-color), var(--mod-drop-zone-background-color-opacity-filled, var(--spectrum-drop-zone-background-color-opacity-filled)))
	--mod-illustrated-message-display: none

global css .spectrum-DropZone.is-filled.is-dragged
	--mod-drop-zone-content-display: flex

global css .spectrum-DropZone@focus-visible
	--mod-drop-zone-border-style: solid
	--mod-drop-zone-border-color: var(--highcontrast-drop-zone-border-color-hover, var(--mod-drop-zone-border-color-hover, var(--spectrum-drop-zone-border-color-hover)))
	outline: 0

global css .spectrum-DropZone-content
	display: var(--mod-drop-zone-content-display, none)
	block-size: 100%
	align-items: center
	justify-content: center
	position: relative
	z-index: 1

global css .spectrum-DropZone-button
	box-sizing: border-box
	border: none
	block-size: var(--mod-drop-zone-content-height, var(--spectrum-component-height-300))
	max-inline-size: var(--mod-drop-zone-content-max-width, var(--spectrum-drop-zone-content-maximum-width))
	padding-block-start: var(--mod-drop-zone-content-top-to-text, var(--spectrum-component-top-to-text-300))
	padding-block-end: var(--mod-drop-zone-content-bottom-to-text, var(--spectrum-component-bottom-to-text-300))
	font-family: var(--mod-drop-zone-content-font-family, var(--spectrum-sans-font-family-stack))
	font-weight: var(--mod-drop-zone-content-font-weight, var(--spectrum-bold-font-weight))
	font-style: var(--mod-drop-zone-content-font-style, var(--spectrum-default-font-style))
	line-height: var(--mod-drop-zone-content-line-height, var(--spectrum-line-height-100))

global css .spectrum-DropZone-button, .spectrum-DropZone-button@focus
	background-color: var(--mod-drop-zone-content-background-color, var(--spectrum-drop-zone-content-background-color))

global css @media(hover: hover)
	.spectrum-DropZone-button@hover
		background-color: var(--mod-drop-zone-content-background-color, var(--spectrum-drop-zone-content-background-color))

global css @media(forced-colors: active)
	.spectrum-DropZone
		--highcontrast-drop-zone-illustration-color: CanvasText
		--highcontrast-drop-zone-border-color-hover: Highlight
		--highcontrast-illustrated-message-illustration-color: var(--highcontrast-drop-zone-illustration-color)

# ---- @spectrum-css/dropzone/dist/themes/express.css

global css .spectrum.spectrum--express
	--system-drop-zone-border-color: var(--spectrum-gray-300)

# ---- @spectrum-css/illustratedmessage/dist/index.css

global css @media(forced-colors: active)
	.spectrum-IllustratedMessage
		--highcontrast-illustrated-message-illustration-color: CanvasText
		--highcontrast-illustrated-message-illustration-accent-color: Highlight

global css .spectrum-IllustratedMessage
	--spectrum-illustrated-message-description-max-inline-size: var(--spectrum-illustrated-message-maximum-width)
	--spectrum-illustrated-message-heading-max-inline-size: var(--spectrum-illustrated-message-maximum-width)
	--spectrum-illustrated-message-title-to-heading: var(--spectrum-spacing-400)
	--spectrum-illustrated-message-heading-to-description: var(--spectrum-spacing-75)
	--spectrum-illustrated-message-illustration-color: var(--spectrum-neutral-visual-color)
	--spectrum-illustrated-message-illustration-accent-color: var(--spectrum-accent-visual-color)
	--spectrum-illustrated-message-title-font-family: var(--spectrum-sans-font-family-stack)
	--spectrum-illustrated-message-title-font-weight: var(--spectrum-heading-sans-serif-font-weight)
	--spectrum-illustrated-message-title-font-style: var(--spectrum-heading-sans-serif-font-style)
	--spectrum-illustrated-message-title-font-size: var(--spectrum-illustrated-message-title-size)
	--spectrum-illustrated-message-title-line-height: var(--spectrum-heading-line-height)
	--spectrum-illustrated-message-title-color: var(--spectrum-heading-color)
	--spectrum-illustrated-message-description-font-family: var(--spectrum-sans-font-family-stack)
	--spectrum-illustrated-message-description-font-weight: var(--spectrum-body-sans-serif-font-weight)
	--spectrum-illustrated-message-description-font-style: var(--spectrum-body-sans-serif-font-style)
	--spectrum-illustrated-message-description-font-size: var(--spectrum-illustrated-message-body-size)
	--spectrum-illustrated-message-description-line-height: var(--spectrum-body-line-height)
	--spectrum-illustrated-message-description-color: var(--spectrum-body-color)
	block-size: 100%
	display: var(--mod-illustrated-message-display, flex)
	flex-direction: column
	align-items: center
	justify-content: center
	text-align: center
	pointer-events: var(--mod-illustrated-message-pointer-events, auto)
	max-inline-size: var(--mod-illustrated-message-content-maximum-width)

global css .spectrum-IllustratedMessage@lang(ja), .spectrum-IllustratedMessage@lang(ko), .spectrum-IllustratedMessage@lang(zh)
	--spectrum-illustrated-message-title-font-size: var(--spectrum-illustrated-message-cjk-title-size)

global css .spectrum-IllustratedMessage-illustration
	margin-block-end: var(--mod-illustrated-message-title-to-heading, var(--spectrum-illustrated-message-title-to-heading))
	color: var(--highcontrast-illustrated-message-illustration-color, var(--mod-illustrated-message-illustration-color, var(--spectrum-illustrated-message-illustration-color)))
	fill: currentColor
	stroke: currentColor

global css .spectrum-IllustratedMessage-accent
	color: var(--highcontrast-illustrated-message-illustration-accent-color, var(--mod-illustrated-message-illustration-accent-color, var(--spectrum-illustrated-message-illustration-accent-color)))
	fill: currentColor
	stroke: currentColor

global css .spectrum-IllustratedMessage-heading
	font-family: var(--mod-illustrated-message-title-font-family, var(--spectrum-illustrated-message-title-font-family))
	font-weight: var(--mod-illustrated-message-title-font-weight, var(--spectrum-illustrated-message-title-font-weight))
	font-style: var(--mod-illustrated-message-title-font-style, var(--spectrum-illustrated-message-title-font-style))
	font-size: var(--mod-illustrated-message-title-font-size, var(--spectrum-illustrated-message-title-font-size))
	line-height: var(--mod-illustrated-message-title-line-height, var(--spectrum-illustrated-message-title-line-height))
	color: var(--mod-illustrated-message-title-color, var(--spectrum-illustrated-message-title-color))
	max-inline-size: var(--mod-illustrated-message-heading-max-inline-size, var(--spectrum-illustrated-message-heading-max-inline-size))
	margin-block-start: 0
	margin-block-end: var(--mod-illustrated-message-heading-to-body, 0)

global css .spectrum-IllustratedMessage-description
	position: var(--mod-illustrated-message-description-position)
	z-index: var(--mod-illustrated-message-description-z-index)
	pointer-events: var(--mod-illustrated-message-description-pointer-events, auto)
	font-family: var(--mod-illustrated-message-description-font-family, var(--spectrum-illustrated-message-description-font-family))
	font-weight: var(--mod-illustrated-message-description-font-weight, var(--spectrum-illustrated-message-description-font-weight))
	font-style: var(--mod-illustrated-message-description-font-style, var(--spectrum-illustrated-message-description-font-style))
	font-size: var(--mod-illustrated-message-description-font-size, var(--spectrum-illustrated-message-description-font-size))
	line-height: var(--mod-illustrated-message-description-line-height, var(--spectrum-illustrated-message-description-line-height))
	color: var(--mod-illustrated-message-description-color, var(--spectrum-illustrated-message-description-color))
	max-inline-size: var(--mod-illustrated-message-description-max-inline-size, var(--spectrum-illustrated-message-description-max-inline-size))
	margin-block-start: var(--mod-illustrated-message-heading-to-description, var(--spectrum-illustrated-message-heading-to-description))
	margin-block-end: 0

# ==== Local styles of the DropZone tag (kept by `bun run styles`) ====
#
# Everything the DropZone adds to Spectrum. Spectrum's own rules are above.

global css .isn-DropZone
	display: block

# Spectrum draws the dashed border and the states; what it leaves out is the size, since a
# drop zone is as big as the page gives it. This is a sensible floor so one dropped into a
# page with nothing around it is still something you can aim at.
global css .isn-DropZone-area
	min-block-size: var(--mod-drop-zone-min-height, 220px)
	display: grid
	place-items: center

# The file input is the keyboard's way in, so it is not `display: none` — that would take it
# out of the tab order along with the picture. It is the size of nothing instead, inside the
# label that does the talking.
global css .isn-DropZone-pick
	cursor: pointer
	color: var(--mod-drop-zone-link-color, var(--spectrum-accent-content-color-default))
	text-decoration: underline

# A zone with something over it tints its background with the accent colour, which the accent
# text colour then sits on at about 3:1 — axe fails it, and so does anyone reading it in
# daylight. The darker step of the same colour clears 4.5:1 on the tint.
global css .spectrum-DropZone.is-dragged .isn-DropZone-pick
	color: var(--mod-drop-zone-link-color-dragged, var(--spectrum-accent-content-color-down))

global css .isn-DropZone-input
	position: absolute
	inline-size: 1px
	block-size: 1px
	padding: 0
	margin: -1px
	overflow: hidden
	clip-path: inset(50%)
	white-space: nowrap

# A disabled zone takes no drops, so it says so rather than only looking it.
global css .isn-DropZone--disabled
	opacity: var(--mod-drop-zone-disabled-opacity, 0.4)

global css .isn-DropZone--disabled .isn-DropZone-pick
	cursor: default
	pointer-events: none

# What a filled zone shows in place of the message Spectrum hides: the picture, if what came
# was one, and the file's name under it.
global css .isn-DropZone-taken
	display: flex
	flex-direction: column
	align-items: center
	gap: var(--spectrum-spacing-100)

global css .isn-DropZone-filled
	margin: 0
	font-weight: var(--spectrum-bold-font-weight)
	color: var(--spectrum-neutral-content-color-default)

# `contain`, not `cover`: a photo dropped here is being checked, so the whole of it should be
# visible rather than a crop of its middle. The box is the size either way, so a tall photo
# and a wide one leave the layout where it was.
# The clear button sits with the file's name rather than in a corner of the zone: it belongs
# to what was taken, and a zone with nothing in it does not draw one at all.
global css .isn-DropZone-clear
	margin-block-start: var(--spectrum-spacing-75)

# What was turned away. Said in the notice colour rather than the negative one — nothing has
# gone wrong, the zone simply does not take that kind of file.
global css .isn-DropZone-refused
	margin: var(--spectrum-spacing-100) 0 0
	color: var(--mod-drop-zone-refused-color, var(--spectrum-notice-color-900))
	font-size: var(--spectrum-font-size-75)
	text-align: center

global css .isn-DropZone-thumb
	max-inline-size: var(--mod-drop-zone-thumbnail-size, 120px)
	max-block-size: var(--mod-drop-zone-thumbnail-size, 120px)
	object-fit: contain
	border-radius: var(--spectrum-corner-radius-100)
	background: var(--spectrum-gray-100)

# ==== Mod hooks read by this file (generated by `bun run styles`) ====
#
# Spectrum's --mod-* custom properties are override hooks: nothing declares them, so every
# read here falls through to the --spectrum-* token behind it until an app — or the docs Mods
# panel, which sets them on the wrapper — gives one a value on the element or an ancestor.
# Declaring them here with a value of their own would shadow those overrides, so this is a
# list of what the file reads, not a declaration of it.
#
# Its own:
#   --mod-drop-zone-background-color
#   --mod-drop-zone-background-color-opacity
#   --mod-drop-zone-background-color-opacity-filled
#   --mod-drop-zone-body-color
#   --mod-drop-zone-body-font-family
#   --mod-drop-zone-body-font-size
#   --mod-drop-zone-body-font-style
#   --mod-drop-zone-body-font-weight
#   --mod-drop-zone-body-line-height
#   --mod-drop-zone-border-color
#   --mod-drop-zone-border-color-hover
#   --mod-drop-zone-border-style
#   --mod-drop-zone-border-style-dragged
#   --mod-drop-zone-border-width
#   --mod-drop-zone-content-background-color
#   --mod-drop-zone-content-bottom-to-text
#   --mod-drop-zone-content-color
#   --mod-drop-zone-content-display
#   --mod-drop-zone-content-edge-to-text
#   --mod-drop-zone-content-font-family
#   --mod-drop-zone-content-font-size
#   --mod-drop-zone-content-font-style
#   --mod-drop-zone-content-font-weight
#   --mod-drop-zone-content-height
#   --mod-drop-zone-content-line-height
#   --mod-drop-zone-content-max-width
#   --mod-drop-zone-content-maximum-width
#   --mod-drop-zone-content-top-to-text
#   --mod-drop-zone-corner-radius
#   --mod-drop-zone-disabled-opacity
#   --mod-drop-zone-heading-color
#   --mod-drop-zone-heading-font-family
#   --mod-drop-zone-heading-font-size
#   --mod-drop-zone-heading-font-style
#   --mod-drop-zone-heading-font-weight
#   --mod-drop-zone-heading-line-height
#   --mod-drop-zone-heading-to-body
#   --mod-drop-zone-illustration-color
#   --mod-drop-zone-illustration-color-hover
#   --mod-drop-zone-illustration-to-heading
#   --mod-drop-zone-link-color
#   --mod-drop-zone-link-color-dragged
#   --mod-drop-zone-min-height
#   --mod-drop-zone-padding
#   --mod-drop-zone-refused-color
#   --mod-drop-zone-thumbnail-size
#   --mod-drop-zone-width
#
# Another component's, read through this one:
#   --mod-illustrated-message-content-maximum-width
#   --mod-illustrated-message-description-color
#   --mod-illustrated-message-description-font-family
#   --mod-illustrated-message-description-font-size
#   --mod-illustrated-message-description-font-style
#   --mod-illustrated-message-description-font-weight
#   --mod-illustrated-message-description-line-height
#   --mod-illustrated-message-description-max-inline-size
#   --mod-illustrated-message-description-pointer-events
#   --mod-illustrated-message-description-position
#   --mod-illustrated-message-description-z-index
#   --mod-illustrated-message-display
#   --mod-illustrated-message-heading-max-inline-size
#   --mod-illustrated-message-heading-to-body
#   --mod-illustrated-message-heading-to-description
#   --mod-illustrated-message-illustration-accent-color
#   --mod-illustrated-message-illustration-color
#   --mod-illustrated-message-pointer-events
#   --mod-illustrated-message-title-color
#   --mod-illustrated-message-title-font-family
#   --mod-illustrated-message-title-font-size
#   --mod-illustrated-message-title-font-style
#   --mod-illustrated-message-title-font-weight
#   --mod-illustrated-message-title-line-height
#   --mod-illustrated-message-title-to-heading
