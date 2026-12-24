# Spectrum tabs
#
# Every rule this component is drawn with. It started as @spectrum-css/tabs, converted to
# Imba css by tools/spectrum-to-imba.ts, and is now the component's own: the package is no
# longer read and `bun run styles` no longer rewrites this file. Edit it here.
#
# Copyright Adobe. Licensed under the Apache License, Version 2.0
# <http://www.apache.org/licenses/LICENSE-2.0>. Distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND.

# ---- @spectrum-css/tabs/dist/index.css

global css .spectrum-Tabs
	--spectrum-tabs-font-weight: var(--spectrum-regular-font-weight)
	--spectrum-tabs-divider-background-color: var(--spectrum-gray-200)
	--spectrum-tabs-item-height: var(--spectrum-tab-item-height-medium)
	--spectrum-tabs-item-horizontal-spacing: var(--spectrum-tab-item-to-tab-item-horizontal-medium)
	--spectrum-tabs-item-vertical-spacing: var(--spectrum-tab-item-to-tab-item-vertical-medium)
	--spectrum-tabs-start-to-edge: var(--spectrum-tab-item-start-to-edge-medium)
	--spectrum-tabs-top-to-text: var(--spectrum-tab-item-top-to-text-medium)
	--spectrum-tabs-bottom-to-text: var(--spectrum-tab-item-bottom-to-text-medium)
	--spectrum-tabs-icon-size: var(--spectrum-workflow-icon-size-75)
	--spectrum-tabs-icon-to-text: var(--spectrum-text-to-visual-100)
	--spectrum-tabs-top-to-icon: var(--spectrum-tab-item-top-to-workflow-icon-medium)
	--spectrum-tabs-color: var(--spectrum-neutral-subdued-content-color-default)
	--spectrum-tabs-color-selected: var(--spectrum-neutral-subdued-content-color-down)
	--spectrum-tabs-color-hover: var(--spectrum-neutral-subdued-content-color-hover)
	--spectrum-tabs-color-key-focus: var(--spectrum-neutral-subdued-content-color-key-focus)
	--spectrum-tabs-color-disabled: var(--spectrum-gray-500)
	--spectrum-tabs-font-family: var(--spectrum-sans-font-family-stack)
	--spectrum-tabs-font-style: var(--spectrum-default-font-style)
	--spectrum-tabs-font-size: var(--spectrum-font-size-100)
	--spectrum-tabs-line-height: var(--spectrum-line-height-100)
	--spectrum-tabs-focus-indicator-width: var(--spectrum-focus-indicator-thickness)
	--spectrum-tabs-focus-indicator-border-radius: var(--spectrum-corner-radius-100)
	--spectrum-tabs-focus-indicator-gap: var(--spectrum-tab-item-focus-indicator-gap-medium)
	--spectrum-tabs-focus-indicator-color: var(--spectrum-focus-indicator-color)
	--spectrum-tabs-selection-indicator-color: var(--spectrum-neutral-subdued-content-color-down)
	--spectrum-tabs-list-background-direction: top
	--spectrum-tabs-divider-size: var(--spectrum-border-width-200)
	--spectrum-tabs-divider-border-radius: 1px
	--spectrum-tabs-animation-duration: var(--spectrum-animation-duration-100)
	--spectrum-tabs-animation-ease: var(--spectrum-animation-ease-in-out)

global css .spectrum-Tabs.spectrum-Tabs--sizeS
	--spectrum-tabs-item-height: var(--spectrum-tab-item-height-small)
	--spectrum-tabs-item-horizontal-spacing: var(--spectrum-tab-item-to-tab-item-horizontal-small)
	--spectrum-tabs-item-vertical-spacing: var(--spectrum-tab-item-to-tab-item-vertical-small)
	--spectrum-tabs-start-to-edge: var(--spectrum-tab-item-start-to-edge-small)
	--spectrum-tabs-top-to-text: var(--spectrum-tab-item-top-to-text-small)
	--spectrum-tabs-bottom-to-text: var(--spectrum-tab-item-bottom-to-text-small)
	--spectrum-tabs-icon-size: var(--spectrum-workflow-icon-size-50)
	--spectrum-tabs-icon-to-text: var(--spectrum-text-to-visual-75)
	--spectrum-tabs-top-to-icon: var(--spectrum-tab-item-top-to-workflow-icon-small)
	--spectrum-tabs-focus-indicator-gap: var(--spectrum-tab-item-focus-indicator-gap-small)
	--spectrum-tabs-font-size: var(--spectrum-font-size-75)

