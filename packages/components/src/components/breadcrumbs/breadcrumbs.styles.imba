# Spectrum breadcrumbs
#
# Every rule this component is drawn with. It started as @spectrum-css/breadcrumb, converted to
# Imba css by tools/spectrum-to-imba.ts, and is now the component's own: the package is no
# longer read and `bun run styles` no longer rewrites this file. Edit it here.
#
# Copyright Adobe. Licensed under the Apache License, Version 2.0
# <http://www.apache.org/licenses/LICENSE-2.0>. Distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND.

# ---- @spectrum-css/breadcrumb/dist/index.css

global css .spectrum-Breadcrumbs
	--spectrum-breadcrumbs-block-size: var(--spectrum-breadcrumbs-height)
	--spectrum-breadcrumbs-block-size-compact: var(--spectrum-breadcrumbs-height-compact)
	--spectrum-breadcrumbs-block-size-multiline: var(--spectrum-breadcrumbs-height-multiline)
	--spectrum-breadcrumbs-line-height: var(--spectrum-line-height-100)
	--spectrum-breadcrumbs-font-size: var(--spectrum-font-size-200)
	--spectrum-breadcrumbs-font-family: var(--spectrum-sans-font-family-stack)
	--spectrum-breadcrumbs-font-weight: var(--spectrum-regular-font-weight)
	--spectrum-breadcrumbs-font-size-current: var(--spectrum-font-size-200)
	--spectrum-breadcrumbs-font-family-current: var(--spectrum-sans-font-family-stack)
	--spectrum-breadcrumbs-font-weight-current: var(--spectrum-bold-font-weight)
	--spectrum-breadcrumbs-font-size-compact: var(--spectrum-font-size-100)
	--spectrum-breadcrumbs-font-family-compact: var(--spectrum-sans-font-family-stack)
	--spectrum-breadcrumbs-font-weight-compact: var(--spectrum-regular-font-weight)
	--spectrum-breadcrumbs-font-size-compact-current: var(--spectrum-font-size-100)
	--spectrum-breadcrumbs-font-family-compact-current: var(--spectrum-sans-font-family-stack)
	--spectrum-breadcrumbs-font-weight-compact-current: var(--spectrum-bold-font-weight)
	--spectrum-breadcrumbs-font-size-multiline: var(--spectrum-font-size-75)
	--spectrum-breadcrumbs-font-family-multiline: var(--spectrum-sans-font-family-stack)
	--spectrum-breadcrumbs-font-weight-multiline: var(--spectrum-regular-font-weight)
	--spectrum-breadcrumbs-font-size-multiline-current: var(--spectrum-font-size-300)
	--spectrum-breadcrumbs-font-family-multiline-current: var(--spectrum-sans-font-family-stack)
	--spectrum-breadcrumbs-font-weight-multiline-current: var(--spectrum-bold-font-weight)
	--spectrum-breadcrumbs-text-decoration-thickness: var(--spectrum-text-underline-thickness)
	--spectrum-breadcrumbs-text-decoration-gap: var(--spectrum-text-underline-gap)
	--spectrum-breadcrumbs-separator-spacing-inline: var(--spectrum-text-to-visual-100)
	--spectrum-breadcrumbs-text-spacing-block-start: var(--spectrum-breadcrumbs-top-to-text)
	--spectrum-breadcrumbs-text-spacing-block-end: var(--spectrum-breadcrumbs-bottom-to-text)
	--spectrum-breadcrumbs-icon-spacing-block: var(--spectrum-breadcrumbs-top-to-separator-icon)
	--spectrum-breadcrumbs-text-spacing-block-start-compact: var(--spectrum-breadcrumbs-top-to-text-compact)
	--spectrum-breadcrumbs-text-spacing-block-end-compact: var(--spectrum-breadcrumbs-bottom-to-text-compact)
	--spectrum-breadcrumbs-icon-spacing-block-compact: var(--spectrum-breadcrumbs-top-to-separator-icon-compact)
	--spectrum-breadcrumbs-text-spacing-block-start-multiline: var(--spectrum-breadcrumbs-top-to-text-multiline)
	--spectrum-breadcrumbs-text-spacing-block-end-multiline: var(--spectrum-breadcrumbs-bottom-to-text-multiline)
	--spectrum-breadcrumbs-text-spacing-block-between-multiline: var(--spectrum-breadcrumbs-top-text-to-bottom-text)
	--spectrum-breadcrumbs-icon-spacing-block-start-multiline: var(--spectrum-breadcrumbs-top-to-separator-icon-multiline)
	--spectrum-breadcrumbs-icon-spacing-block-between-multiline: var(--spectrum-breadcrumbs-separator-icon-to-bottom-text-multiline)
	--spectrum-breadcrumbs-inline-start: var(--spectrum-breadcrumbs-start-edge-to-text)
	--spectrum-breadcrumbs-inline-end: var(--spectrum-breadcrumbs-end-edge-to-text)
	--spectrum-breadcrumbs-action-button-spacing-inline: var(--spectrum-breadcrumbs-truncated-menu-to-separator-icon)
	--spectrum-breadcrumbs-action-button-spacing-block: var(--spectrum-breadcrumbs-top-to-truncated-menu)
	--spectrum-breadcrumbs-action-button-spacing-block-compact: var(--spectrum-breadcrumbs-top-to-truncated-menu-compact)
	--spectrum-breadcrumbs-action-button-spacing-inline-start: var(--spectrum-breadcrumbs-start-edge-to-truncated-menu)
	--spectrum-breadcrumbs-action-button-spacing-block-multiline: var(--spectrum-breadcrumbs-top-to-truncated-menu-compact)
	--spectrum-breadcrumbs-action-button-spacing-block-between-multiline: var(--spectrum-breadcrumbs-truncated-menu-to-bottom-text)
	--spectrum-breadcrumbs-focus-indicator-thickness: var(--spectrum-focus-indicator-thickness)
	--spectrum-breadcrumbs-focus-indicator-gap: var(--spectrum-focus-indicator-gap)
	--spectrum-breadcrumbs-item-link-border-radius: var(--spectrum-corner-radius-100)
	--spectrum-breadcrumbs-text-color: var(--spectrum-neutral-subdued-content-color-default)
	--spectrum-breadcrumbs-text-color-current: var(--spectrum-neutral-content-color-default)
	--spectrum-breadcrumbs-text-color-disabled: var(--spectrum-disabled-content-color)
	--spectrum-breadcrumbs-separator-color: var(--spectrum-neutral-content-color-default)
	--spectrum-breadcrumbs-action-button-color: var(--spectrum-neutral-subdued-content-color-default)
	--spectrum-breadcrumbs-action-button-color-disabled: var(--spectrum-disabled-content-color)
	--spectrum-breadcrumbs-focus-indicator-color: var(--spectrum-focus-indicator-color)

