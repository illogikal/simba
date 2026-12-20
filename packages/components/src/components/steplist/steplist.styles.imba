# Spectrum steplist
#
# Copied from @spectrum-css/steplist@7.2.0 (dist/index.css, dist/themes/express.css) and converted
# to Imba css by tools/spectrum-to-imba.ts. Regenerate with `bun run styles` after
# updating the package instead of editing this part. A component's own rules go in the
# "# ==== Local styles" section at the end, if the file has one: regenerating keeps it.
#
# Copyright Adobe. Licensed under the Apache License, Version 2.0
# <http://www.apache.org/licenses/LICENSE-2.0>. Distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND.

# ---- @spectrum-css/steplist/dist/index.css

global css .spectrum-Steplist
	--spectrum-steplist-incomplete-marker-border-color: var(--spectrum-gray-200)
	--spectrum-steplist-incomplete-segment-border-block-end-color: var(--spectrum-gray-200)
	--spectrum-steplist-step-width: 80px
	--spectrum-steplist-marker-diameter: 8px
	--spectrum-steplist-marker-hitArea: 20px
	--spectrum-steplist-segment-height: 2px
	--spectrum-steplist-topPadding: 22px
	--spectrum-steplist-small-topPadding: 11px
	--spectrum-steplist-sidePadding: 60px
	--spectrum-steplist-label-labelOffset: 10px
	--spectrum-steplist-label-text-size: 12px
	--spectrum-steplist-current-label-text-color: var(--spectrum-gray-800)
	--spectrum-steplist-current-marker-color: var(--spectrum-gray-800)
	--spectrum-steplist-complete-label-text-color: var(--spectrum-gray-700)
	--spectrum-steplist-complete-marker-background-color: var(--spectrum-gray-600)
	--spectrum-steplist-complete-segment-border-block-end-color: var(--spectrum-gray-600)
	--spectrum-steplist-incomplete-label-color: var(--spectrum-gray-600)
	z-index: 0
	position: relative
	display: block
	margin: 0
	padding-block-start: var(--mod-steplist-topPadding, var(--spectrum-steplist-topPadding))
	padding-inline-start: var(--mod-steplist-sidePadding, var(--spectrum-steplist-sidePadding))
	padding-inline-end: var(--mod-steplist-sidePadding, var(--spectrum-steplist-sidePadding))
	text-align: center
	white-space: nowrap
	font-size: 0
	line-height: 16px

global css .spectrum-Steplist--interactive .spectrum-Steplist-label, .spectrum-Steplist--interactive .spectrum-Steplist-markerContainer
	cursor: pointer

global css .spectrum-Steplist--interactive .spectrum-Steplist-item @focus .spectrum-Steplist-marker, .spectrum-Steplist--interactive .spectrum-Steplist-item.is-focused .spectrum-Steplist-marker, .spectrum-Steplist--interactive .spectrum-Steplist-item@focus .spectrum-Steplist-marker
	background-color: var(--highcontrast-steplist-current-marker-color-key-focus, var(--mod-steplist-current-marker-color-key-focus, var(--spectrum-steplist-current-marker-color-key-focus)))

global css .spectrum-Steplist--small
	padding-block: var(--mod-steplist-small-topPadding, var(--spectrum-steplist-small-topPadding))
	padding-inline: 0

global css .spectrum-Steplist--small .spectrum-Steplist-item
	padding-block: 0
	padding-inline: 0 40px
	inline-size: 80px

global css .spectrum-Steplist--small .spectrum-Steplist-item .spectrum-Steplist-label
	display: none

global css .spectrum-Steplist--small .spectrum-Steplist-item@first-child, .spectrum-Steplist--small .spectrum-Steplist-item@last-child
	inline-size: 20px

global css .spectrum-Steplist--small .spectrum-Steplist-item@first-child .spectrum-Steplist-markerContainer
	margin-inline-start: -10px

global css .spectrum-Steplist--small .spectrum-Steplist-item@last-child .spectrum-Steplist-markerContainer
	margin-inline-end: -10px

global css .spectrum-Steplist-item
	outline: none
	position: relative
	display: inline-block
	margin: 0
	vertical-align: bottom
	box-sizing: initial
	inline-size: var(--mod-steplist-step-width, var(--spectrum-steplist-step-width))
	padding-block: 0
	padding-inline: 0 calc(var(--mod-steplist-step-width, var(--spectrum-steplist-step-width)) / 2)