global css .spectrum-Tabs.spectrum-Tabs--sizeL
	--spectrum-tabs-item-height: var(--spectrum-tab-item-height-large)
	--spectrum-tabs-item-horizontal-spacing: var(--spectrum-tab-item-to-tab-item-horizontal-large)
	--spectrum-tabs-item-vertical-spacing: var(--spectrum-tab-item-to-tab-item-vertical-large)
	--spectrum-tabs-start-to-edge: var(--spectrum-tab-item-start-to-edge-large)
	--spectrum-tabs-top-to-text: var(--spectrum-tab-item-top-to-text-large)
	--spectrum-tabs-bottom-to-text: var(--spectrum-tab-item-bottom-to-text-large)
	--spectrum-tabs-icon-size: var(--spectrum-workflow-icon-size-100)
	--spectrum-tabs-icon-to-text: var(--spectrum-text-to-visual-200)
	--spectrum-tabs-top-to-icon: var(--spectrum-tab-item-top-to-workflow-icon-large)
	--spectrum-tabs-focus-indicator-gap: var(--spectrum-tab-item-focus-indicator-gap-large)
	--spectrum-tabs-font-size: var(--spectrum-font-size-200)

global css .spectrum-Tabs.spectrum-Tabs--sizeXL
	--spectrum-tabs-item-height: var(--spectrum-tab-item-height-extra-large)
	--spectrum-tabs-item-horizontal-spacing: var(--spectrum-tab-item-to-tab-item-horizontal-extra-large)
	--spectrum-tabs-item-vertical-spacing: var(--spectrum-tab-item-to-tab-item-vertical-extra-large)
	--spectrum-tabs-start-to-edge: var(--spectrum-tab-item-start-to-edge-extra-large)
	--spectrum-tabs-top-to-text: var(--spectrum-tab-item-top-to-text-extra-large)
	--spectrum-tabs-bottom-to-text: var(--spectrum-tab-item-bottom-to-text-extra-large)
	--spectrum-tabs-icon-size: var(--spectrum-workflow-icon-size-200)
	--spectrum-tabs-icon-to-text: var(--spectrum-text-to-visual-300)
	--spectrum-tabs-top-to-icon: var(--spectrum-tab-item-top-to-workflow-icon-extra-large)
	--spectrum-tabs-focus-indicator-gap: var(--spectrum-tab-item-focus-indicator-gap-extra-large)
	--spectrum-tabs-font-size: var(--spectrum-font-size-300)

global css .spectrum-Tabs.spectrum-Tabs--emphasized
	--mod-tabs-color-selected: var(--mod-tabs-color-selected-emphasized, var(--spectrum-accent-content-color-default))
	--mod-tabs-color-hover: var(--mod-tabs-color-hover-emphasized, var(--spectrum-accent-content-color-hover))
	--mod-tabs-color-key-focus: var(--mod-tabs-color-key-focus-emphasized, var(--spectrum-accent-content-color-key-focus))
	--mod-tabs-selection-indicator-color: var(--mod-tabs-selection-indicator-color-emphasized, var(--spectrum-accent-content-color-default))

global css .spectrum-Tabs--vertical
	--mod-tabs-list-background-direction: var(--mod-tabs-list-background-direction-vertical, right)

global css .spectrum-Tabs--vertical-right
	--mod-tabs-list-background-direction: var(--mod-tabs-list-background-direction-vertical-right, left)

