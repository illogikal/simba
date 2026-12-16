# Spectrum asset card
#
# Copied from @spectrum-css/assetcard@5.2.0 (dist/index.css, dist/themes/express.css) and converted
# to Imba css by tools/spectrum-to-imba.ts. Regenerate with `bun run styles` after
# updating the package instead of editing this part. A component's own rules go in the
# "# ==== Local styles" section at the end, if the file has one: regenerating keeps it.
#
# Copyright Adobe. Licensed under the Apache License, Version 2.0
# <http://www.apache.org/licenses/LICENSE-2.0>. Distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND.

# ---- @spectrum-css/assetcard/dist/index.css

global css .spectrum-AssetCard
	--spectrum-assetcard-overlay-background-color: rgb(27 127 245 / 10%)
	--spectrum-assetcard-background-color: var(--spectrum-gray-75)
	--spectrum-assetcard-selectionindicator-background-color-default: rgb(var(--spectrum-gray-75-rgb), 0.9)
	--spectrum-assetcard-selectionindicator-box-shadow-color: var(--spectrum-transparent-black-300)
	--spectrum-assetcard-asset-size: 224px
	--spectrum-assetcard-asset-animation-duration: var(--spectrum-animation-duration-100)
	--spectrum-assetcard-asset-container-border-size: 1px
	--spectrum-assetcard-header-margin-block-start: var(--spectrum-spacing-300)
	--spectrum-assetcard-border-radius: var(--spectrum-corner-radius-100)
	--spectrum-assetcard-border-color: rgb(0 0 0 / 0%)
	--spectrum-assetcard-border-color-hover: var(--spectrum-gray-500)
	--spectrum-assetcard-border-color-down: var(--spectrum-gray-600)
	--spectrum-assetcard-focus-ring-gap: 5px
	--spectrum-assetcard-focus-indicator-thickness: var(--spectrum-focus-indicator-thickness)
	--spectrum-assetcard-selectionindicator-size: var(--spectrum-card-selection-background-size)
	--spectrum-assetcard-selectionindicator-border-radius: var(--spectrum-corner-radius-100)
	--spectrum-assetcard-selectionindicator-offset-y: 4px
	--spectrum-assetcard-selectionindicator-blur: 6px
	--spectrum-assetcard-selectionindicator-color: var(--spectrum-white)
	--spectrum-assetcard-selectionindicator-font-weight: var(--spectrum-bold-font-weight)
	--spectrum-assetcard-selectionindicator-font-size: var(--spectrum-font-size-400)
	--spectrum-assetcard-title-text-color: var(--spectrum-gray-900)
	--spectrum-assetcard-title-font-family: var(--spectrum-sans-font-family-stack)
	--spectrum-assetcard-title-font-weight: var(--spectrum-heading-sans-serif-font-weight)
	--spectrum-assetcard-title-font-style: var(--spectrum-default-font-style)
	--spectrum-assetcard-title-line-height: var(--spectrum-line-height-100)
	--spectrum-assetcard-title-letter-spacing: 0
	--spectrum-assetcard-header-content-text-color: var(--spectrum-gray-900)
	--spectrum-assetcard-header-content-font-family: var(--spectrum-sans-font-family-stack)
	--spectrum-assetcard-header-content-font-weight: var(--spectrum-body-sans-serif-font-weight)
	--spectrum-assetcard-header-content-font-style: var(--spectrum-default-font-style)
	--spectrum-assetcard-header-content-line-height: var(--spectrum-line-height-200)
	--spectrum-assetcard-header-content-letter-spacing: 0
	--spectrum-assetcard-content-text-color: var(--spectrum-gray-700)
	--spectrum-assetcard-content-font-family: var(--spectrum-sans-font-family-stack)
	--spectrum-assetcard-content-font-weight: var(--spectrum-body-sans-serif-font-weight)
	--spectrum-assetcard-content-font-style: var(--spectrum-default-font-style)
	--spectrum-assetcard-content-line-height: var(--spectrum-line-height-200)
	--spectrum-assetcard-content-letter-spacing: 0
	--spectrum-assetcard-content-margin-block-start: var(--spectrum-spacing-75)
	position: relative
	display: flex
	flex-direction: column
	inline-size: var(--mod-assetcard-asset-size, var(--spectrum-assetcard-asset-size))
	cursor: pointer
	outline: none

