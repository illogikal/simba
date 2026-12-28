# Spectrum steplist
#
# Every rule this component is drawn with. It started as @spectrum-css/steplist, converted to
# Imba css by tools/spectrum-to-imba.ts, and is now the component's own: the package is no
# longer read and `bun run styles` no longer rewrites this file. Edit it here.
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
	--spectrum-steplist-marker-hit-area-size: 20px
	--spectrum-steplist-segment-height: 2px
	--spectrum-steplist-top-spacing: 22px
	--spectrum-steplist-small-top-spacing: 11px
	--spectrum-steplist-side-spacing: 60px
	--spectrum-steplist-label-offset: 10px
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
	padding-block-start: var(--mod-steplist-top-spacing, var(--spectrum-steplist-top-spacing))
	padding-inline-start: var(--mod-steplist-side-spacing, var(--spectrum-steplist-side-spacing))
	padding-inline-end: var(--mod-steplist-side-spacing, var(--spectrum-steplist-side-spacing))
	text-align: center
	white-space: nowrap
	font-size: 0
	line-height: 16px

global css .spectrum-Steplist--interactive .spectrum-Steplist-label, .spectrum-Steplist--interactive .spectrum-Steplist-markerContainer
	cursor: pointer

global css .spectrum-Steplist--interactive .spectrum-Steplist-item @focus .spectrum-Steplist-marker, .spectrum-Steplist--interactive .spectrum-Steplist-item.is-focused .spectrum-Steplist-marker, .spectrum-Steplist--interactive .spectrum-Steplist-item@focus .spectrum-Steplist-marker
	background-color: var(--highcontrast-steplist-current-marker-color-key-focus, var(--mod-steplist-current-marker-color-key-focus, var(--spectrum-steplist-current-marker-color-key-focus)))

global css .spectrum-Steplist--small
	padding-block: var(--mod-steplist-small-top-spacing, var(--spectrum-steplist-small-top-spacing))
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
	inset-block-end: var(--mod-steplist-label-offset, var(--spectrum-steplist-label-offset))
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
	inline-size: var(--mod-steplist-marker-hit-area-size, var(--spectrum-steplist-marker-hit-area-size))
	block-size: var(--mod-steplist-marker-hit-area-size, var(--spectrum-steplist-marker-hit-area-size))
	margin-inline-start: calc(var(--mod-steplist-marker-hit-area-size, var(--spectrum-steplist-marker-hit-area-size)) / 2 * -1)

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
	margin-inline-end: calc(var(--mod-steplist-marker-hit-area-size, var(--spectrum-steplist-marker-hit-area-size)) / 2 * -1)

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
	margin-inline-start: calc(var(--mod-steplist-marker-hit-area-size, var(--spectrum-steplist-marker-hit-area-size)) / 2 * -1)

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

#
# Everything the Steplist adds to Spectrum. Spectrum's own rules are above.

global css .spectrum-Steplist
	display: inline-block

# An interactive step's marker is a real <button> (Spectrum's markup wraps the step in a link),
# and a button comes with the browser's own grey fill, raised border and padding: every marker
# sat in a little box. Spectrum draws nothing around the marker, so nothing is drawn here. Focus
# shows the way Spectrum shows it, by the marker turning to the key-focus color (the
# `.spectrum-Steplist--interactive … :focus` rule above).
global css .spectrum-Steplist-markerTarget
	appearance: none
	margin: 0
	padding: 0
	border: 0
	background: none
	color: inherit
	font: inherit

global css .spectrum-Steplist-markerTarget@focus
	outline: none

# Spectrum's own focus rule sits above the current step's, so on the current step — which is
# where the arrow keys leave focus — the current color won and keyboard focus showed nothing.
# Here it wins on any step, for keyboard focus only, so a click doesn't leave a blue marker.
global css .spectrum-Steplist--interactive .spectrum-Steplist-markerTarget@focus-visible .spectrum-Steplist-marker
	background-color: var(--highcontrast-steplist-current-marker-color-key-focus, var(--mod-steplist-current-marker-color-key-focus, var(--spectrum-steplist-current-marker-color-key-focus)))
	border-color: var(--highcontrast-steplist-current-marker-color-key-focus, var(--mod-steplist-current-marker-color-key-focus, var(--spectrum-steplist-current-marker-color-key-focus)))

# A step that can't be jumped to doesn't look pressable: Spectrum makes every label and marker
# of an interactive steplist a pointer.
global css .spectrum-Steplist--interactive .spectrum-Steplist-item.is-disabled .spectrum-Steplist-label, .spectrum-Steplist--interactive .spectrum-Steplist-item.is-disabled .spectrum-Steplist-markerContainer
	cursor: default

# Too narrow for every name (see the tag): the steps closer together, each name kept for a
# screen reader but out of sight, and the current one shown under the markers.
global css .isn-Steplist--compact .spectrum-Steplist-item .spectrum-Steplist-label
	display: block
	position: absolute
	inline-size: 1px
	block-size: 1px
	overflow: hidden
	clip-path: inset(50%)
	white-space: nowrap

global css .isn-Steplist--compact
	padding-block-start: var(--spectrum-spacing-200)

global css .isn-Steplist-caption
	display: block
	padding-block-start: var(--spectrum-spacing-300)
	font-size: var(--mod-steplist-label-text-size, var(--spectrum-steplist-label-text-size))
	color: var(--mod-steplist-current-label-text-color, var(--spectrum-steplist-current-label-text-color))
	white-space: normal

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
#   --mod-steplist-label-offset
#   --mod-steplist-label-text-size
#   --mod-steplist-marker-diameter
#   --mod-steplist-marker-hit-area-size
#   --mod-steplist-segment-height
#   --mod-steplist-side-spacing
#   --mod-steplist-small-top-spacing
#   --mod-steplist-step-width
#   --mod-steplist-top-spacing