global css @media(forced-colors: active)
	.spectrum-Breadcrumbs
		--highcontrast-breadcrumbs-text-color: LinkText
		--highcontrast-breadcrumbs-text-color-current: CanvasText
		--highcontrast-breadcrumbs-text-color-disabled: GrayText
		--highcontrast-breadcrumbs-separator-color: CanvasText
		--highcontrast-breadcrumbs-action-button-color: LinkText
		--highcontrast-breadcrumbs-action-button-color-disabled: GrayText
		--highcontrast-breadcrumbs-focus-indicator-color: CanvasText

global css .spectrum-Breadcrumbs
	list-style-type: none
	margin: 0
	padding-inline-start: var(--mod-breadcrumbs-inline-start, var(--spectrum-breadcrumbs-inline-start))
	padding-inline-end: var(--mod-breadcrumbs-inline-end, var(--spectrum-breadcrumbs-inline-end))
	display: flex
	flex-flow: row nowrap
	align-items: center
	justify-content: flex-start
	flex: 1 0 0%
	block-size: var(--mod-breadcrumbs-block-size, var(--spectrum-breadcrumbs-block-size))

global css .spectrum-Breadcrumbs--compact
	block-size: var(--mod-breadcrumbs-block-size-compact, var(--spectrum-breadcrumbs-block-size-compact))

global css .spectrum-Breadcrumbs--multiline
	block-size: var(--mod-breadcrumbs-block-size-multiline, var(--spectrum-breadcrumbs-block-size-multiline))
	flex-wrap: wrap
	align-content: center