global css .spectrum-AssetCard@lang(ja), .spectrum-AssetCard@lang(ko), .spectrum-AssetCard@lang(zh)
	--spectrum-assetcard-title-font-family: var(--spectrum-cjk-font-family-stack)
	--spectrum-assetcard-title-font-style: var(--spectrum-heading-cjk-font-style)
	--spectrum-assetcard-title-font-weight: var(--spectrum-heading-cjk-font-weight)
	--spectrum-assetcard-title-font-size: var(--spectrum-heading-cjk-size-xs)
	--spectrum-assetcard-title-line-height: var(--spectrum-heading-cjk-line-height)
	--spectrum-assetcard-title-letter-spacing: var(--spectrum-cjk-letter-spacing)
	--spectrum-assetcard-header-content-font-family: var(--spectrum-cjk-font-family-stack)
	--spectrum-assetcard-header-content-font-weight: var(--spectrum-body-cjk-font-weight)
	--spectrum-assetcard-header-content-line-height: var(--spectrum-body-cjk-line-height)
	--spectrum-assetcard-header-content-font-style: var(--spectrum-body-cjk-font-style)
	--spectrum-assetcard-header-content-letter-spacing: var(--spectrum-cjk-letter-spacing)
	--spectrum-assetcard-content-font-family: var(--spectrum-cjk-font-family-stack)
	--spectrum-assetcard-content-font-weight: var(--spectrum-body-cjk-font-weight)
	--spectrum-assetcard-content-line-height: var(--spectrum-body-cjk-line-height)
	--spectrum-assetcard-content-font-style: var(--spectrum-body-cjk-font-style)
	--spectrum-assetcard-content-letter-spacing: var(--spectrum-cjk-letter-spacing)

global css .spectrum-AssetCard.is-selected .spectrum-AssetCard-assetContainer@after, .spectrum-AssetCard.is-selected .spectrum-Checkbox-box@before, .spectrum-AssetCard@focus-visible .spectrum-AssetCard-assetContainer@after, .spectrum-AssetCard@focus-visible .spectrum-Checkbox-box@before
	border-color: var(--highcontrast-assetcard-border-color-hover, var(--mod-assetcard-border-color-hover, var(--spectrum-assetcard-border-color-hover)))

global css .spectrum-AssetCard@active .spectrum-AssetCard-assetContainer@after
	border-color: var(--mod-assetcard-border-color-down, var(--spectrum-assetcard-border-color-down))

global css .spectrum-AssetCard@focus-visible .spectrum-AssetCard-assetContainer@before
	opacity: 1

global css .spectrum-AssetCard-assetContainer
	position: relative
	display: flex
	align-items: center
	justify-content: center
	inline-size: var(--mod-assetcard-asset-size, var(--spectrum-assetcard-asset-size))
	block-size: var(--mod-assetcard-asset-size, var(--spectrum-assetcard-asset-size))
	border-radius: var(--mod-assetcard-border-radius, var(--spectrum-assetcard-border-radius))
	background-color: var(--mod-assetcard-background-color, var(--spectrum-assetcard-background-color))
	transition-property: border
	transition-duration: var(--mod-assetcard-asset-animation-duration, var(--spectrum-assetcard-asset-animation-duration))
	transition-timing-function: ease-in-out
	transition-delay: 0s

