# Spectrum search
#
# Every rule this component is drawn with. It started as @spectrum-css/search, converted to
# Imba css by tools/spectrum-to-imba.ts, and is now the component's own: the package is no
# longer read and `bun run styles` no longer rewrites this file. Edit it here.
#
# Copyright Adobe. Licensed under the Apache License, Version 2.0
# <http://www.apache.org/licenses/LICENSE-2.0>. Distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND.

# ---- @spectrum-css/search/dist/index.css

global css .spectrum-Search.spectrum-Search--sizeXL
	--spectrum-search-border-radius: var(--spectrum-corner-radius-100)
	--spectrum-search-edge-to-visual: var(--spectrum-component-edge-to-visual-300)

global css .spectrum-Search.spectrum-Search--sizeL
	--spectrum-search-border-radius: var(--spectrum-corner-radius-100)
	--spectrum-search-edge-to-visual: var(--spectrum-component-edge-to-visual-200)

global css .spectrum-Search.spectrum-Search--sizeS
	--spectrum-search-border-radius: var(--spectrum-corner-radius-100)
	--spectrum-search-edge-to-visual: var(--spectrum-component-edge-to-visual-75)

global css .spectrum-Search, .spectrum-Search.spectrum-Search--sizeM
	--spectrum-search-border-radius: var(--spectrum-corner-radius-100)
	--spectrum-search-edge-to-visual: var(--spectrum-component-edge-to-visual-100)

global css .spectrum-Search
	--spectrum-search-border-color-default: var(--spectrum-gray-500)
	--spectrum-search-border-color-hover: var(--spectrum-gray-600)
	--spectrum-search-border-color-focus: var(--spectrum-gray-800)
	--spectrum-search-border-color-focus-hover: var(--spectrum-gray-900)
	--spectrum-search-border-color-key-focus: var(--spectrum-gray-800)
	--spectrum-search-background-color: var(--spectrum-gray-25)
	--spectrum-search-background-color-disabled: var(--spectrum-gray-25)
	--spectrum-search-border-color-disabled: var(--spectrum-gray-300)
	--spectrum-search-inline-size: var(--spectrum-field-width)
	--spectrum-search-block-size: var(--spectrum-component-height-100)
	--spectrum-search-button-inline-size: var(--spectrum-search-block-size)
	--spectrum-search-min-inline-size: calc(var(--spectrum-search-field-minimum-width-multiplier) * var(--spectrum-search-block-size))
	--spectrum-search-icon-size: var(--spectrum-workflow-icon-size-100)
	--spectrum-search-text-to-icon: var(--spectrum-text-to-visual-100)
	--spectrum-search-to-help-text: var(--spectrum-help-text-to-component)
	--spectrum-search-top-to-text: var(--spectrum-component-top-to-text-100)
	--spectrum-search-bottom-to-text: var(--spectrum-component-bottom-to-text-100)
	--spectrum-search-focus-indicator-thickness: var(--spectrum-focus-indicator-thickness)
	--spectrum-search-focus-indicator-gap: var(--spectrum-focus-indicator-gap)
	--spectrum-search-focus-indicator-color: var(--spectrum-focus-indicator-color)
	--spectrum-search-font-family: var(--spectrum-sans-font-family-stack)
	--spectrum-search-font-weight: var(--spectrum-regular-font-weight)
	--spectrum-search-font-style: var(--spectrum-default-font-style)
	--spectrum-search-line-height: var(--spectrum-line-height-100)
	--spectrum-search-color-default: var(--spectrum-neutral-content-color-default)
	--spectrum-search-color-hover: var(--spectrum-neutral-content-color-hover)
	--spectrum-search-color-focus: var(--spectrum-neutral-content-color-focus)
	--spectrum-search-color-focus-hover: var(--spectrum-neutral-content-color-focus-hover)
	--spectrum-search-color-key-focus: var(--spectrum-neutral-content-color-key-focus)
	--spectrum-search-border-width: var(--spectrum-border-width-100)
	--spectrum-search-color-disabled: var(--spectrum-disabled-content-color)
	--mod-textfield-font-family: var(--mod-search-font-family, var(--spectrum-search-font-family))
	--mod-textfield-font-weight: var(--mod-search-font-weight, var(--spectrum-search-font-weight))
	--mod-textfield-corner-radius: var(--mod-search-border-radius, var(--spectrum-search-border-radius))
	--mod-textfield-border-width: var(--mod-search-border-width, var(--spectrum-search-border-width))
	--mod-textfield-focus-indicator-gap: var(--mod-search-focus-indicator-gap, var(--spectrum-search-focus-indicator-gap))
	--mod-textfield-focus-indicator-width: var(--mod-search-focus-indicator-thickness, var(--spectrum-search-focus-indicator-thickness))
	--mod-textfield-focus-indicator-color: var(--mod-search-focus-indicator-color, var(--spectrum-search-focus-indicator-color))
	--mod-textfield-text-color-default: var(--mod-search-color-default, var(--spectrum-search-color-default))
	--mod-textfield-text-color-hover: var(--mod-search-color-hover, var(--spectrum-search-color-hover))
	--mod-textfield-text-color-focus: var(--mod-search-color-focus, var(--spectrum-search-color-focus))
	--mod-textfield-text-color-focus-hover: var(--mod-search-color-focus-hover, var(--spectrum-search-color-focus-hover))
	--mod-textfield-text-color-keyboard-focus: var(--mod-search-color-key-focus, var(--spectrum-search-color-key-focus))
	--mod-textfield-text-color-disabled: var(--mod-search-color-disabled, var(--spectrum-search-color-disabled))
	--mod-textfield-border-color: var(--mod-search-border-color-default, var(--spectrum-search-border-color-default))
	--mod-textfield-border-color-hover: var(--mod-search-border-color-hover, var(--spectrum-search-border-color-hover))
	--mod-textfield-border-color-focus: var(--mod-search-border-color-focus, var(--spectrum-search-border-color-focus))
	--mod-textfield-border-color-focus-hover: var(--mod-search-border-color-focus-hover, var(--spectrum-search-border-color-focus-hover))
	--mod-textfield-border-color-keyboard-focus: var(--mod-search-border-color-key-focus, var(--spectrum-search-border-color-key-focus))
	--mod-textfield-border-color-disabled: var(--mod-search-border-color-disabled, var(--spectrum-search-border-color-disabled))
	--mod-textfield-background-color: var(--mod-search-background-color, var(--spectrum-search-background-color))
	--mod-textfield-background-color-disabled: var(--mod-search-background-color-disabled, var(--spectrum-search-background-color-disabled))
	display: inline-block
	position: relative
	inline-size: var(--mod-search-inline-size, var(--spectrum-search-inline-size))
	min-inline-size: var(--mod-search-min-inline-size, var(--spectrum-search-min-inline-size))