global css .spectrum-Tabs--vertical@dir(rtl), [dir="rtl"] .spectrum-Tabs--vertical
	--mod-tabs-list-background-direction: var(--mod-tabs-list-background-direction-vertical, left)

global css .spectrum-Tabs--vertical-right@dir(rtl), [dir="rtl"] .spectrum-Tabs--vertical-right
	--mod-tabs-list-background-direction: var(--mod-tabs-list-background-direction-vertical, right)

global css .spectrum-Tabs.spectrum-Tabs--compact
	--mod-tabs-item-height: var(--mod-tabs-item-height-compact, var(--spectrum-tab-item-compact-height-medium))
	--mod-tabs-top-to-text: var(--mod-tabs-top-to-text-compact, var(--spectrum-tab-item-top-to-text-compact-medium))
	--mod-tabs-bottom-to-text: var(--mod-tabs-bottom-to-text-compact, var(--spectrum-tab-item-top-to-text-compact-medium))
	--mod-tabs-top-to-icon: var(--mod-tabs-top-to-icon-compact, var(--spectrum-tab-item-top-to-workflow-icon-compact-medium))

global css .spectrum-Tabs.spectrum-Tabs--compact.spectrum-Tabs--sizeS
	--mod-tabs-item-height: var(--mod-tabs-item-height-compact, var(--spectrum-tab-item-compact-height-small))
	--mod-tabs-top-to-text: var(--mod-tabs-top-to-text-compact, var(--spectrum-tab-item-top-to-text-compact-small))
	--mod-tabs-bottom-to-text: var(--mod-tabs-bottom-to-text-compact, var(--spectrum-tab-item-top-to-text-compact-small))
	--mod-tabs-top-to-icon: var(--mod-tabs-top-to-icon-compact, var(--spectrum-tab-item-top-to-workflow-icon-compact-small))

global css .spectrum-Tabs.spectrum-Tabs--compact.spectrum-Tabs--sizeL
	--mod-tabs-item-height: var(--mod-tabs-item-height-compact, var(--spectrum-tab-item-compact-height-large))
	--mod-tabs-top-to-text: var(--mod-tabs-top-to-text-compact, var(--spectrum-tab-item-top-to-text-compact-large))
	--mod-tabs-bottom-to-text: var(--mod-tabs-bottom-to-text-compact, var(--spectrum-tab-item-top-to-text-compact-large))
	--mod-tabs-top-to-icon: var(--mod-tabs-top-to-icon-compact, var(--spectrum-tab-item-top-to-workflow-icon-compact-large))

global css .spectrum-Tabs.spectrum-Tabs--compact.spectrum-Tabs--sizeXL
	--mod-tabs-item-height: var(--mod-tabs-item-height-compact, var(--spectrum-tab-item-compact-height-extra-large))
	--mod-tabs-top-to-text: var(--mod-tabs-top-to-text-compact, var(--spectrum-tab-item-top-to-text-compact-extra-large))
	--mod-tabs-bottom-to-text: var(--mod-tabs-bottom-to-text-compact, var(--spectrum-tab-item-top-to-text-compact-extra-large))
	--mod-tabs-top-to-icon: var(--mod-tabs-top-to-icon-compact, var(--spectrum-tab-item-top-to-workflow-icon-compact-extra-large))

global css .spectrum-Tabs
	display: flex
	position: relative
	z-index: 0
	margin: 0
	padding-block: 0
	vertical-align: top
	background: linear-gradient(to var(--mod-tabs-list-background-direction, var(--spectrum-tabs-list-background-direction)), var(--highcontrast-tabs-divider-background-color, var(--mod-tabs-divider-background-color, var(--spectrum-tabs-divider-background-color))) 0 var(--mod-tabs-divider-size, var(--spectrum-tabs-divider-size)), rgb(0 0 0 / 0%) var(--mod-tabs-divider-size, var(--spectrum-tabs-divider-size)))