global css .spectrum-AssetCard-assetContainer@before
	content: ""
	position: absolute
	inset-block: calc(var(--mod-assetcard-focus-ring-gap, var(--spectrum-assetcard-focus-ring-gap)) * -1)
	inset-inline: calc(var(--mod-assetcard-focus-ring-gap, var(--spectrum-assetcard-focus-ring-gap)) * -1)
	border: var(--mod-assetcard-focus-indicator-thickness, var(--spectrum-assetcard-focus-indicator-thickness)) solid var(--mod-assectcard-focus-indicator-color, var(--spectrum-assestcard-focus-indicator-color))
	border-radius: var(--mod-assetcard-focus-ring-border-radius, var(--spectrum-assetcard-focus-ring-border-radius))
	opacity: 0
	pointer-events: none
	transition-property: opacity
	transition-duration: var(--mod-assetcard-asset-animation-duration, var(--spectrum-assetcard-asset-animation-duration))
	transition-timing-function: ease-in-out
	transition-delay: 0s

global css .spectrum-AssetCard-assetContainer@after
	content: ""
	position: absolute
	inset-block: 0
	inset-inline: 0
	z-index: 3
	border: var(--mod-assetcard-asset-container-border-size, var(--spectrum-assetcard-asset-container-border-size)) solid var(--mod-assetcard-border-color, var(--spectrum-assetcard-border-color))

global css .spectrum-AssetCard-asset, .spectrum-AssetCard-assetContainer@after
	border-radius: calc(var(--mod-assetcard-border-radius, var(--spectrum-assetcard-border-radius)) - 1px)

global css .spectrum-AssetCard-asset
	object-fit: contain
	inline-size: 100%
	block-size: 100%
	transition-property: inline-size, block-size
	transition-duration: var(--mod-assetcard-asset-animation-duration, var(--spectrum-assetcard-asset-animation-duration)), var(--mod-assetcard-asset-animation-duration, var(--spectrum-assetcard-asset-animation-duration))
	transition-timing-function: ease-in-out, ease-in-out
	transition-delay: 0s, 0s

global css .spectrum-AssetCard-header
	display: flex
	flex-direction: row
	align-items: center
	margin-block-start: var(--mod-assetcard-header-margin-block-start, var(--spectrum-assetcard-header-margin-block-start))

global css .spectrum-AssetCard-title
	flex-grow: 1
	color: var(--mod-assetcard-title-text-color, var(--spectrum-assetcard-title-text-color))
	font-family: var(--mod-assetcard-title-font-family, var(--spectrum-assetcard-title-font-family))
	font-weight: var(--mod-assetcard-title-font-weight, var(--spectrum-assetcard-title-font-weight))
	font-size: var(--mod-assetcard-title-font-size, var(--spectrum-assetcard-title-font-size))
	line-height: var(--mod-assetcard-title-line-height, var(--spectrum-assetcard-title-line-height))
	font-style: var(--mod-assetcard-title-font-style, var(--spectrum-assetcard-title-font-style))
	letter-spacing: var(--mod-assetcard-title-letter-spacing, var(--spectrum-assetcard-title-letter-spacing))

global css .spectrum-AssetCard-headerContent
	color: var(--mod-assetcard-header-content-text-color, var(--spectrum-assetcard-header-content-text-color))
	font-family: var(--mod-assetcard-header-content-font-family, var(--spectrum-assetcard-header-content-font-family))
	font-size: var(--mod-assetcard-header-content-font-size, var(--spectrum-assetcard-header-content-font-size))
	font-weight: var(--mod-assetcard-header-content-font-weight, var(--spectrum-assetcard-header-content-font-weight))
	line-height: var(--mod-assetcard-header-content-line-height, var(--spectrum-assetcard-header-content-line-height))
	font-style: var(--mod-assetcard-header-content-font-stlye, var(--spectrum-assetcard-header-content-font-style))
	letter-spacing: var(--mod-assetcard-header-content-letter-spacing, var(--spectrum-assetcard-header-content-letter-spacing))