global css .spectrum-Breadcrumbs-itemSeparator
	position: relative
	margin-block: var(--mod-breadcrumbs-icon-spacing-block, var(--spectrum-breadcrumbs-icon-spacing-block))
	margin-inline: var(--mod-breadcrumbs-separator-spacing-inline, var(--spectrum-breadcrumbs-separator-spacing-inline))
	opacity: 1
	color: var(--highcontrast-breadcrumbs-separator-color, var(--mod-breadcrumbs-separator-color, var(--spectrum-breadcrumbs-separator-color)))

global css .spectrum-Breadcrumbs-itemSeparator@dir(rtl), [dir="rtl"] .spectrum-Breadcrumbs-itemSeparator
	transform: scaleX(-1)

global css .spectrum-Breadcrumbs--compact .spectrum-Breadcrumbs-itemSeparator
	margin-block: var(--mod-breadcrumbs-icon-spacing-block-compact, var(--spectrum-breadcrumbs-icon-spacing-block-compact))

global css .spectrum-Breadcrumbs--multiline .spectrum-Breadcrumbs-itemSeparator
	margin-block-start: var(--mod-breadcrumbs-icon-spacing-block-start-multiline, var(--spectrum-breadcrumbs-icon-spacing-block-start-multiline))
	margin-block-end: var(--mod-breadcrumbs-icon-spacing-block-between-multiline, var(--spectrum-breadcrumbs-icon-spacing-block-between-multiline))

global css .spectrum-Breadcrumbs-item
	box-sizing: border-box
	position: relative
	display: inline-flex
	white-space: nowrap
	align-items: center
	font-family: var(--mod-breadcrumbs-font-family, var(--spectrum-breadcrumbs-font-family))
	font-size: var(--mod-breadcrumbs-font-size, var(--spectrum-breadcrumbs-font-size))
	font-weight: var(--mod-breadcrumbs-font-weight, var(--spectrum-breadcrumbs-font-weight))
	line-height: var(--mod-breadcrumbs-line-height, var(--spectrum-breadcrumbs-line-height))

global css .spectrum-Breadcrumbs--compact .spectrum-Breadcrumbs-item
	font-family: var(--mod-breadcrumbs-font-family-compact, var(--spectrum-breadcrumbs-font-family-compact))
	font-size: var(--mod-breadcrumbs-font-size-compact, var(--spectrum-breadcrumbs-font-size-compact))
	font-weight: var(--mod-breadcrumbs-font-weight-compact, var(--spectrum-breadcrumbs-font-weight-compact))

global css .spectrum-Breadcrumbs--compact .spectrum-Breadcrumbs-item > .spectrum-ActionButton
	margin-block: var(--mod-breadcrumbs-action-button-spacing-block-compact, var(--spectrum-breadcrumbs-action-button-spacing-block-compact))

global css .spectrum-Breadcrumbs--multiline .spectrum-Breadcrumbs-item
	font-family: var(--mod-breadcrumbs-font-family-multiline, var(--spectrum-breadcrumbs-font-family-multiline))
	font-size: var(--mod-breadcrumbs-font-size-multiline, var(--spectrum-breadcrumbs-font-size-multiline))
	font-weight: var(--mod-breadcrumbs-font-weight-multiline, var(--spectrum-breadcrumbs-font-weight-multiline))

global css .spectrum-Breadcrumbs--multiline .spectrum-Breadcrumbs-item@last-of-type
	block-size: auto
	inline-size: 100%

global css .spectrum-Breadcrumbs--multiline .spectrum-Breadcrumbs-item > .spectrum-ActionButton
	margin-block-start: var(--mod-breadcrumbs-action-button-spacing-block-multiline, var(--spectrum-breadcrumbs-action-button-spacing-block-multiline))
	margin-block-end: var(--mod-breadcrumbs-action-button-spacing-block-between-multiline, var(--spectrum-breadcrumbs-action-button-spacing-block-between-multiline))

global css .spectrum-Breadcrumbs-item@last-of-type
	font-family: var(--mod-breadcrumbs-font-family-current, var(--spectrum-breadcrumbs-font-family-current))
	font-size: var(--mod-breadcrumbs-font-size-current, var(--spectrum-breadcrumbs-font-size-current))
	font-weight: var(--mod-breadcrumbs-font-weight-current, var(--spectrum-breadcrumbs-font-weight-current))

global css .spectrum-Breadcrumbs-item@last-of-type .spectrum-Breadcrumbs-itemSeparator
	display: none

