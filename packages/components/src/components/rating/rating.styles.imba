# Spectrum rating
#
# Copied from @spectrum-css/rating@6.2.0 (dist/index.css, dist/themes/express.css) and converted
# to Imba css by tools/spectrum-to-imba.ts. Regenerate with `bun run styles` after
# updating the package instead of editing this part. A component's own rules go in the
# "# ==== Local styles" section at the end, if the file has one: regenerating keeps it.
#
# Copyright Adobe. Licensed under the Apache License, Version 2.0
# <http://www.apache.org/licenses/LICENSE-2.0>. Distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND.

# ---- @spectrum-css/rating/dist/index.css

global css .spectrum-Rating
	--spectrum-rating-icon-color-default: var(--spectrum-neutral-subdued-content-color-default)
	--spectrum-rating-icon-color-hover: var(--spectrum-neutral-subdued-content-color-hover)
	--spectrum-rating-icon-color-down: var(--spectrum-neutral-subdued-content-color-down)
	--spectrum-rating-icon-color-key-focus: var(--spectrum-neutral-subdued-content-color-key-focus)
	--spectrum-rating-indicator-border-radius: 2px
	--spectrum-rating-icon-height: var(--spectrum-workflow-icon-size-100)
	--spectrum-rating-icon-width: var(--spectrum-workflow-icon-size-100)
	--spectrum-rating-border-radius: var(--spectrum-corner-radius-100)
	--spectrum-rating-focus-indicator-thickness: var(--spectrum-focus-indicator-thickness)
	--spectrum-rating-focus-indicator-color: var(--spectrum-focus-indicator-color)
	--spectrum-rating-focus-indicator-gap: var(--spectrum-focus-indicator-gap)
	--spectrum-rating-icon-spacing-vertical-top: var(--spectrum-component-top-to-workflow-icon-100)
	--spectrum-rating-indicator-height: var(--spectrum-border-width-200)
	--spectrum-rating-emphasized-icon-color-default: var(--spectrum-accent-content-color-default)
	--spectrum-rating-emphasized-icon-color-hover: var(--spectrum-accent-content-color-hover)
	--spectrum-rating-emphasized-icon-color-down: var(--spectrum-accent-content-color-down)
	--spectrum-rating-emphasized-icon-color-key-focus: var(--spectrum-accent-content-color-key-focus)
	--spectrum-rating-icon-color-disabled: var(--spectrum-disabled-content-color)
	--spectrum-rating-icon-count: var(--spectrum-rating-icon-count)
	position: relative
	display: inline-flex
	flex: 0 0 auto
	gap: var(--mod-rating-icon-spacing, var(--spectrum-rating-icon-spacing))
	inline-size: calc((var(--mod-rating-icon-width, var(--spectrum-rating-icon-width)) + var(--mod-rating-icon-spacing, var(--spectrum-rating-icon-spacing))) * var(--mod-rating-icon-count, var(--spectrum-rating-icon-count)))
	border-radius: var(--mod-rating-border-radius, var(--spectrum-rating-border-radius))
	padding-inline: calc(var(--mod-rating-icon-spacing, var(--spectrum-rating-icon-spacing)) + var(--mod-rating-focus-indicator-gap, var(--spectrum-rating-focus-indicator-gap)) - 1.5px)
	cursor: pointer

global css .spectrum-Rating.is-focused
	box-shadow: 0 0 0 var(--mod-rating-focus-indicator-thickness, var(--spectrum-rating-focus-indicator-thickness)) var(--mod-rating-focus-indicator-color, var(--spectrum-rating-focus-indicator-color))

global css .spectrum-Rating.is-focused .spectrum-Rating-icon, .spectrum-Rating.is-focused .spectrum-Rating-icon.is-selected
	color: var(--highcontrast-rating-icon-color-key-focus, var(--mod-rating-icon-color-key-focus, var(--spectrum-rating-icon-color-key-focus)))

global css .spectrum-Rating.is-disabled, .spectrum-Rating.is-readOnly
	cursor: default
	pointer-events: none