global css .spectrum-AssetCard-content
	flex-grow: 1
	margin-block-start: var(--mod-assetcard-content-margin-block-start, var(--spectrum-assetcard-content-margin-block-start))
	color: var(--mod-assetcard-content-text-color, var(--spectrum-assetcard-content-text-color))
	font-family: var(--mod-assetcard-content-font-family, var(--spectrum-assetcard-content-font-family))
	font-size: var(--mod-assetcard-content-font-size, var(--spectrum-assetcard-content-font-size))
	font-weight: var(--mod-assetcard-content-font-weight, var(--spectrum-assetcard-content-font-weight))
	line-height: var(--mod-assetcard-content-line-height, var(--spectrum-assetcard-content-line-height))
	font-style: var(--mod-assetcard-content-font-style, var(--spectrum-assetcard-content-font-style))
	letter-spacing: var(--mod-assetcard-content-letter-spacing, var(--spectrum-assetcard-content-letter-spacing))

global css .spectrum-AssetCard-selectionOverlay
	position: absolute
	z-index: 1
	inset-block: 0
	inset-inline: 0
	background-color: initial
	pointer-events: none
	transition-property: background-color
	transition-duration: var(--mod-assetcard-asset-animation-duration, var(--spectrum-assetcard-asset-animation-duration))
	transition-timing-function: ease-in-out
	transition-delay: 0s
	border-radius: calc(var(--mod-assetcard-border-radius, var(--spectrum-assetcard-border-radius)) - 1px)

global css .spectrum-AssetCard-selectionIndicator
	position: absolute
	z-index: 2
	inset-inline-start: var(--mod-assetcard-selectionindicator-margin, var(--spectrum-assetcard-selectionindicator-margin))
	inset-block-start: var(--mod-assetcard-selectionindicator-margin, var(--spectrum-assetcard-selectionindicator-margin))
	display: none
	align-items: center
	justify-content: center
	inline-size: var(--mod-assetcard-selectionindicator-size, var(--spectrum-assetcard-selectionindicator-size))
	block-size: var(--mod-assetcard-selectionindicator-size, var(--spectrum-assetcard-selectionindicator-size))
	border-radius: var(--mod-assetcard-selectionindicator-border-radius, var(--spectrum-assetcard-selectionindicator-border-radius))
	box-shadow: 0 var(--spectrum-assetcard-selectionindicator-offset-y) var(--spectrum-assetcard-selectionindicator-blur) var(--spectrum-assetcard-selectionindicator-box-shadow-color)
	color: var(--highcontrast-assetcard-selectionindicator-color, var(--mod-assetcard-selectionindicator-color, var(--spectrum-assetcard-selectionindicator-color)))
	font-weight: var(--mod-assetcard-selectionindicator-font-weight, var(--spectrum-assetcard-selectionindicator-font-weight))
	font-size: var(--mod-assetcard-selectionindicator-font-size, var(--spectrum-assetcard-selectionindicator-font-size))
	transition-property: opacity
	transition-duration: var(--mod-assetcard-asset-animation-duration, var(--spectrum-assetcard-asset-animation-duration))
	transition-timing-function: ease-in-out
	transition-delay: 0s
	background-color: initial

global css .spectrum-AssetCard-selectionOrder
	line-height: 0

global css .spectrum-AssetCard.is-drop-target .spectrum-AssetCard-assetContainer@after, .spectrum-AssetCard.is-selected .spectrum-AssetCard-assetContainer@after
	border-color: var(--highcontrast-assetcard-border-color-selected, var(--mod-assetcard-border-color-selected, var(--spectrum-assetcard-border-color-selected)))

global css .spectrum-AssetCard.is-drop-target .spectrum-AssetCard-selectionOverlay, .spectrum-AssetCard.is-selected .spectrum-AssetCard-selectionOverlay
	background-color: var(--mod-assetcard-overlay-background-color, var(--spectrum-assetcard-overlay-background-color))

global css .spectrum-AssetCard.is-drop-target@active .spectrum-AssetCard-assetContainer@after, .spectrum-AssetCard.is-selected@active .spectrum-AssetCard-assetContainer@after
	border-color: var(--highcontrast-assectcard-border-color-selected-down, var(--mod-assectcard-border-color-selected-down, var(--spectrum-assetcard-border-color-selected-down)))