global css .spectrum-Breadcrumbs--compact .spectrum-Breadcrumbs-item@last-of-type
	font-family: var(--mod-breadcrumbs-font-family-compact-current, var(--spectrum-breadcrumbs-font-family-compact-current))
	font-size: var(--mod-breadcrumbs-font-size-compact-current, var(--spectrum-breadcrumbs-font-size-compact-current))
	font-weight: var(--mod-breadcrumbs-font-weight-compact-current, var(--spectrum-breadcrumbs-font-weight-compact-current))

global css .spectrum-Breadcrumbs--multiline .spectrum-Breadcrumbs-item@last-of-type
	font-family: var(--mod-breadcrumbs-font-family-multiline-current, var(--spectrum-breadcrumbs-font-family-multiline-current))
	font-size: var(--mod-breadcrumbs-font-size-multiline-current, var(--spectrum-breadcrumbs-font-size-multiline-current))
	font-weight: var(--mod-breadcrumbs-font-weight-multiline-current, var(--spectrum-breadcrumbs-font-weight-multiline-current))

global css .spectrum-Breadcrumbs--multiline .spectrum-Breadcrumbs-item@last-of-type .spectrum-Breadcrumbs-itemLink
	margin-block-start: 0
	margin-block-end: var(--mod-breadcrumbs-text-spacing-block-end-multiline, var(--spectrum-breadcrumbs-text-spacing-block-end-multiline))

global css .spectrum-Breadcrumbs-item > .spectrum-ActionButton
	margin-inline: var(--mod-breadcrumbs-action-button-spacing-inline, var(--spectrum-breadcrumbs-action-button-spacing-inline))
	margin-block: var(--mod-breadcrumbs-action-button-spacing-block, var(--spectrum-breadcrumbs-action-button-spacing-block))
	color: var(--highcontrast-breadcrumbs-action-button-color, var(--mod-breadcrumbs-action-button-color, var(--spectrum-breadcrumbs-action-button-color)))

global css .spectrum-Breadcrumbs-item > .spectrum-ActionButton@disabled
	color: var(--highcontrast-breadcrumbs-action-button-color-disabled, var(--mod-breadcrumbs-action-button-color-disabled, var(--spectrum-breadcrumbs-action-button-color-disabled)))

global css .spectrum-Breadcrumbs-item@first-of-type > .spectrum-ActionButton
	margin-inline-start: var(--mod-breadcrumbs-action-button-spacing-inline-start, var(--spectrum-breadcrumbs-action-button-spacing-inline-start))

global css .spectrum-Breadcrumbs-itemLink
	cursor: default
	position: relative
	box-sizing: border-box
	display: block
	border-radius: var(--mod-breadcrumbs-item-link-border-radius, var(--spectrum-breadcrumbs-item-link-border-radius))
	outline: none
	-webkit-text-decoration: none
	text-decoration: none
	color: var(--highcontrast-breadcrumbs-text-color, var(--mod-breadcrumbs-text-color, var(--spectrum-breadcrumbs-text-color)))
	margin-block-start: var(--mod-breadcrumbs-text-spacing-block-start, var(--spectrum-breadcrumbs-text-spacing-block-start))
	margin-block-end: var(--mod-breadcrumbs-text-spacing-block-end, var(--spectrum-breadcrumbs-text-spacing-block-end))

global css .spectrum-Breadcrumbs-itemLink.is-disabled, .spectrum-Breadcrumbs-itemLink[aria-disabled="true"]
	color: var(--highcontrast-breadcrumbs-text-color-disabled, var(--mod-breadcrumbs-text-color-disabled, var(--spectrum-breadcrumbs-text-color-disabled)))

global css .spectrum-Breadcrumbs-item@last-of-type .spectrum-Breadcrumbs-itemLink
	color: var(--highcontrast-breadcrumbs-text-color-current, var(--mod-breadcrumbs-text-color-current, var(--spectrum-breadcrumbs-text-color-current)))

global css .spectrum-Breadcrumbs--compact .spectrum-Breadcrumbs-itemLink
	margin-block-start: var(--mod-breadcrumbs-text-spacing-block-start-compact, var(--spectrum-breadcrumbs-text-spacing-block-start-compact))
	margin-block-end: var(--mod-breadcrumbs-text-spacing-block-end-compact, var(--spectrum-breadcrumbs-text-spacing-block-end-compact))