global css .spectrum-Tabs-item
	position: relative
	box-sizing: border-box
	block-size: calc(var(--mod-tabs-item-height, var(--spectrum-tabs-item-height)) - var(--mod-tabs-divider-size, var(--spectrum-tabs-divider-size)))
	z-index: 1
	-webkit-text-decoration: none
	text-decoration: none
	white-space: nowrap
	color: var(--highcontrast-tabs-color, var(--mod-tabs-color, var(--spectrum-tabs-color)))
	transition-property: color
	transition-duration: var(--mod-tabs-animation-duration, var(--spectrum-tabs-animation-duration))
	transition-timing-function: ease-out
	transition-delay: 0s
	cursor: pointer
	outline: none

global css .spectrum-Tabs-item .spectrum-Icon
	block-size: var(--mod-tabs-icon-size, var(--spectrum-tabs-icon-size))
	inline-size: var(--mod-tabs-icon-size, var(--spectrum-tabs-icon-size))
	margin-block-start: var(--mod-tabs-top-to-icon, var(--spectrum-tabs-top-to-icon))

global css .spectrum-Tabs-item .spectrum-Icon + .spectrum-Tabs-itemLabel
	margin-inline-start: var(--mod-tabs-icon-to-text, var(--spectrum-tabs-icon-to-text))

global css .spectrum-Tabs-item@before
	content: ""
	position: absolute
	box-sizing: border-box
	block-size: calc(100% - var(--mod-tabs-top-to-text, var(--spectrum-tabs-top-to-text)))
	inline-size: calc(100% + var(--mod-tabs-focus-indicator-gap, var(--spectrum-tabs-focus-indicator-gap)) * 2)
	inset-block-start: calc(var(--mod-tabs-top-to-text, var(--spectrum-tabs-top-to-text)) / 2)
	inset-inline-start: calc(var(--mod-tabs-focus-indicator-gap, var(--spectrum-tabs-focus-indicator-gap)) * -1)
	inset-inline-end: calc(var(--mod-tabs-focus-indicator-gap, var(--spectrum-tabs-focus-indicator-gap)) * -1)
	border: var(--mod-tabs-focus-indicator-width, var(--spectrum-tabs-focus-indicator-width)) solid rgb(0 0 0 / 0%)
	border-radius: var(--mod-tabs-focus-indicator-border-radius, var(--spectrum-tabs-focus-indicator-border-radius))
	pointer-events: none

global css @media(hover: hover)
	.spectrum-Tabs-item@hover
		color: var(--highcontrast-tabs-color-hover, var(--mod-tabs-color-hover, var(--spectrum-tabs-color-hover)))

global css .spectrum-Tabs-item.is-selected
	color: var(--highcontrast-tabs-color-selected, var(--mod-tabs-color-selected, var(--spectrum-tabs-color-selected)))

global css .spectrum-Tabs-item.is-disabled
	cursor: default
	color: var(--highcontrast-tabs-color-disabled, var(--mod-tabs-color-disabled, var(--spectrum-tabs-color-disabled)))

global css .spectrum-Tabs-item.is-disabled .spectrum-Tabs-itemLabel
	cursor: default

global css .spectrum-Tabs-item@focus-visible
	color: var(--highcontrast-tabs-color-key-focus, var(--mod-tabs-color-key-focus, var(--spectrum-tabs-color-key-focus)))

global css .spectrum-Tabs-item@focus-visible@before
	border-color: var(--highcontrast-tabs-focus-indicator-color, var(--mod-tabs-focus-indicator-color, var(--spectrum-tabs-focus-indicator-color)))