global css .spectrum-Search .spectrum-HelpText
	margin-block-start: var(--mod-search-to-help-text, var(--spectrum-search-to-help-text))

global css .spectrum-Search--sizeS
	--spectrum-search-block-size: var(--spectrum-component-height-75)
	--spectrum-search-icon-size: var(--spectrum-workflow-icon-size-75)
	--spectrum-search-text-to-icon: var(--spectrum-text-to-visual-75)

global css .spectrum-Search--sizeL
	--spectrum-search-block-size: var(--spectrum-component-height-200)
	--spectrum-search-icon-size: var(--spectrum-workflow-icon-size-200)
	--spectrum-search-text-to-icon: var(--spectrum-text-to-visual-200)

global css .spectrum-Search--sizeXL
	--spectrum-search-block-size: var(--spectrum-component-height-300)
	--spectrum-search-icon-size: var(--spectrum-workflow-icon-size-300)
	--spectrum-search-text-to-icon: var(--spectrum-text-to-visual-300)

global css @media(forced-colors: active)
	.spectrum-Search .spectrum-Search-textfield, .spectrum-Search .spectrum-Search-textfield .spectrum-Textfield-input.spectrum-Search-input
		--highcontrast-search-color-default: CanvasText
		--highcontrast-search-color-hover: CanvasText
		--highcontrast-search-color-focus: CanvasText
		--highcontrast-search-color-disabled: GrayText
	.spectrum-Search .spectrum-Search-clearButton .spectrum-ClearButton-fill
		forced-color-adjust: none
		background-color: initial

# Search marks itself invalid on the field's border alone — it draws no validation mark of its
# own — so the cross stays flush with the end of the field in every state.
global css .spectrum-Search-clearButton
	position: absolute
	inset-inline-end: 0
	inset-block-start: 0

global css .spectrum-Search-clearButton, .spectrum-Search-clearButton .spectrum-ClearButton-fill
	border-radius: var(--mod-search-border-radius, var(--spectrum-search-border-radius))

global css .spectrum-Search.is-disabled .spectrum-Search-clearButton
	display: none

global css .spectrum-Search-textfield
	inline-size: 100%

global css .spectrum-Search-icon
	--spectrum-search-color: var(--highcontrast-search-color-default, var(--mod-search-color-default, var(--spectrum-search-color-default)))
	display: block
	position: absolute
	inset-block: 0
	margin-block: auto
	color: var(--spectrum-search-color)

global css .spectrum-Search-textfield.is-focused .spectrum-Search-icon
	--spectrum-search-color: var(--highcontrast-search-color-focus, var(--mod-search-color-focus, var(--spectrum-search-color-focus)))