global css .spectrum-Breadcrumbs--multiline .spectrum-Breadcrumbs-itemLink
	margin-block-start: var(--mod-breadcrumbs-text-spacing-block-start-multiline, var(--spectrum-breadcrumbs-text-spacing-block-start-multiline))
	margin-block-end: var(--mod-breadcrumbs-text-spacing-block-between-multiline, var(--spectrum-breadcrumbs-text-spacing-block-between-multiline))

global css .spectrum-Breadcrumbs-itemLink[href], .spectrum-Breadcrumbs-itemLink[tabindex="0"]
	cursor: pointer

global css .spectrum-Breadcrumbs-itemLink[href]@focus-visible, .spectrum-Breadcrumbs-itemLink[tabindex="0"]@focus-visible
	-webkit-text-decoration: underline
	text-decoration: underline
	text-decoration-thickness: var(--mod-breadcrumbs-text-decoration-thickness, var(--spectrum-breadcrumbs-text-decoration-thickness))
	text-underline-offset: var(--mod-breadcrumbs-text-decoration-gap, var(--spectrum-breadcrumbs-text-decoration-gap))

global css @media(hover: hover)
	.spectrum-Breadcrumbs-itemLink[href]@hover, .spectrum-Breadcrumbs-itemLink[tabindex="0"]@hover
		-webkit-text-decoration: underline
		text-decoration: underline
		text-decoration-thickness: var(--mod-breadcrumbs-text-decoration-thickness, var(--spectrum-breadcrumbs-text-decoration-thickness))
		text-underline-offset: var(--mod-breadcrumbs-text-decoration-gap, var(--spectrum-breadcrumbs-text-decoration-gap))

global css .spectrum-Breadcrumbs-item.is-dragged .spectrum-Breadcrumbs-itemLink@before, .spectrum-Breadcrumbs-itemLink@focus-visible@before
	position: absolute
	margin-inline-start: calc((var(--mod-breadcrumbs-focus-indicator-gap, var(--spectrum-breadcrumbs-focus-indicator-gap)) + var(--mod-breadcrumbs-focus-indicator-thickness, var(--spectrum-breadcrumbs-focus-indicator-thickness))) * -1)
	margin-block-start: calc((var(--mod-breadcrumbs-focus-indicator-gap, var(--spectrum-breadcrumbs-focus-indicator-gap)) + var(--mod-breadcrumbs-focus-indicator-thickness, var(--spectrum-breadcrumbs-focus-indicator-thickness))) * -1)
	box-sizing: border-box
	display: block
	inline-size: calc(100% + var(--mod-breadcrumbs-focus-indicator-gap, var(--spectrum-breadcrumbs-focus-indicator-gap)) * 2 + var(--mod-breadcrumbs-focus-indicator-thickness, var(--spectrum-breadcrumbs-focus-indicator-thickness)) * 2)
	block-size: calc(100% + var(--mod-breadcrumbs-focus-indicator-gap, var(--spectrum-breadcrumbs-focus-indicator-gap)) * 2 + var(--mod-breadcrumbs-focus-indicator-thickness, var(--spectrum-breadcrumbs-focus-indicator-thickness)) * 2)
	border-width: var(--mod-breadcrumbs-focus-indicator-thickness, var(--spectrum-breadcrumbs-focus-indicator-thickness))
	border-style: solid
	border-radius: var(--mod-breadcrumbs-item-link-border-radius, var(--spectrum-breadcrumbs-item-link-border-radius))
	content: ""
	pointer-events: none
	border-color: var(--highcontrast-breadcrumbs-focus-indicator-color, var(--mod-breadcrumbs-focus-indicator-color, var(--spectrum-breadcrumbs-focus-indicator-color)))

# ---- What the Breadcrumbs tag adds to the rules above ----
#
# Everything the Breadcrumbs adds to Spectrum. Spectrum's own rules are above.

# The trail is a navigation landmark, so the tag is a block: it sits above the page's content
# rather than in a line of text.
global css .spectrum-Breadcrumbs-host
	display: block

# ---- Sizes. Spectrum's breadcrumbs come in one size, with a separate set of type tokens for
# the compact and multiline looks. Each size below moves all three sets one step along
# Spectrum's own ladder, so compact stays a notch quieter than the plain trail at every size.