global css .spectrum-AssetCard--highlightSelection.is-selected .spectrum-AssetCard-asset
	inline-size: 90%
	block-size: 90%
	border-radius: 0

global css .spectrum-AssetCard--checkboxSelection .spectrum-AssetCard-selectionIndicator
	background-color: var(--mod-assetcard-selectionindicator-background-color-default, var(--spectrum-assetcard-selectionindicator-background-color-default))

global css .spectrum-AssetCard--checkboxSelection .spectrum-AssetCard-selectionIndicator .spectrum-AssetCard-selectionOrder
	display: none

global css .spectrum-AssetCard--checkboxSelection.is-selected .spectrum-AssetCard-selectionIndicator, .spectrum-AssetCard--checkboxSelection@focus-visible .spectrum-AssetCard-selectionIndicator
	display: flex
	pointer-events: all

global css @media(hover: hover)
	.spectrum-AssetCard@hover .spectrum-AssetCard-assetContainer@after, .spectrum-AssetCard@hover .spectrum-Checkbox-box@before
		border-color: var(--highcontrast-assetcard-border-color-hover, var(--mod-assetcard-border-color-hover, var(--spectrum-assetcard-border-color-hover)))
	.spectrum-AssetCard.is-drop-target@hover .spectrum-AssetCard-assetContainer@after, .spectrum-AssetCard.is-selected@hover .spectrum-AssetCard-assetContainer@after
		border-color: var(--highcontrast-assetcard-border-color-selected-hover, var(--mod-assetcard-border-color-selected-hover, var(--spectrum-assetcard-border-color-selected-hover)))
	.spectrum-AssetCard--checkboxSelection@hover .spectrum-AssetCard-selectionIndicator
		display: flex
		pointer-events: all

global css .spectrum-AssetCard--orderedSelection .spectrum-AssetCard-selectionIndicator
	background-color: var(--highcontrast-assetcard-selectionindicator-background-color-ordered, var(--mod-assetcard-selectionindicator-background-color-ordered, var(--spectrum-assetcard-selectionindicator-background-color-ordered)))

global css .spectrum-AssetCard--orderedSelection .spectrum-AssetCard-selectionIndicator .spectrum-AssetCard-checkbox
	display: none

global css .spectrum-AssetCard--orderedSelection.is-selected .spectrum-AssetCard-selectionIndicator
	display: flex
	pointer-events: all

global css @media(forced-colors: active)
	.spectrum-AssetCard
		--highcontrast-assetcard-border-color-hover: Highlight
		--highcontrast-assetcard-border-color-selected: Highlight
		--highcontrast-assetcard-border-color-selected-hover: Highlight
		--highcontrast-assectcard-border-color-selected-down: Highlight
		--highcontrast-assetcard-selectionindicator-background-color-ordered: Highlight
		--highcontrast-assetcard-selectionindicator-color: SelectedItemText
	.spectrum-AssetCard .spectrum-AssetCard-selectionOrder
		forced-color-adjust: none

# ---- @spectrum-css/assetcard/dist/themes/express.css

global css .spectrum.spectrum--express
	--system-asset-card-overlay-background-color: rgb(109 115 246 / 20%)
	--system-asset-card-background-color: var(--spectrum-gray-200)
	--system-asset-card-selectionindicator-background-color-default: rgb(var(--spectrum-gray-100-rgb), 0.9)
	--system-asset-card-selectionindicator-box-shadow-color: var(--spectrum-transparent-black-200)

# ==== Local styles of the AssetCard tag (kept by `bun run styles`) ====
#
# Everything the AssetCard adds to Spectrum. Spectrum's own rules are above.

# A card is a column — picture, then header, then whatever is said about it — and Spectrum's
# own rules lay that column out, so the tag is the column rather than a word in a line.
global css .isn-AssetCard
	display: flex
	flex-direction: column
	cursor: default