global css .spectrum-Tabs-itemLabel
	cursor: pointer
	display: inline-block
	vertical-align: top
	font-family: var(--mod-tabs-font-family, var(--spectrum-tabs-font-family))
	font-style: var(--mod-tabs-font-style, var(--spectrum-tabs-font-style))
	font-size: var(--mod-tabs-font-size, var(--spectrum-tabs-font-size))
	font-weight: var(--mod-tabs-font-weight, var(--spectrum-tabs-font-weight))
	line-height: var(--mod-tabs-line-height, var(--spectrum-tabs-line-height))
	margin-block-start: var(--mod-tabs-top-to-text, var(--spectrum-tabs-top-to-text))
	margin-block-end: var(--mod-tabs-bottom-to-text, var(--spectrum-tabs-bottom-to-text))
	-webkit-text-decoration: none
	text-decoration: none

global css .spectrum-Tabs-itemLabel@empty
	display: none

global css .spectrum-Tabs-selectionIndicator
	position: absolute
	inset-inline-start: 0
	background-color: var(--highcontrast-tabs-selection-indicator-color, var(--mod-tabs-selection-indicator-color, var(--spectrum-tabs-selection-indicator-color)))
	z-index: 0
	transition-property: transform
	transition-duration: var(--mod-tabs-animation-duration, var(--spectrum-tabs-animation-duration))
	transition-timing-function: ease
	transition-delay: var(--mod-tabs-animation-ease, var(--spectrum-tabs-animation-ease))
	transform-origin: top left
	border-radius: var(--mod-tabs-divider-border-radius, var(--spectrum-tabs-divider-border-radius))

global css .spectrum-Tabs--horizontal
	align-items: center

global css .spectrum-Tabs--horizontal .spectrum-Tabs-item
	vertical-align: top

global css .spectrum-Tabs--horizontal .spectrum-Tabs-item + @not(.spectrum-Tabs-selectionIndicator)
	margin-inline-start: var(--mod-tabs-item-horizontal-spacing, var(--spectrum-tabs-item-horizontal-spacing))

global css .spectrum-Tabs--horizontal .spectrum-Tabs-selectionIndicator
	position: absolute
	inset-block-end: 0
	block-size: var(--mod-tabs-divider-size, var(--spectrum-tabs-divider-size))

global css .spectrum-Tabs--horizontal.spectrum-Tabs--compact
	box-sizing: initial
	align-items: end

global css .spectrum-Tabs--quiet
	display: inline-flex
	background: none
	border-color: rgb(0 0 0 / 0%)

global css .spectrum-Tabs--quiet .spectrum-Tabs-selectionIndicator
	padding-inline-start: var(--mod-tabs-start-to-item-quiet)

global css .spectrum-Tabs--vertical, .spectrum-Tabs--vertical-right
	display: inline-flex
	flex-direction: column
	padding: 0

global css .spectrum-Tabs--vertical-right.spectrum-Tabs--quiet, .spectrum-Tabs--vertical.spectrum-Tabs--quiet
	border-color: rgb(0 0 0 / 0%)

global css .spectrum-Tabs--vertical .spectrum-Tabs-item, .spectrum-Tabs--vertical-right .spectrum-Tabs-item
	block-size: var(--mod-tabs-item-height, var(--spectrum-tabs-item-height))
	line-height: var(--mod-tabs-item-height, var(--spectrum-tabs-item-height))
	padding-block: 0
	margin-block-end: var(--mod-tabs-item-vertical-spacing, var(--spectrum-tabs-item-vertical-spacing))
	margin-inline-start: var(--mod-tabs-start-to-edge, var(--spectrum-tabs-start-to-edge))
	margin-inline-end: var(--mod-tabs-start-to-edge, var(--spectrum-tabs-start-to-edge))

global css .spectrum-Tabs--vertical .spectrum-Tabs-item@before, .spectrum-Tabs--vertical-right .spectrum-Tabs-item@before
	inset-inline-start: calc(var(--mod-tabs-focus-indicator-gap, var(--spectrum-tabs-focus-indicator-gap)) * -1)

global css .spectrum-Tabs--vertical .spectrum-Icon, .spectrum-Tabs--vertical-right .spectrum-Icon
	line-height: var(--mod-tabs-item-height, var(--spectrum-tabs-item-height))

