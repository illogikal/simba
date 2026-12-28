# Spectrum drop zone
#
# Every rule this component is drawn with. It started as @spectrum-css/dropzone, converted to
# Imba css by tools/spectrum-to-imba.ts, and is now the component's own: the package is no
# longer read and `bun run styles` no longer rewrites this file. Edit it here.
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

#
# Everything the DropZone adds to Spectrum. Spectrum's own rules are above.

global css .spectrum-DropZone-host
	display: block

# Spectrum draws the dashed border and the states; what it leaves out is the size, since a
# drop zone is as big as the page gives it. This is a sensible floor so one dropped into a
# page with nothing around it is still something you can aim at.
global css .spectrum-DropZone-area
	min-block-size: var(--mod-drop-zone-min-height, 220px)
	display: grid
	place-items: center

# The file input is the keyboard's way in, so it is not `display: none` — that would take it
# out of the tab order along with the picture. It is the size of nothing instead, inside the
# label that does the talking.
global css .spectrum-DropZone-pick
	cursor: pointer
	color: var(--mod-drop-zone-link-color, var(--spectrum-accent-content-color-default))
	text-decoration: underline

# A zone with something over it tints its background with the accent color, which the accent
# text color then sits on at about 3:1 — axe fails it, and so does anyone reading it in
# daylight. The darker step of the same color clears 4.5:1 on the tint.
global css .spectrum-DropZone.is-dragged .spectrum-DropZone-pick
	color: var(--mod-drop-zone-link-color-dragged, var(--spectrum-accent-content-color-down))

global css .spectrum-DropZone-input
	position: absolute
	inline-size: 1px
	block-size: 1px
	padding: 0
	margin: -1px
	overflow: hidden
	clip-path: inset(50%)
	white-space: nowrap

# A disabled zone takes no drops, so it says so rather than only looking it.
global css .spectrum-DropZone-host--disabled
	opacity: var(--mod-drop-zone-disabled-opacity, 0.4)

global css .spectrum-DropZone-host--disabled .spectrum-DropZone-pick
	cursor: default
	pointer-events: none

# What a filled zone shows in place of the message Spectrum hides: the picture, if what came
# was one, and the file's name under it.
global css .spectrum-DropZone-taken
	display: flex
	flex-direction: column
	align-items: center
	gap: var(--spectrum-spacing-100)
	# as wide as the zone and no wider, so a long name below can be cut short rather than
	# pushing past the edge
	inline-size: 100%
	min-inline-size: 0

# A name too long for the zone ends in an ellipsis; the whole name is its title, for a hover.
global css .spectrum-DropZone-filled
	margin: 0
	max-inline-size: 100%
	overflow: hidden
	text-overflow: ellipsis
	white-space: nowrap
	font-weight: var(--spectrum-bold-font-weight)
	color: var(--spectrum-neutral-content-color-default)

# `contain`, not `cover`: a photo dropped here is being checked, so the whole of it should be
# visible rather than a crop of its middle. The box is the size either way, so a tall photo
# and a wide one leave the layout where it was.
# The clear button sits with the file's name rather than in a corner of the zone: it belongs
# to what was taken, and a zone with nothing in it does not draw one at all.
global css .spectrum-DropZone-clear
	margin-block-start: var(--spectrum-spacing-75)

# What was turned away. Said in the notice color rather than the negative one — nothing has
# gone wrong, the zone simply does not take that kind of file.
global css .spectrum-DropZone-refused
	margin: var(--spectrum-spacing-100) 0 0
	color: var(--mod-drop-zone-refused-color, var(--spectrum-notice-color-900))
	font-size: var(--spectrum-font-size-75)
	text-align: center

global css .spectrum-DropZone-thumb
	max-inline-size: var(--mod-drop-zone-thumbnail-size, 120px)
	max-block-size: var(--mod-drop-zone-thumbnail-size, 120px)
	object-fit: contain
	border-radius: var(--spectrum-corner-radius-100)
	background: var(--spectrum-gray-100)

# A zone holding multiple files shows every picture in it, as a row that wraps, with the files
# that are not pictures listed underneath.
global css .spectrum-DropZone-gallery
	display: flex
	flex-flow: row wrap
	justify-content: center
	gap: var(--spectrum-spacing-100)
	max-inline-size: 100%

# Each picture carries its own remove button, in the corner of the swatch rather than beside
# it: a row of swatches with buttons between them reads as twice as many things.
global css .spectrum-DropZone-shot
	position: relative
	display: inline-flex

global css .spectrum-DropZone-shot .spectrum-DropZone-drop
	position: absolute
	inset-block-start: calc(var(--spectrum-spacing-75) * -1)
	inset-inline-end: calc(var(--spectrum-spacing-75) * -1)
	background: var(--spectrum-background-layer-2-color)
	border-radius: var(--spectrum-corner-radius-full, 50%)

# Everything that is not a picture, by name. It scrolls rather than growing: thirty files
# should not push the rest of the zone off the page.
global css .spectrum-DropZone-files
	display: flex
	flex-direction: column
	gap: var(--spectrum-spacing-50)
	margin: 0
	padding: 0
	list-style: none
	inline-size: 100%
	max-block-size: var(--mod-drop-zone-list-height, 140px)
	overflow-y: auto
	text-align: start

global css .spectrum-DropZone-file
	display: flex
	align-items: center
	justify-content: space-between
	gap: var(--spectrum-spacing-100)
	padding: var(--spectrum-spacing-50) var(--spectrum-spacing-75)
	border-radius: var(--spectrum-corner-radius-100)
	background: var(--spectrum-gray-100)

# A long file name gives way rather than stretching the list sideways.
global css .spectrum-DropZone-fileName
	overflow: hidden
	text-overflow: ellipsis
	white-space: nowrap
	font-size: var(--spectrum-font-size-75)
	color: var(--spectrum-neutral-content-color-default)

# The link for adding more sits on a filled zone, and a filled zone is tinted with the accent
# color — the link color the browse link uses is that same accent, which leaves about 3.2:1
# against it in both themes. This one is drawn in a deeper shade of the accent, which keeps it
# reading as a link and clears 4.5:1 in light and dark alike.
global css .spectrum-DropZone-more
	color: var(--mod-drop-zone-more-color, var(--spectrum-accent-color-1200))

# Once the zone is full: still there, visibly out of use.
global css .spectrum-DropZone-more.is-disabled
	opacity: var(--spectrum-disabled-content-opacity)
	cursor: default
	pointer-events: none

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
#   --mod-drop-zone-list-height
#   --mod-drop-zone-min-height
#   --mod-drop-zone-more-color
#   --mod-drop-zone-padding
#   --mod-drop-zone-refused-color
#   --mod-drop-zone-thumbnail-size
#   --mod-drop-zone-width
