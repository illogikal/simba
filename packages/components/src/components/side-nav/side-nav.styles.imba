# Spectrum side nav
#
# Every rule this component is drawn with. It started as @spectrum-css/sidenav, converted to
# Imba css by tools/spectrum-to-imba.ts, and is now the component's own: the package is no
# longer read and `bun run styles` no longer rewrites this file. Edit it here.
#
# Copyright Adobe. Licensed under the Apache License, Version 2.0
# <http://www.apache.org/licenses/LICENSE-2.0>. Distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND.

# ---- @spectrum-css/sidenav/dist/index.css

global css .spectrum-SideNav
	--spectrum-sidenav-background-color-hover: var(--spectrum-gray-100)
	--spectrum-sidenav-item-background-color-down: var(--spectrum-gray-200)
	--spectrum-sidenav-background-color-key-focus: var(--spectrum-gray-100)
	--spectrum-sidenav-item-background-color-default-selected: var(--spectrum-gray-100)
	--spectrum-sidenav-background-color-hover-selected: var(--spectrum-gray-200)
	--spectrum-sidenav-item-background-color-down-selected: var(--spectrum-gray-200)
	--spectrum-sidenav-background-color-key-focus-selected: var(--spectrum-gray-100)

global css @media(forced-colors: active)
	.spectrum-SideNav .spectrum-Icon
		forced-color-adjust: preserve-parent-color
	.spectrum-SideNav-item
		--highcontrast-sidenav-content-disabled-color: GrayText
		--highcontrast-sidenav-focus-ring-color: Highlight
		--highcontrast-sidenav-content-color-default-selected: SelectedItemText
		--highcontrast-sidenav-item-background-color-default-selected: SelectedItem
		--highcontrast-sidenav-background-color-key-focus-selected: Highlight
		--highcontrast-sidenav-background-color-hover-selected: Highlight
		--highcontrast-sidenav-item-background-color-down-selected: Highlight
		--highcontrast-sidenav-item-background-color-down: Highlight
		--highcontrast-sidenav-background-color-hover: Highlight
		--highcontrast-sidenav-content-color-hover: HighlightText
		--highcontrast-sidenav-background-color-key-focus: Highlight
		--highcontrast-sidenav-top-level-font-color: ButtonText
		--highcontrast-sidenav-content-color-default: ButtonText
		--highcontrast-sidenav-content-color-down: HighlightText
		forced-color-adjust: none