global css .spectrum-Tabs--vertical .spectrum-Tabs-selectionIndicator, .spectrum-Tabs--vertical-right .spectrum-Tabs-selectionIndicator
	position: absolute
	inset-inline-start: 0
	inset-block-start: 0
	inline-size: var(--mod-tabs-divider-size, var(--spectrum-tabs-divider-size))

global css .spectrum-Tabs--vertical-right .spectrum-Tabs-selectionIndicator
	inset-inline: auto 0

global css @media(forced-colors: active)
	.spectrum-Tabs
		--highcontrast-tabs-divider-background-color: var(--spectrum-gray-500)
		--highcontrast-tabs-selection-indicator-color: Highlight
		--highcontrast-tabs-focus-indicator-color: CanvasText
		--highcontrast-tabs-focus-indicator-background-color: Highlight
		--highcontrast-tabs-color: ButtonText
		--highcontrast-tabs-color-hover: ButtonText
		--highcontrast-tabs-color-selected: HighlightText
		--highcontrast-tabs-color-key-focus: ButtonText
		--highcontrast-tabs-color-disabled: GrayText
		forced-color-adjust: none
	.spectrum-Tabs .spectrum-Tabs-item .spectrum-Icon, .spectrum-Tabs .spectrum-Tabs-item .spectrum-Tabs-itemLabel
		z-index: 1
		position: relative
	.spectrum-Tabs .is-selected@before
		background-color: var(--highcontrast-tabs-focus-indicator-background-color)
	.spectrum-Tabs .is-selected@focus, .spectrum-Tabs .is-selected@focus-visible
		color: var(--highcontrast-tabs-color-selected)
	.spectrum-Tabs.spectrum-Tabs--vertical.spectrum-Tabs--compact .spectrum-Tabs-item@before
		block-size: 100%
		inset-block-start: 0
	.spectrum-Tabs.spectrum-Tabs--quiet
		background: linear-gradient(to var(--mod-tabs-list-background-direction, var(--spectrum-tabs-list-background-direction)), var(--highcontrast-tabs-divider-background-color, var(--mod-tabs-divider-background-color, var(--spectrum-tabs-divider-background-color))) 0 var(--mod-tabs-divider-size, var(--spectrum-tabs-divider-size)), rgb(0 0 0 / 0%) var(--mod-tabs-divider-size, var(--spectrum-tabs-divider-size)))

# ---- @spectrum-css/tabs/dist/themes/express.css

global css .spectrum.spectrum--express
	--system-tabs-font-weight: var(--spectrum-bold-font-weight)
	--system-tabs-divider-background-color: var(--spectrum-gray-300)

#
# Everything the Tabs adds to Spectrum. Spectrum's own rules are above.

global css .spectrum-Tabs
	display: flex
	position: relative

# Spectrum lays out `.spectrum-Tabs-item`, which is inside the tab rather than the tab itself —
# the tab is a <button>, so that it can be pressed and reached by keyboard, and a button brings
# its own padding, background, border and font which would all have to be undone. So the button
# is made transparent here and the item inside it is what Spectrum draws.
global css .spectrum-Tabs-itemHost
	appearance: none
	margin: 0
	padding: 0
	border: 0
	background: none
	color: inherit
	font: inherit
	cursor: pointer
	display: flex

global css .spectrum-Tabs-itemHost@disabled
	cursor: default

# The overflow form: the picker stands in for the tabs, which stay in the page (they are still
# the strip's children, and still what it reads) but are not drawn.
global css .spectrum-Tabs--overflow > .spectrum-Tabs-itemHost
	display: none

global css .spectrum-Tabs--overflow .spectrum-Tabs-picker
	align-self: center

# Spectrum spaces the tabs with `.spectrum-Tabs-item + :not(.selectionIndicator)`, which only
# sees real siblings — and here the items are each inside a button, so the buttons are the
# siblings and that rule never matches. The same spacing, by the same tokens, applied to the
# buttons.
global css .spectrum-Tabs--horizontal .spectrum-Tabs-itemHost + .spectrum-Tabs-itemHost
	margin-inline-start: var(--mod-tabs-item-horizontal-spacing, var(--spectrum-tabs-item-horizontal-spacing))