global css .spectrum-Breadcrumbs-host--sizeS
	--spectrum-breadcrumbs-block-size: var(--spectrum-component-height-200)
	--spectrum-breadcrumbs-font-size: var(--spectrum-font-size-100)
	--spectrum-breadcrumbs-font-size-current: var(--spectrum-font-size-100)
	--spectrum-breadcrumbs-font-size-compact: var(--spectrum-font-size-75)
	--spectrum-breadcrumbs-font-size-compact-current: var(--spectrum-font-size-75)
	--spectrum-breadcrumbs-font-size-multiline: var(--spectrum-font-size-50)
	--spectrum-breadcrumbs-font-size-multiline-current: var(--spectrum-font-size-200)

global css .spectrum-Breadcrumbs-host--sizeM
	--spectrum-breadcrumbs-block-size: var(--spectrum-component-height-300)
	--spectrum-breadcrumbs-font-size: var(--spectrum-font-size-200)
	--spectrum-breadcrumbs-font-size-current: var(--spectrum-font-size-200)
	--spectrum-breadcrumbs-font-size-compact: var(--spectrum-font-size-100)
	--spectrum-breadcrumbs-font-size-compact-current: var(--spectrum-font-size-100)
	--spectrum-breadcrumbs-font-size-multiline: var(--spectrum-font-size-75)
	--spectrum-breadcrumbs-font-size-multiline-current: var(--spectrum-font-size-300)

global css .spectrum-Breadcrumbs-host--sizeL
	--spectrum-breadcrumbs-block-size: var(--spectrum-component-height-400)
	--spectrum-breadcrumbs-font-size: var(--spectrum-font-size-300)
	--spectrum-breadcrumbs-font-size-current: var(--spectrum-font-size-300)
	--spectrum-breadcrumbs-font-size-compact: var(--spectrum-font-size-200)
	--spectrum-breadcrumbs-font-size-compact-current: var(--spectrum-font-size-200)
	--spectrum-breadcrumbs-font-size-multiline: var(--spectrum-font-size-100)
	--spectrum-breadcrumbs-font-size-multiline-current: var(--spectrum-font-size-400)

global css .spectrum-Breadcrumbs-host--sizeXL
	--spectrum-breadcrumbs-block-size: var(--spectrum-component-height-500)
	--spectrum-breadcrumbs-font-size: var(--spectrum-font-size-400)
	--spectrum-breadcrumbs-font-size-current: var(--spectrum-font-size-400)
	--spectrum-breadcrumbs-font-size-compact: var(--spectrum-font-size-300)
	--spectrum-breadcrumbs-font-size-compact-current: var(--spectrum-font-size-300)
	--spectrum-breadcrumbs-font-size-multiline: var(--spectrum-font-size-200)
	--spectrum-breadcrumbs-font-size-multiline-current: var(--spectrum-font-size-500)

# ---- Separators. The chevron is Spectrum's own; a crumb always draws it and the trail decides
# what is seen, since a parent cannot hand a slotted child a prop. A character separator is
# drawn by the span itself so it takes the separator's color and spacing unchanged.

global css .spectrum-Breadcrumbs-host .spectrum-Breadcrumbs-chevron
	inline-size: 0.8em
	block-size: 0.8em

global css .spectrum-Breadcrumbs-host .spectrum-Breadcrumbs-itemSeparator
	display: inline-flex
	align-items: center

global css .spectrum-Breadcrumbs-host--separatorSlash .spectrum-Breadcrumbs-chevron, .spectrum-Breadcrumbs-host--separatorDot .spectrum-Breadcrumbs-chevron, .spectrum-Breadcrumbs-host--separatorNone .spectrum-Breadcrumbs-chevron
	display: none

global css .spectrum-Breadcrumbs-host--separatorSlash .spectrum-Breadcrumbs-itemSeparator@after
	content: "/"

global css .spectrum-Breadcrumbs-host--separatorDot .spectrum-Breadcrumbs-itemSeparator@after
	content: "•"

# Imba gives every tag a custom element of its own, and a custom element is display: inline
# until something says otherwise — which left the crumbs' separators off the text's baseline.
global css .spectrum-Breadcrumbs-host .spectrum-Breadcrumbs-item
	display: flex
	align-items: center