global css .spectrum-SideNav
	--spectrum-sidenav-focus-ring-size: var(--spectrum-focus-indicator-thickness)
	--spectrum-sidenav-focus-ring-gap: var(--spectrum-focus-indicator-gap)
	--spectrum-sidenav-focus-ring-color: var(--spectrum-focus-indicator-color)
	--spectrum-sidenav-min-height: var(--spectrum-component-height-100)
	--spectrum-sidenav-width: 100%
	--spectrum-sidenav-min-width: var(--spectrum-side-navigation-minimum-width)
	--spectrum-sidenav-max-width: var(--spectrum-side-navigation-maximum-width)
	--spectrum-sidenav-border-radius: var(--spectrum-corner-radius-100)
	--spectrum-sidenav-icon-size: var(--spectrum-workflow-icon-size-100)
	--spectrum-sidenav-icon-spacing: var(--spectrum-text-to-visual-100)
	--spectrum-sidenav-inline-padding: var(--spectrum-component-edge-to-text-100)
	--spectrum-sidenav-gap: var(--spectrum-side-navigation-item-to-item)
	--spectrum-sidenav-top-to-icon: var(--spectrum-component-top-to-workflow-icon-100)
	--spectrum-sidenav-top-to-label: var(--spectrum-component-top-to-text-100)
	--spectrum-sidenav-bottom-to-label: var(--spectrum-side-navigation-bottom-to-text)
	--spectrum-sidenav-start-to-content-second-level: var(--spectrum-side-navigation-second-level-edge-to-text)
	--spectrum-sidenav-start-to-content-third-level: var(--spectrum-side-navigation-third-level-edge-to-text)
	--spectrum-sidenav-start-to-content-with-icon-second-level: var(--spectrum-side-navigation-with-icon-second-level-edge-to-text)
	--spectrum-sidenav-start-to-content-with-icon-third-level: var(--spectrum-side-navigation-with-icon-third-level-edge-to-text)
	--spectrum-sidenav-heading-top-margin: var(--spectrum-side-navigation-item-to-header)
	--spectrum-sidenav-heading-bottom-margin: var(--spectrum-side-navigation-header-to-item)
	--spectrum-sidenav-background-color-disabled: rgb(0 0 0 / 0%)
	--spectrum-sidenav-background-color-default: rgb(0 0 0 / 0%)
	--spectrum-sidenav-header-color: var(--spectrum-gray-600)
	--spectrum-sidenav-content-disabled-color: var(--spectrum-disabled-content-color)
	--spectrum-sidenav-content-color-default: var(--spectrum-neutral-content-color-default)
	--spectrum-sidenav-content-color-hover: var(--spectrum-neutral-content-color-hover)
	--spectrum-sidenav-content-color-down: var(--spectrum-neutral-content-color-down)
	--spectrum-sidenav-content-color-key-focus: var(--spectrum-neutral-content-color-key-focus)
	--spectrum-sidenav-content-color-default-selected: var(--spectrum-neutral-content-color-default)
	--spectrum-sidenav-content-color-hover-selected: var(--spectrum-neutral-content-color-hover)
	--spectrum-sidenav-content-color-down-selected: var(--spectrum-neutral-content-color-down)
	--spectrum-sidenav-content-color-key-focus-selected: var(--spectrum-neutral-content-color-key-focus)
	--spectrum-sidenav-text-font-family: var(--spectrum-sans-font-family-stack)
	--spectrum-sidenav-text-font-weight: var(--spectrum-regular-font-weight)
	--spectrum-sidenav-text-font-style: var(--spectrum-default-font-style)
	--spectrum-sidenav-text-font-size: var(--spectrum-font-size-100)
	--spectrum-sidenav-text-line-height: var(--spectrum-line-height-100)
	--spectrum-sidenav-top-level-font-family: var(--spectrum-sans-font-family-stack)
	--spectrum-sidenav-top-level-font-weight: var(--spectrum-bold-font-weight)
	--spectrum-sidenav-top-level-font-style: var(--spectrum-default-font-style)
	--spectrum-sidenav-top-level-font-size: var(--spectrum-font-size-100)
	--spectrum-sidenav-top-level-line-height: var(--spectrum-line-height-100)
	--spectrum-sidenav-header-font-family: var(--spectrum-sans-font-family-stack)
	--spectrum-sidenav-header-font-weight: var(--spectrum-medium-font-weight)
	--spectrum-sidenav-header-font-style: var(--spectrum-default-font-style)
	--spectrum-sidenav-header-font-size: var(--spectrum-font-size-75)
	--spectrum-sidenav-header-line-height: var(--spectrum-line-height-100)
	display: flex
	flex-direction: column
	list-style-type: none
	margin: 0
	padding: 0

global css .spectrum-SideNav@lang(ja), .spectrum-SideNav@lang(ko), .spectrum-SideNav@lang(zh)
	--spectrum-sidenav-text-line-height: var(--spectrum-cjk-line-height-100)
	--spectrum-sidenav-top-level-line-height: var(--spectrum-cjk-line-height-100)
	--spectrum-sidenav-header-line-height: var(--spectrum-cjk-line-height-100)

global css .spectrum-SideNav-item
	list-style-type: none
	margin-inline: 0

global css .spectrum-SideNav-item.is-disabled .spectrum-SideNav-itemLink
	background-color: var(--mod-sidenav-background-color-disabled, var(--spectrum-sidenav-background-color-disabled))
	color: var(--highcontrast-sidenav-content-disabled-color, var(--mod-sidenav-content-disabled-color, var(--spectrum-sidenav-content-disabled-color)))
	cursor: default
	pointer-events: none

global css .spectrum-SideNav-item.is-selected .spectrum-SideNav-itemLink
	background-color: var(--highcontrast-sidenav-item-background-color-default-selected, var(--mod-sidenav-item-background-color-default-selected, var(--spectrum-sidenav-item-background-color-default-selected)))
	color: var(--highcontrast-sidenav-content-color-default-selected, var(--mod-sidenav-content-color-default-selected, var(--spectrum-sidenav-content-color-default-selected)))

global css .spectrum-SideNav-item.is-selected .spectrum-SideNav-itemLink@active
	background-color: var(--highcontrast-sidenav-item-background-color-down-selected, var(--mod-sidenav-item-background-color-down-selected, var(--spectrum-sidenav-item-background-color-down-selected)))
	color: var(--mod-sidenav-content-color-down-selected, var(--spectrum-sidenav-content-color-down-selected))