global css .spectrum-Rating-input
	position: absolute
	z-index: 0
	inline-size: 100%
	block-size: 100%
	margin: 0
	opacity: 0
	pointer-events: none

global css .spectrum-Rating-icon
	position: relative
	background-size: contain
	background-repeat: no-repeat
	inline-size: var(--mod-rating-icon-width, var(--spectrum-rating-icon-width))
	block-size: var(--mod-rating-icon-height, var(--spectrum-rating-icon-height))
	padding-block: calc(var(--mod-rating-icon-spacing-vertical-top, var(--spectrum-rating-icon-spacing-vertical-top)) + var(--mod-rating-focus-indicator-gap, var(--spectrum-rating-focus-indicator-gap)))

global css .spectrum-Rating-icon .spectrum-Rating-starActive
	display: none

global css .spectrum-Rating-icon .spectrum-Rating-starInactive, .spectrum-Rating-icon.is-selected .spectrum-Rating-starActive
	display: block

global css .spectrum-Rating-icon.is-selected .spectrum-Rating-starInactive
	display: none

global css .spectrum-Rating-icon.is-currentValue@after
	border-radius: var(--mod-rating-indicator-border-radius, var(--spectrum-rating-indicator-border-radius))
	content: ""
	block-size: var(--mod-rating-indicator-height, var(--spectrum-rating-indicator-height))
	inline-size: var(--spectrum-rating-indicator-width)
	inset-block-end: calc(var(--mod-rating-focus-indicator-gap, var(--spectrum-rating-focus-indicator-gap)) * 2 - 1px)
	position: absolute

global css .spectrum-Rating-starActive, .spectrum-Rating-starInactive
	margin: 0 auto

global css .spectrum-Rating-icon, .spectrum-Rating-icon.is-selected
	color: var(--mod-rating-icon-color-default, var(--spectrum-rating-icon-color-default))

global css .spectrum-Rating--emphasized.is-focused .spectrum-Rating-icon.is-selected
	color: var(--mod-rating-emphasized-icon-color-key-focus, var(--spectrum-rating-emphasized-icon-color-key-focus))

global css .spectrum-Rating--emphasized .spectrum-Rating-icon
	color: var(--mod-rating-icon-color-default, var(--spectrum-rating-icon-color-default))

global css .spectrum-Rating--emphasized .spectrum-Rating-icon.is-selected
	color: var(--highcontrast-rating-emphasized-icon-color-default, var(--mod-rating-emphasized-icon-color-default, var(--spectrum-rating-emphasized-icon-color-default)))

global css @media(hover: hover)
	.spectrum-Rating@hover .spectrum-Rating-icon
		color: var(--mod-rating-icon-color-default, var(--spectrum-rating-icon-color-default))
	.spectrum-Rating@hover .spectrum-Rating-icon@hover
		color: var(--mod-rating-icon-color-hover, var(--spectrum-rating-icon-color-hover))
	.spectrum-Rating@hover .spectrum-Rating-icon@active
		color: var(--mod-rating-icon-color-down, var(--spectrum-rating-icon-color-down))
	.spectrum-Rating@hover .spectrum-Rating-icon.is-currentValue@after
		background: currentColor
	.spectrum-Rating@hover .spectrum-Rating-starActive
		display: block
	.spectrum-Rating-icon@hover ~ .spectrum-Rating-icon .spectrum-Rating-starActive, .spectrum-Rating@hover .spectrum-Rating-starInactive
		display: none
	.spectrum-Rating-icon@hover ~ .spectrum-Rating-icon .spectrum-Rating-starInactive
		display: block
	.spectrum-Rating--emphasized .spectrum-Rating-icon@hover ~ .spectrum-Rating-icon, .spectrum-Rating-icon@hover ~ .spectrum-Rating-icon
		color: var(--mod-rating-icon-color-default, var(--spectrum-rating-icon-color-default))
	.spectrum-Rating--emphasized@hover .spectrum-Rating-icon
		color: var(--highcontrast-rating-emphasized-icon-color-default, var(--mod-rating-emphasized-icon-color-default, var(--spectrum-rating-emphasized-icon-color-default)))
	.spectrum-Rating--emphasized@hover .spectrum-Rating-icon@hover
		color: var(--highcontrast-rating-emphasized-icon-color-hover, var(--mod-rating-emphasized-icon-color-hover, var(--spectrum-rating-emphasized-icon-color-hover)))
	.spectrum-Rating--emphasized@hover .spectrum-Rating-icon@hover ~ .spectrum-Rating-icon
		color: var(--mod-rating-icon-color-default, var(--spectrum-rating-icon-color-default))
	.spectrum-Rating--emphasized@hover .spectrum-Rating-icon@active
		color: var(--highcontrast-rating-emphasized-icon-color-down, var(--mod-rating-emphasized-icon-color-down, var(--spectrum-rating-emphasized-icon-color-down)))