global css .spectrum-Search-textfield.is-keyboardFocused .spectrum-Search-icon
	--spectrum-search-color: var(--highcontrast-search-color-focus, var(--mod-search-color-key-focus, var(--spectrum-search-color-key-focus)))

global css .spectrum-Search-textfield.is-disabled .spectrum-Search-icon
	--spectrum-search-color: var(--highcontrast-search-color-disabled, var(--mod-search-color-disabled, var(--spectrum-search-color-disabled)))

global css @media(hover: hover)
	.spectrum-Search-textfield@hover .spectrum-Search-icon
		--spectrum-search-color: var(--highcontrast-search-color-hover, var(--mod-search-color-hover, var(--spectrum-search-color-hover)))
	.spectrum-Search-textfield.is-focused@hover .spectrum-Search-icon
		--spectrum-search-color: var(--highcontrast-search-color-focus, var(--mod-search-color-focus-hover, var(--spectrum-search-color-focus-hover)))
	.spectrum-Search-textfield.is-disabled@hover .spectrum-Search-icon
		--spectrum-search-color: var(--highcontrast-search-color-disabled, var(--mod-search-color-disabled, var(--spectrum-search-color-disabled)))

global css .spectrum-Textfield-input.spectrum-Search-input
	appearance: none
	block-size: var(--mod-search-block-size, var(--spectrum-search-block-size))
	padding-block-start: calc(var(--mod-search-top-to-text, var(--spectrum-search-top-to-text)) - var(--mod-search-border-width, var(--spectrum-search-border-width)))
	padding-block-end: calc(var(--mod-search-bottom-to-text, var(--spectrum-search-bottom-to-text)) - var(--mod-search-border-width, var(--spectrum-search-border-width)))
	font-style: var(--mod-search-font-style, var(--spectrum-search-font-style))
	line-height: var(--mod-search-line-height, var(--spectrum-search-line-height))

global css .spectrum-Textfield-input.spectrum-Search-input::-webkit-search-cancel-button, .spectrum-Textfield-input.spectrum-Search-input::-webkit-search-decoration
	appearance: none

global css .spectrum-Search@not(.spectrum-Search--quiet) .spectrum-Search-icon
	inset-inline-start: var(--mod-search-edge-to-visual, var(--spectrum-search-edge-to-visual))

global css .spectrum-Search@not(.spectrum-Search--quiet) .spectrum-Textfield-input.spectrum-Search-input
	padding-inline-start: calc(var(--mod-search-edge-to-visual, var(--spectrum-search-edge-to-visual)) - var(--mod-search-border-width, var(--spectrum-search-border-width)) + var(--mod-search-icon-size, var(--spectrum-search-icon-size)) + var(--mod-search-text-to-icon, var(--spectrum-search-text-to-icon)))
	padding-inline-end: var(--mod-search-button-inline-size, var(--spectrum-search-button-inline-size))

global css .spectrum-Search--quiet
	--spectrum-search-background-color: rgb(0 0 0 / 0%)
	--spectrum-search-background-color-disabled: rgb(0 0 0 / 0%)
	--spectrum-search-border-color-disabled: var(--spectrum-disabled-border-color)
	--mod-search-border-radius: 0
	--mod-search-edge-to-visual: var(--spectrum-field-edge-to-visual-quiet)

global css .spectrum-Search--quiet .spectrum-Textfield-input.spectrum-Search-input
	border-radius: var(--mod-search-border-radius, var(--spectrum-search-border-radius))
	padding-inline-start: calc(var(--mod-search-edge-to-visual, var(--spectrum-search-edge-to-visual)) - var(--mod-search-border-width, var(--spectrum-search-border-width)) + var(--mod-search-icon-size, var(--spectrum-search-icon-size)) + var(--mod-search-text-to-icon, var(--spectrum-search-text-to-icon)))
	padding-inline-end: var(--mod-search-button-inline-size, var(--spectrum-search-button-inline-size))
	padding-block-start: var(--mod-search-top-to-text, var(--spectrum-search-top-to-text))

# ---- @spectrum-css/search/dist/themes/express.css