global css .spectrum-SideNav-item.is-selected .spectrum-SideNav-itemLink.is-keyboardFocused, .spectrum-SideNav-item.is-selected .spectrum-SideNav-itemLink@focus-visible
	background-color: var(--highcontrast-sidenav-background-color-key-focus-selected, var(--mod-sidenav-background-color-key-focus-selected, var(--spectrum-sidenav-background-color-key-focus-selected)))
	color: var(--mod-sidenav-content-color-key-focus-selected, var(--spectrum-sidenav-content-color-key-focus-selected))

global css .spectrum-SideNav-itemLink
	padding-inline: var(--mod-sidenav-inline-padding, var(--spectrum-sidenav-inline-padding))
	margin-block-end: var(--mod-sidenav-gap, var(--spectrum-sidenav-gap))
	position: relative
	display: inline-flex
	justify-content: start
	box-sizing: border-box
	overflow-wrap: break-word
	hyphens: auto
	cursor: pointer
	transition-property: background-color, color
	transition-duration: var(--spectrum-animation-duration-100), var(--spectrum-animation-duration-100)
	transition-timing-function: ease-out, ease-out
	transition-delay: 0s, 0s
	border-radius: var(--mod-sidenav-border-radius, var(--spectrum-sidenav-border-radius))
	background-color: var(--mod-sidenav-background-color-default, var(--spectrum-sidenav-background-color-default))
	color: var(--highcontrast-sidenav-content-color-default, var(--mod-sidenav-content-color-default, var(--spectrum-sidenav-content-color-default)))
	inline-size: var(--mod-sidenav-width, var(--spectrum-sidenav-width))
	min-inline-size: var(--mod-sidenav-min-width, var(--spectrum-sidenav-min-width))
	max-inline-size: var(--mod-sidenav-max-width, var(--spectrum-sidenav-max-width))
	min-block-size: var(--mod-sidenav-min-height, var(--spectrum-sidenav-min-height))
	font-family: var(--mod-sidenav-text-font-family, var(--spectrum-sidenav-text-font-family))
	font-size: var(--mod-sidenav-text-font-size, var(--spectrum-sidenav-text-font-size))
	font-weight: var(--mod-sidenav-text-font-weight, var(--spectrum-sidenav-text-font-weight))
	font-style: var(--mod-sidenav-text-font-style, var(--spectrum-sidenav-text-font-style))
	-webkit-text-decoration: none
	text-decoration: none
	line-height: var(--mod-sidenav-text-line-height, var(--spectrum-sidenav-text-line-height))

global css .spectrum-SideNav-itemLink .spectrum-SideNav-link-text
	margin-block-start: var(--mod-sidenav-top-to-label, var(--spectrum-sidenav-top-to-label))
	margin-block-end: var(--mod-sidenav-bottom-to-label, var(--spectrum-sidenav-bottom-to-label))

global css .spectrum-SideNav-itemLink .spectrum-Icon
	inline-size: var(--mod-sidenav-icon-size, var(--spectrum-sidenav-icon-size))
	block-size: var(--mod-sidenav-icon-size, var(--spectrum-sidenav-icon-size))
	margin-inline-end: var(--mod-sidenav-icon-spacing, var(--spectrum-sidenav-icon-spacing))
	margin-block-start: var(--mod-sidenav-top-to-icon, var(--spectrum-sidenav-top-to-icon))
	flex-shrink: 0

global css @media(hover: hover)
	.spectrum-SideNav-item.is-selected .spectrum-SideNav-itemLink@hover
		background-color: var(--highcontrast-sidenav-background-color-hover-selected, var(--mod-sidenav-background-color-hover-selected, var(--spectrum-sidenav-background-color-hover-selected)))
		color: var(--mod-sidenav-content-color-hover-selected, var(--spectrum-sidenav-content-color-hover-selected))
	.spectrum-SideNav-itemLink@hover
		background-color: var(--highcontrast-sidenav-background-color-hover, var(--mod-sidenav-background-color-hover, var(--spectrum-sidenav-background-color-hover)))
		color: var(--highcontrast-sidenav-content-color-hover, var(--mod-sidenav-content-color-hover, var(--spectrum-sidenav-content-color-hover)))

global css .spectrum-SideNav-itemLink@active
	background-color: var(--highcontrast-sidenav-item-background-color-down, var(--mod-sidenav-item-background-color-down, var(--spectrum-sidenav-item-background-color-down)))
	color: var(--highcontrast-sidenav-content-color-down, var(--mod-sidenav-content-color-down, var(--spectrum-sidenav-content-color-down)))