# ---- Overflow: the menu crumb that folded crumbs go into, after the first. It is a <div> among
# the crumbs' own tags, so Spectrum's `:last-of-type` rules (no separator, the current page's
# type) find it on its own and would take its separator away; it keeps it here. `hidden` is
# said again because the crumb rule above makes every crumb a flex box.

global css .spectrum-Breadcrumbs-host .spectrum-Breadcrumbs-more.spectrum-Breadcrumbs-item .spectrum-Breadcrumbs-itemSeparator
	display: inline-flex

global css .spectrum-Breadcrumbs-host .spectrum-Breadcrumbs-more.spectrum-Breadcrumbs-item[hidden]
	display: none

# ==== Mod hooks read by this file (generated by `bun run styles`) ====
#
# Spectrum's --mod-* custom properties are override hooks: nothing declares them, so every
# read here falls through to the --spectrum-* token behind it until an app — or the docs Mods
# panel, which sets them on the wrapper — gives one a value on the element or an ancestor.
# Declaring them here with a value of their own would shadow those overrides, so this is a
# list of what the file reads, not a declaration of it.
#
# Its own:
#   --mod-breadcrumbs-action-button-color
#   --mod-breadcrumbs-action-button-color-disabled
#   --mod-breadcrumbs-action-button-spacing-block
#   --mod-breadcrumbs-action-button-spacing-block-between-multiline
#   --mod-breadcrumbs-action-button-spacing-block-compact
#   --mod-breadcrumbs-action-button-spacing-block-multiline
#   --mod-breadcrumbs-action-button-spacing-inline
#   --mod-breadcrumbs-action-button-spacing-inline-start
#   --mod-breadcrumbs-block-size
#   --mod-breadcrumbs-block-size-compact
#   --mod-breadcrumbs-block-size-multiline
#   --mod-breadcrumbs-focus-indicator-color
#   --mod-breadcrumbs-focus-indicator-gap
#   --mod-breadcrumbs-focus-indicator-thickness
#   --mod-breadcrumbs-font-family
#   --mod-breadcrumbs-font-family-compact
#   --mod-breadcrumbs-font-family-compact-current
#   --mod-breadcrumbs-font-family-current
#   --mod-breadcrumbs-font-family-multiline
#   --mod-breadcrumbs-font-family-multiline-current
#   --mod-breadcrumbs-font-size
#   --mod-breadcrumbs-font-size-compact
#   --mod-breadcrumbs-font-size-compact-current
#   --mod-breadcrumbs-font-size-current
#   --mod-breadcrumbs-font-size-multiline
#   --mod-breadcrumbs-font-size-multiline-current
#   --mod-breadcrumbs-font-weight
#   --mod-breadcrumbs-font-weight-compact
#   --mod-breadcrumbs-font-weight-compact-current
#   --mod-breadcrumbs-font-weight-current
#   --mod-breadcrumbs-font-weight-multiline
#   --mod-breadcrumbs-font-weight-multiline-current
#   --mod-breadcrumbs-icon-spacing-block
#   --mod-breadcrumbs-icon-spacing-block-between-multiline
#   --mod-breadcrumbs-icon-spacing-block-compact
#   --mod-breadcrumbs-icon-spacing-block-start-multiline
#   --mod-breadcrumbs-inline-end
#   --mod-breadcrumbs-inline-start
#   --mod-breadcrumbs-item-link-border-radius
#   --mod-breadcrumbs-line-height
#   --mod-breadcrumbs-separator-color
#   --mod-breadcrumbs-separator-spacing-inline
#   --mod-breadcrumbs-text-color
#   --mod-breadcrumbs-text-color-current
#   --mod-breadcrumbs-text-color-disabled
#   --mod-breadcrumbs-text-decoration-gap
#   --mod-breadcrumbs-text-decoration-thickness
#   --mod-breadcrumbs-text-spacing-block-between-multiline
#   --mod-breadcrumbs-text-spacing-block-end
#   --mod-breadcrumbs-text-spacing-block-end-compact
#   --mod-breadcrumbs-text-spacing-block-end-multiline
#   --mod-breadcrumbs-text-spacing-block-start
#   --mod-breadcrumbs-text-spacing-block-start-compact
#   --mod-breadcrumbs-text-spacing-block-start-multiline