global css .spectrum-Steplist-item.is-complete .spectrum-Steplist-label
	color: var(--mod-steplist-complete-label-text-color, var(--spectrum-steplist-complete-label-text-color))

global css .spectrum-Steplist-item.is-complete .spectrum-Steplist-marker
	background-color: var(--highcontrast-steplist-complete-marker-background-color, var(--mod-steplist-complete-marker-background-color, var(--spectrum-steplist-complete-marker-background-color)))
	border: none

global css .spectrum-Steplist-item.is-complete + .spectrum-Steplist-item .spectrum-Steplist-segment
	border-block-end-width: var(--mod-steplist-segment-height, var(--spectrum-steplist-segment-height))
	border-block-end-style: solid

global css .spectrum-Steplist-item.is-selected @focus, .spectrum-Steplist-item.is-selected@focus
	outline: none

global css .spectrum-Steplist-item.is-selected .spectrum-Steplist-label
	color: var(--mod-steplist-current-label-text-color, var(--spectrum-steplist-current-label-text-color))

global css .spectrum-Steplist-item.is-selected .spectrum-Steplist-marker
	border: none
	background-color: var(--highcontrast-steplist-current-marker-color, var(--mod-steplist-current-marker-color, var(--spectrum-steplist-current-marker-color)))

global css .spectrum-Steplist-item.is-complete .spectrum-Steplist-segment, .spectrum-Steplist-item.is-selected .spectrum-Steplist-segment
	border-block-end-color: var(--mod-steplist-complete-segment-border-block-end-color, var(--spectrum-steplist-complete-segment-border-block-end-color))

global css .spectrum-Steplist-label
	position: absolute
	inset-inline-start: 50%
	inset-block-end: var(--mod-steplist-label-labelOffset, var(--spectrum-steplist-label-labelOffset))
	display: block
	inline-size: calc(var(--mod-steplist-step-width, var(--spectrum-steplist-step-width)) * 1.5)
	font-size: var(--mod-steplist-label-text-size, var(--spectrum-steplist-label-text-size))
	white-space: normal
	transform: translateX(-50%)
	color: var(--mod-steplist-incomplete-label-color, var(--spectrum-steplist-incomplete-label-color))

global css .spectrum-Steplist-label@dir(rtl), [dir="rtl"] .spectrum-Steplist-label
	transform: translateX(50%)

global css .spectrum-Steplist-markerContainer
	display: block
	z-index: 2
	position: absolute
	inset-block-end: -10px
	inset-inline-start: 50%
	inline-size: var(--mod-steplist-marker-hitArea, var(--spectrum-steplist-marker-hitArea))
	block-size: var(--mod-steplist-marker-hitArea, var(--spectrum-steplist-marker-hitArea))
	margin-inline-start: calc(var(--mod-steplist-marker-hitArea, var(--spectrum-steplist-marker-hitArea)) / 2 * -1)

global css .spectrum-Steplist-marker
	box-sizing: border-box
	display: block
	position: absolute
	inset-block-start: 50%
	inset-inline-start: 50%
	margin-block-start: calc(var(--mod-steplist-marker-diameter, var(--spectrum-steplist-marker-diameter)) / 2 * -1)
	margin-inline-start: calc(var(--mod-steplist-marker-diameter, var(--spectrum-steplist-marker-diameter)) / 2 * -1)
	inline-size: var(--mod-steplist-marker-diameter, var(--spectrum-steplist-marker-diameter))
	block-size: var(--mod-steplist-marker-diameter, var(--spectrum-steplist-marker-diameter))
	border-radius: var(--mod-steplist-marker-diameter, var(--spectrum-steplist-marker-diameter))
	border: 2px solid
	border-color: var(--mod-steplist-incomplete-marker-border-color, var(--spectrum-steplist-incomplete-marker-border-color))
	background: rgb(0 0 0 / 0%)

global css .spectrum-Steplist-segment
	display: block
	z-index: 1
	position: absolute
	inset-inline-end: calc(var(--mod-steplist-step-width, var(--spectrum-steplist-step-width)) - var(--mod-steplist-marker-diameter, var(--spectrum-steplist-marker-diameter)) * 1.5)
	box-sizing: initial
	inline-size: calc(var(--mod-steplist-step-width, var(--spectrum-steplist-step-width)) * 1.5 - var(--mod-steplist-marker-diameter, var(--spectrum-steplist-marker-diameter)) * 2)
	inset-block-end: calc(var(--mod-steplist-segment-height, var(--spectrum-steplist-segment-height)) / 2 * -1)
	border-block-end-width: var(--mod-steplist-segment-height, var(--spectrum-steplist-segment-height))
	border-block-end-style: dashed
	border-block-end-color: var(--mod-steplist-incomplete-segment-border-block-end-color, var(--spectrum-steplist-incomplete-segment-border-block-end-color))