global css .spectrum-SideNav-itemLink.is-keyboardFocused, .spectrum-SideNav-itemLink@focus-visible
	outline: var(--highcontrast-sidenav-focus-ring-color, var(--mod-sidenav-focus-ring-color, var(--spectrum-sidenav-focus-ring-color))) solid var(--mod-sidenav-focus-ring-size, var(--spectrum-sidenav-focus-ring-size))
	outline-offset: var(--mod-sidenav-focus-ring-gap, var(--spectrum-sidenav-focus-ring-gap))
	background-color: var(--highcontrast-sidenav-background-color-key-focus, var(--mod-sidenav-background-color-key-focus, var(--spectrum-sidenav-background-color-key-focus)))
	color: var(--mod-sidenav-content-color-key-focus, var(--spectrum-sidenav-content-color-key-focus))

global css .spectrum-SideNav-heading
	margin-block-start: calc(var(--mod-sidenav-heading-top-margin, var(--spectrum-sidenav-heading-top-margin)) - var(--mod-sidenav-gap, var(--spectrum-sidenav-gap)))
	margin-block-end: var(--mod-sidenav-heading-bottom-margin, var(--spectrum-sidenav-heading-bottom-margin))
	padding-inline: var(--mod-sidenav-inline-padding, var(--spectrum-sidenav-inline-padding))
	color: var(--mod-sidenav-header-color, var(--spectrum-sidenav-header-color))
	font-family: var(--spectrum-sidenav-header-font-family)
	font-size: var(--mod-sidenav-header-font-size, var(--spectrum-sidenav-header-font-size))
	font-weight: var(--mod-sidenav-header-font-weight, var(--spectrum-sidenav-header-font-weight))
	font-style: var(--mod-sidenav-header-font-style, var(--spectrum-sidenav-header-font-style))
	line-height: var(--mod-sidenav-header-line-height, var(--spectrum-sidenav-header-line-height))

global css .spectrum-SideNav--multiLevel .spectrum-SideNav-itemLink
	color: var(--highcontrast-sidenav-top-level-font-color)
	font-family: var(--mod-sidenav-top-level-font-family, var(--spectrum-sidenav-top-level-font-family))
	font-weight: var(--mod-sidenav-top-level-font-weight, var(--spectrum-sidenav-top-level-font-weight))
	font-style: var(--mod-sidenav-top-level-font-style, var(--spectrum-sidenav-top-level-font-style))
	font-size: var(--mod-sidenav-top-level-font-size, var(--spectrum-sidenav-top-level-font-size))
	line-height: var(--mod-sidenav-top-level-line-height, var(--spectrum-sidenav-top-level-line-height))

global css .spectrum-SideNav--multiLevel .spectrum-SideNav .spectrum-SideNav-itemLink
	font-weight: var(--mod-sidenav-text-font-weight, var(--spectrum-sidenav-text-font-weight))
	padding-inline-start: var(--mod-sidenav-start-to-content-second-level, var(--spectrum-sidenav-start-to-content-second-level))

global css .spectrum-SideNav--multiLevel .spectrum-SideNav .spectrum-SideNav .spectrum-SideNav-itemLink
	padding-inline-start: var(--mod-sidenav-start-to-content-third-level, var(--spectrum-sidenav-start-to-content-third-level))

global css .spectrum-SideNav--hasIcon.spectrum-SideNav--multiLevel .spectrum-SideNav .spectrum-SideNav-itemLink
	padding-inline-start: var(--mod-sidenav-start-to-content-with-icon-second-level, var(--spectrum-sidenav-start-to-content-with-icon-second-level))

global css .spectrum-SideNav--hasIcon.spectrum-SideNav--multiLevel .spectrum-SideNav .spectrum-SideNav .spectrum-SideNav-itemLink
	padding-inline-start: var(--mod-sidenav-start-to-content-with-icon-third-level, var(--spectrum-sidenav-start-to-content-with-icon-third-level))

# ---- @spectrum-css/sidenav/dist/themes/express.css

global css .spectrum.spectrum--express
	--system-side-nav-background-hover: var(--spectrum-gray-200)
	--system-side-nav-item-background-down: var(--spectrum-gray-300)
	--system-side-nav-background-key-focus: var(--spectrum-gray-200)
	--system-side-nav-item-background-default-selected: var(--spectrum-gray-200)
	--system-side-nav-background-hover-selected: var(--spectrum-gray-300)
	--system-side-nav-item-background-down-selected: var(--spectrum-gray-300)
	--system-side-nav-background-key-focus-selected: var(--spectrum-gray-200)