global css .spectrum-Tabs--vertical .spectrum-Tabs-itemHost + .spectrum-Tabs-itemHost, .spectrum-Tabs--vertical-right .spectrum-Tabs-itemHost + .spectrum-Tabs-itemHost
	margin-block-start: var(--mod-tabs-item-vertical-spacing, var(--spectrum-tabs-item-vertical-spacing))

# The focus ring belongs on the thing that is focused — the button — rather than on the item,
# which is where Spectrum would draw it for a tab that was an anchor.
global css .spectrum-Tabs-itemHost@focus-visible
	outline: none

global css .spectrum-Tabs-itemHost@focus-visible .spectrum-Tabs-item
	outline: var(--spectrum-focus-indicator-thickness) solid var(--spectrum-focus-indicator-color)
	outline-offset: var(--spectrum-focus-indicator-gap)
	border-radius: var(--spectrum-corner-radius-100)

# The line under the open tab fades rather than jumping when there is no tab open at all; its
# place and length come from the strip (tabs.imba), since Spectrum supplies neither.
global css .spectrum-Tabs-selectionIndicator
	transition-property: transform, inline-size, block-size, opacity

# A disabled tab is an `aria-disabled` element rather than a disabled <button> (it stays in
# the page and is still announced), so `@disabled` never matched it and it kept the hand.
global css .spectrum-Tabs-itemHost[aria-disabled='true'], .spectrum-Tabs-itemHost[aria-disabled='true'] .spectrum-Tabs-itemLabel
	cursor: default

# ==== Mod hooks read by this file (generated by `bun run styles`) ====
#
# Spectrum's --mod-* custom properties are override hooks: nothing declares them, so every
# read here falls through to the --spectrum-* token behind it until an app — or the docs Mods
# panel, which sets them on the wrapper — gives one a value on the element or an ancestor.
# Declaring them here with a value of their own would shadow those overrides, so this is a
# list of what the file reads, not a declaration of it.
#
# Its own:
#   --mod-tabs-animation-duration
#   --mod-tabs-animation-ease
#   --mod-tabs-bottom-to-text
#   --mod-tabs-bottom-to-text-compact
#   --mod-tabs-color
#   --mod-tabs-color-disabled
#   --mod-tabs-color-hover
#   --mod-tabs-color-hover-emphasized
#   --mod-tabs-color-key-focus
#   --mod-tabs-color-key-focus-emphasized
#   --mod-tabs-color-selected
#   --mod-tabs-color-selected-emphasized
#   --mod-tabs-divider-background-color
#   --mod-tabs-divider-border-radius
#   --mod-tabs-divider-size
#   --mod-tabs-focus-indicator-border-radius
#   --mod-tabs-focus-indicator-color
#   --mod-tabs-focus-indicator-gap
#   --mod-tabs-focus-indicator-width
#   --mod-tabs-font-family
#   --mod-tabs-font-size
#   --mod-tabs-font-style
#   --mod-tabs-font-weight
#   --mod-tabs-icon-size
#   --mod-tabs-icon-to-text
#   --mod-tabs-item-height
#   --mod-tabs-item-height-compact
#   --mod-tabs-item-horizontal-spacing
#   --mod-tabs-item-vertical-spacing
#   --mod-tabs-line-height
#   --mod-tabs-list-background-direction
#   --mod-tabs-list-background-direction-vertical
#   --mod-tabs-list-background-direction-vertical-right
#   --mod-tabs-selection-indicator-color
#   --mod-tabs-selection-indicator-color-emphasized
#   --mod-tabs-start-to-edge
#   --mod-tabs-start-to-item-quiet
#   --mod-tabs-top-to-icon
#   --mod-tabs-top-to-icon-compact
#   --mod-tabs-top-to-text
#   --mod-tabs-top-to-text-compact