global css .spectrum-Steplist-item@first-child .spectrum-Steplist-label, .spectrum-Steplist-item@first-child .spectrum-Steplist-markerContainer
	inset-inline-start: 0

global css .spectrum-Steplist-item@first-child .spectrum-Steplist-segment
	display: none

global css .spectrum-Steplist-item@last-child .spectrum-Steplist-label
	inset-inline-start: auto
	inset-inline-end: 0
	transform: translateX(50%)

global css .spectrum-Steplist-item@last-child .spectrum-Steplist-label@dir(rtl), [dir="rtl"] .spectrum-Steplist-item@last-child .spectrum-Steplist-label
	transform: translateX(-50%)

global css .spectrum-Steplist-item@last-child .spectrum-Steplist-markerContainer
	inset-inline-start: auto
	inset-inline-end: 0
	margin-inline-start: 0
	margin-inline-end: calc(var(--mod-steplist-marker-hitArea, var(--spectrum-steplist-marker-hitArea)) / 2 * -1)

global css .spectrum-Steplist-item@last-child .spectrum-Steplist-segment
	inset-inline-end: var(--mod-steplist-marker-diameter, var(--spectrum-steplist-marker-diameter))
	inset-inline-start: auto

global css .spectrum-Steplist-item@first-child, .spectrum-Steplist-item@last-child
	inline-size: calc(var(--mod-steplist-step-width, var(--spectrum-steplist-step-width)) / 2 - var(--mod-steplist-marker-diameter, var(--spectrum-steplist-marker-diameter)) * 2.5)

global css .spectrum-Steplist-item@only-child .spectrum-Steplist-label
	inset-inline-start: 50%
	transform: translate(-50%)

global css .spectrum-Steplist-item@only-child .spectrum-Steplist-label@dir(rtl), [dir="rtl"] .spectrum-Steplist-item@only-child .spectrum-Steplist-label
	transform: translateX(50%)

global css .spectrum-Steplist-item@only-child .spectrum-Steplist-markerContainer
	inset-inline-start: 50%
	margin-inline-end: 0
	margin-inline-start: calc(var(--mod-steplist-marker-hitArea, var(--spectrum-steplist-marker-hitArea)) / 2 * -1)

global css @media(forced-colors: active)
	.spectrum-Steplist
		--highcontrast-steplist-complete-marker-background-color: CanvasText
		--highcontrast-steplist-current-marker-color: Highlight
		--highcontrast-steplist-current-marker-color-key-focus: Highlight
	.spectrum-Steplist
		--highcontrast-steplist-current-marker-color: SelectedItem

# ---- @spectrum-css/steplist/dist/themes/express.css

global css .spectrum.spectrum--express
	--system-steplist-incomplete-marker-border-color: var(--spectrum-gray-300)
	--system-steplist-incomplete-segment-border-block-end-color: var(--spectrum-gray-300)

# ==== Local styles of the Steplist tag (kept by `bun run styles`) ====
#
# Everything the Steplist adds to Spectrum. Spectrum's own rules are above.

global css .isn-Steplist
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
#   --mod-steplist-complete-label-text-color
#   --mod-steplist-complete-marker-background-color
#   --mod-steplist-complete-segment-border-block-end-color
#   --mod-steplist-current-label-text-color
#   --mod-steplist-current-marker-color
#   --mod-steplist-current-marker-color-key-focus
#   --mod-steplist-incomplete-label-color
#   --mod-steplist-incomplete-marker-border-color
#   --mod-steplist-incomplete-segment-border-block-end-color
#   --mod-steplist-label-labelOffset
#   --mod-steplist-label-text-size
#   --mod-steplist-marker-diameter
#   --mod-steplist-marker-hitArea
#   --mod-steplist-segment-height
#   --mod-steplist-sidePadding
#   --mod-steplist-small-topPadding
#   --mod-steplist-step-width
#   --mod-steplist-topPadding