#
# Everything the SideNav adds to Spectrum. Spectrum's own rules are above.

global css .spectrum-SideNav-host
	display: block
	inline-size: 100%

global css .spectrum-SideNav-list, .spectrum-SideNav-itemList
	list-style: none
	margin: 0
	padding: 0

# A row with no link of its own is a button, which arrives with a border, a background and a
# font of the browser's choosing; Spectrum's rules are written for a link, so the button is
# stripped back to one first.
global css .spectrum-SideNav-itemLink
	appearance: none
	border: none
	inline-size: 100%
	text-align: start
	font: inherit

# Each row sits on its own line and takes the width it is given.
global css .spectrum-SideNav-item
	display: block

# A heading's own rows are indented under it, which is what makes the list multi-level.
global css .spectrum-SideNav-itemHeading .spectrum-SideNav-itemList
	margin-inline-start: 0

# The whole list switched off: every row shows the arrow, not just the rows disabled one by one.
global css .spectrum-SideNav-host.is-disabled .spectrum-SideNav-itemLink
	cursor: default

# The part of a row's label a filter matched (`highlight`): a soft yellow behind the letters,
# which keep the row's own colour.
global css .spectrum-SideNav-highlight
	background-color: var(--mod-sidenav-highlight-background-color, var(--spectrum-yellow-200))
	color: inherit
	border-radius: 2px

# ==== Mod hooks read by this file (generated by `bun run styles`) ====
#
# Spectrum's --mod-* custom properties are override hooks: nothing declares them, so every
# read here falls through to the --spectrum-* token behind it until an app — or the docs Mods
# panel, which sets them on the wrapper — gives one a value on the element or an ancestor.
# Declaring them here with a value of their own would shadow those overrides, so this is a
# list of what the file reads, not a declaration of it.
#
# Its own:
#   --mod-sidenav-background-color-default
#   --mod-sidenav-background-color-disabled
#   --mod-sidenav-background-color-hover
#   --mod-sidenav-background-color-hover-selected
#   --mod-sidenav-background-color-key-focus
#   --mod-sidenav-background-color-key-focus-selected
#   --mod-sidenav-border-radius
#   --mod-sidenav-bottom-to-label
#   --mod-sidenav-content-color-default
#   --mod-sidenav-content-color-default-selected
#   --mod-sidenav-content-color-down
#   --mod-sidenav-content-color-down-selected
#   --mod-sidenav-content-color-hover
#   --mod-sidenav-content-color-hover-selected
#   --mod-sidenav-content-color-key-focus
#   --mod-sidenav-content-color-key-focus-selected
#   --mod-sidenav-content-disabled-color
#   --mod-sidenav-focus-ring-color
#   --mod-sidenav-focus-ring-gap
#   --mod-sidenav-focus-ring-size
#   --mod-sidenav-gap
#   --mod-sidenav-header-color
#   --mod-sidenav-header-font-size
#   --mod-sidenav-header-font-style
#   --mod-sidenav-header-font-weight
#   --mod-sidenav-header-line-height
#   --mod-sidenav-heading-bottom-margin
#   --mod-sidenav-heading-top-margin
#   --mod-sidenav-highlight-background-color
#   --mod-sidenav-icon-size
#   --mod-sidenav-icon-spacing
#   --mod-sidenav-inline-padding
#   --mod-sidenav-item-background-color-default-selected
#   --mod-sidenav-item-background-color-down
#   --mod-sidenav-item-background-color-down-selected
#   --mod-sidenav-max-width
#   --mod-sidenav-min-height
#   --mod-sidenav-min-width
#   --mod-sidenav-start-to-content-second-level
#   --mod-sidenav-start-to-content-third-level
#   --mod-sidenav-start-to-content-with-icon-second-level
#   --mod-sidenav-start-to-content-with-icon-third-level
#   --mod-sidenav-text-font-family
#   --mod-sidenav-text-font-size
#   --mod-sidenav-text-font-style
#   --mod-sidenav-text-font-weight
#   --mod-sidenav-text-line-height
#   --mod-sidenav-top-level-font-family
#   --mod-sidenav-top-level-font-size
#   --mod-sidenav-top-level-font-style
#   --mod-sidenav-top-level-font-weight
#   --mod-sidenav-top-level-line-height
#   --mod-sidenav-top-to-icon
#   --mod-sidenav-top-to-label
#   --mod-sidenav-width