global css .spectrum-Rating.is-disabled .spectrum-Rating-icon, .spectrum-Rating.is-disabled .spectrum-Rating-icon.is-selected
	color: var(--highcontrast-rating-icon-color-disabled, var(--mod-rating-icon-color-disabled, var(--spectrum-rating-icon-color-disabled)))

global css @media(forced-colors: active)
	.spectrum-Rating
		--highcontrast-rating-icon-color-key-focus: CanvasText
		--highcontrast-rating-icon-color-disabled: GrayText
		--highcontrast-rating-emphasized-icon-color-default: Highlight
		--highcontrast-rating-emphasized-icon-color-hover: Highlight
		--highcontrast-rating-emphasized-icon-color-down: Highlight
		--highcontrast-rating-focus-color-outline: CanvasText
	.spectrum-Rating.is-focused
		outline: 1px solid var(--highcontrast-rating-focus-color-outline)
	.spectrum-Rating@hover .spectrum-Rating-icon.is-currentValue@after
		background-color: var(--highcontrast-rating-icon-color-key-focus)
	.spectrum-Rating--emphasized@hover .spectrum-Rating-icon.is-currentValue@after
		background-color: var(--highcontrast-rating-emphasized-icon-color-default)

# ---- @spectrum-css/rating/dist/themes/express.css

global css .spectrum.spectrum--express
	--system-rating-icon-color-default: var(--spectrum-neutral-content-color-default)
	--system-rating-icon-color-hover: var(--spectrum-neutral-content-color-hover)
	--system-rating-icon-color-down: var(--spectrum-neutral-content-color-down)
	--system-rating-icon-color-key-focus: var(--spectrum-neutral-content-color-key-focus)
	--system-rating-indicator-border-radius: var(--spectrum-corner-radius-75)

# ==== Local styles of the Rating tag (kept by `bun run styles`) ====
#
# Everything the Rating adds to Spectrum. Spectrum's own rules are above.

global css .isn-Rating
	display: inline-block

# ==== Mod hooks read by this file (generated by `bun run styles`) ====
#
# Spectrum's --mod-* custom properties are override hooks: nothing declares them, so every
# read here falls through to the --spectrum-* token behind it until an app — or the docs Mods
# panel, which sets them on the wrapper — gives one a value on the element or an ancestor.
# Declaring them here with a value of their own would shadow those overrides, so this is a
# list of what the file reads, not a declaration of it.
#
# Its own:
#   --mod-rating-border-radius
#   --mod-rating-emphasized-icon-color-default
#   --mod-rating-emphasized-icon-color-down
#   --mod-rating-emphasized-icon-color-hover
#   --mod-rating-emphasized-icon-color-key-focus
#   --mod-rating-focus-indicator-color
#   --mod-rating-focus-indicator-gap
#   --mod-rating-focus-indicator-thickness
#   --mod-rating-icon-color-default
#   --mod-rating-icon-color-disabled
#   --mod-rating-icon-color-down
#   --mod-rating-icon-color-hover
#   --mod-rating-icon-color-key-focus
#   --mod-rating-icon-count
#   --mod-rating-icon-height
#   --mod-rating-icon-spacing
#   --mod-rating-icon-spacing-vertical-top
#   --mod-rating-icon-width
#   --mod-rating-indicator-border-radius
#   --mod-rating-indicator-height