# The asset is a tag of its own here rather than the bare <img> Spectrum draws, so the class it
# is given has to reach the picture inside it.
global css .isn-AssetCard .spectrum-AssetCard-asset .spectrum-Asset-image, .isn-AssetCard .spectrum-AssetCard-asset .spectrum-Asset-file, .isn-AssetCard .spectrum-AssetCard-asset .spectrum-Asset-folder
	transition: inline-size var(--spectrum-assetcard-asset-animation-duration) ease-in-out, block-size var(--spectrum-assetcard-asset-animation-duration) ease-in-out

# A card that can be picked is a control: it takes the pointer and answers the keyboard.
global css .isn-AssetCard[role="checkbox"]
	cursor: pointer

# The checkmark drawn in the indicator, in place of Spectrum's own checkbox. Spectrum colours
# the indicator's content white, which is right for the number on the accent-coloured badge of
# an ordered card and invisible on the white badge of a ticked one.
global css .isn-AssetCard .spectrum-AssetCard--checkboxSelection .spectrum-AssetCard-selectionIndicator svg, .isn-AssetCard.spectrum-AssetCard--checkboxSelection .spectrum-AssetCard-selectionIndicator svg
	color: var(--spectrum-neutral-content-color-default)

# ==== Mod hooks read by this file (generated by `bun run styles`) ====
#
# Spectrum's --mod-* custom properties are override hooks: nothing declares them, so every
# read here falls through to the --spectrum-* token behind it until an app — or the docs Mods
# panel, which sets them on the wrapper — gives one a value on the element or an ancestor.
# Declaring them here with a value of their own would shadow those overrides, so this is a
# list of what the file reads, not a declaration of it.
#
# Its own:
#   --mod-assetcard-asset-animation-duration
#   --mod-assetcard-asset-container-border-size
#   --mod-assetcard-asset-size
#   --mod-assetcard-background-color
#   --mod-assetcard-border-color
#   --mod-assetcard-border-color-down
#   --mod-assetcard-border-color-hover
#   --mod-assetcard-border-color-selected
#   --mod-assetcard-border-color-selected-hover
#   --mod-assetcard-border-radius
#   --mod-assetcard-content-font-family
#   --mod-assetcard-content-font-size
#   --mod-assetcard-content-font-style
#   --mod-assetcard-content-font-weight
#   --mod-assetcard-content-letter-spacing
#   --mod-assetcard-content-line-height
#   --mod-assetcard-content-margin-block-start
#   --mod-assetcard-content-text-color
#   --mod-assetcard-focus-indicator-thickness
#   --mod-assetcard-focus-ring-border-radius
#   --mod-assetcard-focus-ring-gap
#   --mod-assetcard-header-content-font-family
#   --mod-assetcard-header-content-font-size
#   --mod-assetcard-header-content-font-stlye
#   --mod-assetcard-header-content-font-weight
#   --mod-assetcard-header-content-letter-spacing
#   --mod-assetcard-header-content-line-height
#   --mod-assetcard-header-content-text-color
#   --mod-assetcard-header-margin-block-start
#   --mod-assetcard-overlay-background-color
#   --mod-assetcard-selectionindicator-background-color-default
#   --mod-assetcard-selectionindicator-background-color-ordered
#   --mod-assetcard-selectionindicator-border-radius
#   --mod-assetcard-selectionindicator-color
#   --mod-assetcard-selectionindicator-font-size
#   --mod-assetcard-selectionindicator-font-weight
#   --mod-assetcard-selectionindicator-margin
#   --mod-assetcard-selectionindicator-size
#   --mod-assetcard-title-font-family
#   --mod-assetcard-title-font-size
#   --mod-assetcard-title-font-style
#   --mod-assetcard-title-font-weight
#   --mod-assetcard-title-letter-spacing
#   --mod-assetcard-title-line-height
#   --mod-assetcard-title-text-color
#
# Global, for a token of the same name (see theme/tokens.styles.imba):
#   --mod-assectcard-border-color-selected-down
#   --mod-assectcard-focus-indicator-color