global css .spectrum.spectrum--express
	--system-search-border-color-default: var(--spectrum-gray-400)
	--system-search-border-color-hover: var(--spectrum-gray-500)
	--system-search-border-color-focus: var(--spectrum-gray-800)
	--system-search-border-color-focus-hover: var(--spectrum-gray-900)
	--system-search-border-color-key-focus: var(--spectrum-gray-900)
	--system-search-background-color: var(--spectrum-gray-50)
	--system-search-background-color-disabled: var(--spectrum-disabled-background-color)
	--system-search-border-color-disabled: var(--spectrum-disabled-background-color)
	--system-search-border-radius: calc(var(--spectrum-component-height-100) / 2)
	--system-search-size-m-border-radius: calc(var(--spectrum-component-height-100) / 2)
	--system-search-edge-to-visual: var(--spectrum-component-pill-edge-to-visual-100)
	--system-search-size-m-edge-to-visual: var(--spectrum-component-pill-edge-to-visual-100)
	--system-search-size-s-border-radius: calc(var(--spectrum-component-height-75) / 2)
	--system-search-size-s-edge-to-visual: var(--spectrum-component-pill-edge-to-visual-75)
	--system-search-size-l-border-radius: calc(var(--spectrum-component-height-200) / 2)
	--system-search-size-l-edge-to-visual: var(--spectrum-component-pill-edge-to-visual-200)
	--system-search-size-xl-border-radius: calc(var(--spectrum-component-height-300) / 2)
	--system-search-size-xl-edge-to-visual: var(--spectrum-component-pill-edge-to-visual-300)
	--system-search-quiet-background-color-disabled: rgb(0 0 0 / 0%)
	--system-search-quiet-border-color-disabled: var(--spectrum-disabled-border-color)

#
# Everything the Search adds to Spectrum. Spectrum's own rules are above.

# The label, the field and the help text sit one under the other; the field takes the width it
# is given.
global css .spectrum-Search-host
	display: inline-flex
	flex-direction: column
	gap: var(--spectrum-spacing-75)

global css .spectrum-Search-host.is-full-width
	display: flex
	inline-size: 100%

global css .spectrum-Search-field
	position: relative
	inline-size: 100%

# Spectrum draws the input itself as the box, with the magnifier placed over it; the chips are
# placed the same way, at the end of the field, and the input is given room so what is typed
# never runs under them.
global css .spectrum-Search-textfield
	inline-size: 100%

global css .spectrum-Textfield-input.spectrum-Search-input
	inline-size: 100%

global css .spectrum-Textfield-input.spectrum-Search-input.has-tags
	padding-inline-end: 55%

# The chips keep to one line and scroll sideways rather than growing the field downwards: a
# field that changes height as it is typed into moves everything under it.
global css .spectrum-Search-tags
	position: absolute
	# clear of the cross, which sits at the very end of the field
	inset-inline-end: 2.4em
	inset-block-start: 50%
	transform: translateY(-50%)
	display: flex
	align-items: center
	gap: var(--spectrum-spacing-75)
	max-inline-size: 50%
	overflow-x: auto
	scrollbar-width: none

# The chips in the field are Tag components (tag/), so everything but their place in the row
# comes from there.
global css .spectrum-Search-tag
	flex: 0 0 auto

global css .spectrum-Search-tag--draggable
	cursor: grab

global css .spectrum-Search-tag--draggable@active
	cursor: grabbing

# The cross, or the spinner that stands in for it while a search is running, sits at the end of
# the field whatever is in it.
global css .spectrum-Search-clear
	position: absolute
	inset-inline-end: var(--spectrum-spacing-75)
	inset-block-start: 50%
	transform: translateY(-50%)
	display: flex
	align-items: center

global css .spectrum-Search-host--fullHeight .spectrum-Search-textfield
	min-block-size: var(--spectrum-component-height-300)

global css .spectrum-Search-host--fullHeight .spectrum-Search-icon
	inline-size: 24px
	block-size: 24px

# ==== Mod hooks read by this file (generated by `bun run styles`) ====
#
# Spectrum's --mod-* custom properties are override hooks: nothing declares them, so every
# read here falls through to the --spectrum-* token behind it until an app — or the docs Mods
# panel, which sets them on the wrapper — gives one a value on the element or an ancestor.
# Declaring them here with a value of their own would shadow those overrides, so this is a
# list of what the file reads, not a declaration of it.
#
# Its own:
#   --mod-search-background-color
#   --mod-search-background-color-disabled
#   --mod-search-block-size
#   --mod-search-border-color-default
#   --mod-search-border-color-disabled
#   --mod-search-border-color-focus
#   --mod-search-border-color-focus-hover
#   --mod-search-border-color-hover
#   --mod-search-border-color-key-focus
#   --mod-search-border-radius
#   --mod-search-border-width
#   --mod-search-bottom-to-text
#   --mod-search-button-inline-size
#   --mod-search-color-default
#   --mod-search-color-disabled
#   --mod-search-color-focus
#   --mod-search-color-focus-hover
#   --mod-search-color-hover
#   --mod-search-color-key-focus
#   --mod-search-edge-to-visual
#   --mod-search-focus-indicator-color
#   --mod-search-focus-indicator-gap
#   --mod-search-focus-indicator-thickness
#   --mod-search-font-family
#   --mod-search-font-style
#   --mod-search-font-weight
#   --mod-search-icon-size
#   --mod-search-inline-size
#   --mod-search-line-height
#   --mod-search-min-inline-size
#   --mod-search-text-to-icon
#   --mod-search-to-help-text
#   --mod-search-top-to-text
