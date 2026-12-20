# Spectrum accordion
#
# Copied from @spectrum-css/accordion@7.2.0 (dist/index.css, dist/themes/express.css) and converted
# to Imba css by tools/spectrum-to-imba.ts. Regenerate with `bun run styles` after
# updating the package instead of editing this part. A component's own rules go in the
# "# ==== Local styles" section at the end, if the file has one: regenerating keeps it.
#
# Copyright Adobe. Licensed under the Apache License, Version 2.0
# <http://www.apache.org/licenses/LICENSE-2.0>. Distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND.

# ---- @spectrum-css/accordion/dist/index.css

global css .spectrum-Accordion
	--spectrum-accordion-divider-color: var(--spectrum-gray-200)
	--spectrum-accordion-item-content-disabled-color: var(--spectrum-disabled-content-color)
	--spectrum-accordion-item-content-color: var(--spectrum-body-color)
	--spectrum-accordion-item-height: var(--spectrum-component-height-200)
	--spectrum-accordion-item-width: var(--spectrum-accordion-minimum-width)
	--spectrum-accordion-disclosure-indicator-height: var(--spectrum-component-height-100)
	--spectrum-accordion-disclosure-indicator-to-text-space: var(--spectrum-accordion-disclosure-indicator-to-text)
	--spectrum-accordion-edge-to-disclosure-indicator-space: var(--spectrum-accordion-edge-to-disclosure-indicator)
	--spectrum-accordion-edge-to-text-space: var(--spectrum-accordion-edge-to-text)
	--spectrum-accordion-item-header-top-to-text-space: var(--spectrum-accordion-top-to-text-regular-medium)
	--spectrum-accordion-item-header-bottom-to-text-space: var(--spectrum-accordion-bottom-to-text-regular-medium)
	--spectrum-accordion-focus-indicator-gap: var(--spectrum-focus-indicator-gap)
	--spectrum-accordion-focus-indicator-thickness: var(--spectrum-focus-indicator-thickness)
	--spectrum-accordion-corner-radius: var(--spectrum-corner-radius-100)
	--spectrum-accordion-item-content-area-top-to-content: var(--spectrum-accordion-content-area-top-to-content)
	--spectrum-accordion-item-content-area-bottom-to-content: var(--spectrum-accordion-content-area-bottom-to-content)
	--spectrum-accordion-component-edge-to-text: var(--spectrum-component-edge-to-text-75)
	--spectrum-accordion-item-header-font: var(--spectrum-sans-font-family-stack)
	--spectrum-accordion-item-header-font-weight: var(--spectrum-bold-font-weight)
	--spectrum-accordion-item-header-font-style: var(--spectrum-default-font-style)
	--spectrum-accordion-item-header-font-size: var(--spectrum-font-size-300)
	--spectrum-accordion-item-header-line-height: 1.25
	--spectrum-accordion-item-content-font: var(--spectrum-sans-font-family-stack)
	--spectrum-accordion-item-content-font-weight: var(--spectrum-body-sans-serif-font-weight)
	--spectrum-accordion-item-content-font-style: var(--spectrum-body-sans-serif-font-style)
	--spectrum-accordion-item-content-font-size: var(--spectrum-body-size-s)
	--spectrum-accordion-item-content-line-height: var(--spectrum-line-height-100)
	--spectrum-accordion-background-color-default: rgb(var(--spectrum-gray-900-rgb), var(--spectrum-background-opacity-default))
	--spectrum-accordion-background-color-hover: rgb(var(--spectrum-gray-900-rgb), var(--spectrum-background-opacity-hover))
	--spectrum-accordion-background-color-down: rgb(var(--spectrum-gray-900-rgb), var(--spectrum-background-opacity-down))
	--spectrum-accordion-background-color-key-focus: rgb(var(--spectrum-gray-900-rgb), var(--spectrum-background-opacity-key-focus))
	--spectrum-accordion-item-header-color-default: var(--spectrum-neutral-content-color-default)
	--spectrum-accordion-item-header-color-hover: var(--spectrum-neutral-content-color-hover)
	--spectrum-accordion-item-header-color-down: var(--spectrum-neutral-content-color-down)
	--spectrum-accordion-item-header-color-key-focus: var(--spectrum-neutral-content-color-key-focus)
	--spectrum-accordion-item-header-disabled-color: var(--spectrum-disabled-content-color)
	--spectrum-accordion-focus-indicator-color: var(--spectrum-focus-indicator-color)
	--spectrum-accordion-min-block-size: max( var(--mod-accordion-item-height, var(--spectrum-accordion-item-height)), calc(var(--mod-accordion-item-header-top-to-text-space, var(--spectrum-accordion-item-header-top-to-text-space)) + var(--mod-accordion-item-header-bottom-to-text-space, var(--spectrum-accordion-item-header-bottom-to-text-space)) + var(--mod-accordion-item-header-font-size, var(--spectrum-accordion-item-header-font-size)) * var(--mod-accordion-item-header-line-height, var(--spectrum-accordion-item-header-line-height))) )

global css .spectrum-Accordion@dir(rtl), [dir="rtl"] .spectrum-Accordion
	--spectrum-logical-rotation: matrix(-1, 0, 0, 1, 0, 0)

global css .spectrum-Accordion@lang(ja), .spectrum-Accordion@lang(ko), .spectrum-Accordion@lang(zh)
	--spectrum-accordion-item-header-line-height: var(--spectrum-cjk-line-height-100)
	--spectrum-accordion-item-content-line-height: var(--spectrum-cjk-line-height-100)

global css .spectrum-Accordion--compact
	--spectrum-accordion-item-height: var(--spectrum-component-height-100)
	--spectrum-accordion-item-header-top-to-text-space: var(--spectrum-accordion-top-to-text-compact-medium)
	--spectrum-accordion-item-header-bottom-to-text-space: var(--spectrum-accordion-bottom-to-text-compact-medium)

global css .spectrum-Accordion--compact.spectrum-Accordion--sizeS
	--spectrum-accordion-item-height: var(--spectrum-component-height-75)
	--spectrum-accordion-item-header-top-to-text-space: var(--spectrum-accordion-top-to-text-compact-small)
	--spectrum-accordion-item-header-bottom-to-text-space: var(--spectrum-accordion-bottom-to-text-compact-small)

global css .spectrum-Accordion--compact.spectrum-Accordion--sizeL
	--spectrum-accordion-item-height: var(--spectrum-component-height-200)
	--spectrum-accordion-item-header-top-to-text-space: var(--spectrum-accordion-top-to-text-compact-large)
	--spectrum-accordion-item-header-bottom-to-text-space: var(--spectrum-accordion-bottom-to-text-compact-large)

global css .spectrum-Accordion--compact.spectrum-Accordion--sizeXL
	--spectrum-accordion-item-height: var(--spectrum-component-height-300)
	--spectrum-accordion-item-header-top-to-text-space: var(--spectrum-accordion-top-to-text-compact-extra-large)
	--spectrum-accordion-item-header-bottom-to-text-space: var(--spectrum-accordion-bottom-to-text-compact-extra-large)

global css .spectrum-Accordion--spacious
	--spectrum-accordion-item-header-line-height: 1.278
	--spectrum-accordion-item-header-top-to-text-space: var(--spectrum-accordion-top-to-text-spacious-medium)
	--spectrum-accordion-item-header-bottom-to-text-space: var(--spectrum-accordion-bottom-to-text-spacious-medium)

global css .spectrum-Accordion--spacious.spectrum-Accordion--sizeS
	--spectrum-accordion-item-header-line-height: 1.25
	--spectrum-accordion-item-header-top-to-text-space: var(--spectrum-accordion-small-top-to-text-spacious)
	--spectrum-accordion-item-header-bottom-to-text-space: var(--spectrum-accordion-bottom-to-text-spacious-small)

global css .spectrum-Accordion--spacious.spectrum-Accordion--sizeL
	--spectrum-accordion-item-header-line-height: 1.273
	--spectrum-accordion-item-header-top-to-text-space: var(--spectrum-accordion-top-to-text-spacious-large)
	--spectrum-accordion-item-header-bottom-to-text-space: var(--spectrum-accordion-bottom-to-text-spacious-large)

global css .spectrum-Accordion--spacious.spectrum-Accordion--sizeXL
	--spectrum-accordion-item-header-line-height: 1.25
	--spectrum-accordion-item-header-top-to-text-space: var(--spectrum-accordion-top-to-text-spacious-extra-large)
	--spectrum-accordion-item-header-bottom-to-text-space: var(--spectrum-accordion-bottom-to-text-spacious-extra-large)

global css .spectrum-Accordion--sizeS
	--spectrum-accordion-item-height: var(--spectrum-component-height-100)
	--spectrum-accordion-disclosure-indicator-height: var(--spectrum-component-height-75)
	--spectrum-accordion-component-edge-to-text: var(--spectrum-component-edge-to-text-50)
	--spectrum-accordion-item-header-font-size: var(--spectrum-font-size-200)
	--spectrum-accordion-item-content-font-size: var(--spectrum-body-size-xs)
	--spectrum-accordion-item-header-top-to-text-space: var(--spectrum-accordion-top-to-text-regular-small)
	--spectrum-accordion-item-header-bottom-to-text-space: var(--spectrum-accordion-bottom-to-text-regular-small)

global css .spectrum-Accordion--sizeL
	--spectrum-accordion-item-height: var(--spectrum-component-height-300)
	--spectrum-accordion-disclosure-indicator-height: var(--spectrum-component-height-200)
	--spectrum-accordion-component-edge-to-text: var(--spectrum-component-edge-to-text-100)
	--spectrum-accordion-item-header-font-size: var(--spectrum-font-size-500)
	--spectrum-accordion-item-content-font-size: var(--spectrum-body-size-m)
	--spectrum-accordion-item-header-top-to-text-space: var(--spectrum-accordion-top-to-text-regular-large)
	--spectrum-accordion-item-header-bottom-to-text-space: var(--spectrum-accordion-bottom-to-text-regular-large)

global css .spectrum-Accordion--sizeXL
	--spectrum-accordion-item-height: var(--spectrum-component-height-400)
	--spectrum-accordion-disclosure-indicator-height: var(--spectrum-component-height-300)
	--spectrum-accordion-component-edge-to-text: var(--spectrum-component-edge-to-text-200)
	--spectrum-accordion-item-header-font-size: var(--spectrum-font-size-700)
	--spectrum-accordion-item-content-font-size: var(--spectrum-body-size-l)
	--spectrum-accordion-item-header-top-to-text-space: var(--spectrum-accordion-top-to-text-regular-extra-large)
	--spectrum-accordion-item-header-bottom-to-text-space: var(--spectrum-accordion-bottom-to-text-regular-extra-large)

global css .spectrum-Accordion
	display: block
	list-style: none
	padding: 0
	margin: 0

global css .spectrum-Accordion-item
	z-index: inherit
	position: relative
	margin: 0
	min-block-size: var(--mod-accordion-item-height, var(--spectrum-accordion-item-height))
	min-inline-size: var(--mod-accordion-item-width, var(--spectrum-accordion-item-width))
	border-block-end: 1px solid rgb(0 0 0 / 0%)
	border-color: var(--mod-accordion-divider-color, var(--spectrum-accordion-divider-color))
	border-width: var(--mod-accordion-divider-thickness, var(--spectrum-divider-thickness-small))

global css .spectrum-Accordion-item@first-child
	border-block-start: 1px solid rgb(0 0 0 / 0%)
	border-color: var(--mod-accordion-divider-color, var(--spectrum-accordion-divider-color))
	border-width: var(--mod-accordion-divider-thickness, var(--spectrum-divider-thickness-small))

global css .spectrum-Accordion-itemHeading
	margin: 0
	position: relative
	box-sizing: border-box

global css .spectrum-Accordion-itemIconContainer
	padding-inline-start: var(--mod-accordion-edge-to-disclosure-indicator-space, var(--spectrum-accordion-edge-to-disclosure-indicator-space))
	inline-size: var(--mod-accordion-disclosure-indicator-height, var(--spectrum-accordion-disclosure-indicator-height))
	block-size: var(--mod-accordion-disclosure-indicator-height, var(--spectrum-accordion-disclosure-indicator-height))
	display: flex
	justify-content: center
	align-items: center
	color: var(--mod-accordion-item-header-color-default, var(--spectrum-accordion-item-header-color-default))
	position: absolute
	inset-block-start: max(0px, calc((var(--mod-accordion-min-block-size, var(--spectrum-accordion-min-block-size)) - var(--mod-accordion-disclosure-indicator-height, var(--spectrum-accordion-disclosure-indicator-height))) / 2))

global css .spectrum-Accordion-itemIconContainer@dir(rtl), [dir="rtl"] .spectrum-Accordion-itemIconContainer
	transform: scaleX(-1)

global css .spectrum-Accordion-itemContent
	padding-block: var(--mod-accordion-item-content-area-top-to-content, var(--spectrum-accordion-item-content-area-top-to-content)) var(--mod-accordion-item-content-area-bottom-to-content, var(--spectrum-accordion-item-content-area-bottom-to-content))
	padding-inline: var(--mod-accordion-component-edge-to-text, var(--spectrum-accordion-component-edge-to-text)) var(--mod-accordion-component-edge-to-text, var(--spectrum-accordion-component-edge-to-text))
	display: none
	color: var(--mod-accordion-item-content-color, var(--spectrum-accordion-item-content-color))
	font-weight: var(--mod-accordion-item-content-font-weight, var(--spectrum-accordion-item-content-font-weight))
	font-style: var(--mod-accordion-item-content-font-style, var(--spectrum-accordion-item-content-font-style))
	font-size: var(--mod-accordion-item-content-font-size, var(--spectrum-accordion-item-content-font-size))
	font-family: var(--mod-accordion-item-content-font, var(--spectrum-accordion-item-content-font))
	line-height: var(--mod-accordion-item-content-line-height, var(--spectrum-accordion-item-content-line-height))

global css .spectrum-Accordion-itemHeader
	position: relative
	display: flex
	align-items: center
	justify-content: flex-start
	box-sizing: border-box
	padding-block: var(--mod-accordion-item-header-top-to-text-space, var(--spectrum-accordion-item-header-top-to-text-space)) var(--mod-accordion-item-header-bottom-to-text-space, var(--spectrum-accordion-item-header-bottom-to-text-space))
	padding-inline-start: calc(var(--mod-accordion-disclosure-indicator-to-text-space, var(--spectrum-accordion-disclosure-indicator-to-text-space)) + var(--mod-accordion-disclosure-indicator-height, var(--spectrum-accordion-disclosure-indicator-height)))
	padding-inline-end: var(--mod-accordion-edge-to-text-space, var(--spectrum-accordion-edge-to-text-space))
	min-block-size: var(--mod-accordion-min-block-size, var(--spectrum-accordion-min-block-size))
	line-height: var(--mod-accordion-item-header-line-height, var(--spectrum-accordion-item-header-line-height))
	text-overflow: ellipsis
	cursor: pointer
	font-size: var(--mod-accordion-item-header-font-size, var(--spectrum-accordion-item-header-font-size))
	font-weight: var(--mod-accordion-item-header-font-weight, var(--spectrum-accordion-item-header-font-weight))
	font-style: var(--mod-accordion-item-header-font-style, var(--spectrum-accordion-item-header-font-style))
	font-family: var(--mod-accordion-item-header-font, var(--spectrum-accordion-item-header-font))
	appearance: none
	border: 0
	text-align: start
	inline-size: 100%
	color: var(--mod-accordion-item-header-color-default, var(--spectrum-accordion-item-header-color-default))
	background-color: var(--mod-accordion-background-color-default, var(--spectrum-accordion-background-color-default))

global css .spectrum-Accordion-itemHeader@focus
	outline: none

global css .spectrum-Accordion-itemHeader@focus@after
	content: ""
	position: absolute
	inset-inline-start: 0

global css .spectrum-Accordion-itemHeader@focus-visible
	border-radius: var(--mod-accordion-corner-radius, var(--spectrum-accordion-corner-radius))
	outline: var(--mod-accordion-focus-indicator-thickness, var(--spectrum-accordion-focus-indicator-thickness)) solid var(--mod-accordion-focus-indicator-color, var(--spectrum-accordion-focus-indicator-color))
	background-color: var(--mod-accordion-background-color-key-focus, var(--spectrum-accordion-background-color-key-focus))
	color: var(--mod-accordion-item-header-color-key-focus, var(--spectrum-accordion-item-header-color-key-focus))
	outline-offset: calc(var(--mod-accordion-focus-indicator-gap, var(--spectrum-accordion-focus-indicator-gap)) * -1)

global css .spectrum-Accordion-itemHeader@active
	background-color: var(--mod-accordion-background-color-down, var(--spectrum-accordion-background-color-down))
	color: var(--mod-accordion-item-header-color-down, var(--spectrum-accordion-item-header-color-down))

global css .spectrum-Accordion-item.is-disabled .spectrum-Accordion-itemHeader, .spectrum-Accordion-item.is-disabled .spectrum-Accordion-itemHeader@focus-visible
	color: var(--mod-accordion-item-header-disabled-color, var(--spectrum-accordion-item-header-disabled-color))
	background-color: initial

global css @media(hover: hover)
	.spectrum-Accordion-itemHeader@hover
		background-color: var(--mod-accordion-background-color-hover, var(--spectrum-accordion-background-color-hover))
	.spectrum-Accordion-itemHeader@hover, .spectrum-Accordion-itemHeader@hover + .spectrum-Accordion-itemIconContainer
		color: var(--mod-accordion-item-header-color-hover, var(--spectrum-accordion-item-header-color-hover))
	.spectrum-Accordion-item.is-open .spectrum-Accordion-itemHeader@hover
		background-color: var(--mod-accordion-background-color-hover, var(--spectrum-accordion-background-color-hover))
	.spectrum-Accordion-item.is-disabled .spectrum-Accordion-itemHeader@hover
		color: var(--mod-accordion-item-header-disabled-color, var(--spectrum-accordion-item-header-disabled-color))
		background-color: initial

global css .spectrum-Accordion-item.is-disabled .spectrum-Accordion-itemHeader + .spectrum-Accordion-itemIconContainer
	color: var(--mod-accordion-item-header-disabled-color, var(--spectrum-accordion-item-header-disabled-color))

global css .spectrum-Accordion-item.is-disabled .spectrum-Accordion-itemContent
	color: var(--mod-accordion-item-content-disabled-color, var(--spectrum-accordion-item-content-disabled-color))

global css @media(forced-colors: active)
	.spectrum-Accordion-itemHeader@after
		forced-color-adjust: none
		content: ""
		position: absolute
		inset-inline-start: 0

global css .spectrum-Accordion-item.is-open > .spectrum-Accordion-itemHeading > .spectrum-Accordion-itemIconContainer > .spectrum-Accordion-itemIndicator, .spectrum-Accordion-item.is-open > .spectrum-Accordion-itemIconContainer > .spectrum-Accordion-itemIndicator
	transform: var(--spectrum-logical-rotation, initial) rotate(90deg)

global css .spectrum-Accordion-item.is-open > .spectrum-Accordion-itemContent
	display: block

global css .spectrum-Accordion-item.is-disabled .spectrum-Accordion-itemHeader
	cursor: default

# ---- @spectrum-css/accordion/dist/themes/express.css

global css .spectrum.spectrum--express
	--system-accordion-divider-color: var(--spectrum-gray-300)
	--system-accordion-item-content-disabled-color: var(--spectrum-gray-400)
	--system-accordion-item-content-color: var(--spectrum-gray-800)

# ==== Local styles of the Accordion tag (kept by `bun run styles`) ====
#
# Everything the Accordion adds to Spectrum. Spectrum's own rules are above.

# Spectrum's accordion is a stack that fills what holds it; the tag is that stack.
global css .isn-Accordion
	display: block

# A section is a tag of its own, so the item Spectrum lays out is the tag itself: it carries
# the item class, and the heading and content inside it are Spectrum's own.
global css .isn-AccordionItem
	display: block

# Spectrum turns the indicator when a section opens, and gives it a height but never a width
# of its own drawing. Two findings sit behind the markup here. Spectrum's own turn is
# `transform: var(--spectrum-logical-rotation, initial) rotate(90deg)`, and `initial` inside a
# transform list makes the whole declaration invalid, so that rotation never lands. Ours cannot
# ride on the svg either: a transform set on that element does nothing — not inline, not with
# !important — while a clone of it in the same parent turns fine, and Imba compiles a `rotate:`
# of its own into a `--t_rotate` custom property that nothing consumes. So the svg sits in a
# span of ours, and the span is what turns.
global css .isn-AccordionItem-chevron
	display: flex
	align-items: center
	justify-content: center
	transition: transform var(--spectrum-animation-duration-100) ease-in-out

# The mark takes its size from Spectrum's chevron token, through the UI icon class it carries,
# so it grows with the page's scale rather than sitting at a fixed 10px.

global css .isn-AccordionItem.is-open .isn-AccordionItem-chevron
	transform: rotate(90deg)

# A section slides open and shut. The wrapper is a one-row grid going from 0fr to 1fr: a
# height nobody knows in advance cannot be animated any other way, and `auto` is not a length
# the browser will interpolate.
#
# What a shut section hides stays out of everyone's way: `visibility: hidden` takes it out of
# the tab order and out of a screen reader, as `display: none` did, but it can be waited for —
# it is held back until the slide has finished, so the words do not vanish halfway down.
global css .isn-AccordionItem-content
	display: grid
	grid-template-rows: 0fr
	visibility: hidden
	transition-property: grid-template-rows, visibility
	transition-duration: var(--spectrum-animation-duration-300), 0s
	transition-timing-function: cubic-bezier(0.45, 0, 0.4, 1), linear
	transition-delay: 0s, var(--spectrum-animation-duration-300)

global css .isn-AccordionItem-content.is-open
	grid-template-rows: 1fr
	visibility: visible
	transition-delay: 0s, 0s

# The row is the thing with the height, so what is in it has to be allowed to be shorter than
# its own content while the slide is running. Its padding slides with it: padding is outside
# the row's height, so a shut section kept Spectrum's padding and stood 24px tall with nothing
# in it.
global css .isn-AccordionItem-content > .spectrum-Accordion-itemContent
	overflow: hidden
	min-block-size: 0
	padding-block: 0
	transition-property: padding-block
	transition-duration: var(--spectrum-animation-duration-300)
	transition-timing-function: cubic-bezier(0.45, 0, 0.4, 1)

global css .isn-AccordionItem-content.is-open > .spectrum-Accordion-itemContent
	padding-block: var(--mod-accordion-item-content-area-top-to-content, var(--spectrum-accordion-item-content-area-top-to-content)) var(--mod-accordion-item-content-area-bottom-to-content, var(--spectrum-accordion-item-content-area-bottom-to-content))

# Spectrum draws the content only when the section is open; with the slide, the wrapper is
# what says so, and the content inside is always drawn.
global css .isn-AccordionItem-content > .spectrum-Accordion-itemContent
	display: block

# For anyone who asked for less movement, a section still opens and shuts — it just does it at
# once, with no slide to follow.
global css @media(prefers-reduced-motion: reduce)
	.isn-AccordionItem-content
		transition-duration: 0s, 0s
		transition-delay: 0s, 0s

	.isn-AccordionItem-content > .spectrum-Accordion-itemContent
		transition-duration: 0s

# The whole accordion can be taken out of use at once, section by section.
global css .isn-Accordion.is-disabled .spectrum-Accordion-itemHeader
	pointer-events: none
	opacity: 0.4

# Spectrum greys a disabled section's words to gray-400, which reads at about 2:1 against the
# page — under the 4.5:1 a person needs to make it out. gray-600 is the same grey family at a
# contrast that passes, and is what the field label uses when it is turned off.
global css .isn-Accordion.is-disabled .spectrum-Accordion-itemContent
	color: var(--spectrum-gray-600)

# ==== Mod hooks read by this file (generated by `bun run styles`) ====
#
# Spectrum's --mod-* custom properties are override hooks: nothing declares them, so every
# read here falls through to the --spectrum-* token behind it until an app — or the docs Mods
# panel, which sets them on the wrapper — gives one a value on the element or an ancestor.
# Declaring them here with a value of their own would shadow those overrides, so this is a
# list of what the file reads, not a declaration of it.
#
# Its own:
#   --mod-accordion-background-color-default
#   --mod-accordion-background-color-down
#   --mod-accordion-background-color-hover
#   --mod-accordion-background-color-key-focus
#   --mod-accordion-component-edge-to-text
#   --mod-accordion-corner-radius
#   --mod-accordion-disclosure-indicator-height
#   --mod-accordion-disclosure-indicator-to-text-space
#   --mod-accordion-divider-color
#   --mod-accordion-divider-thickness
#   --mod-accordion-edge-to-disclosure-indicator-space
#   --mod-accordion-edge-to-text-space
#   --mod-accordion-focus-indicator-color
#   --mod-accordion-focus-indicator-gap
#   --mod-accordion-focus-indicator-thickness
#   --mod-accordion-item-content-area-bottom-to-content
#   --mod-accordion-item-content-area-top-to-content
#   --mod-accordion-item-content-color
#   --mod-accordion-item-content-disabled-color
#   --mod-accordion-item-content-font
#   --mod-accordion-item-content-font-size
#   --mod-accordion-item-content-font-style
#   --mod-accordion-item-content-font-weight
#   --mod-accordion-item-content-line-height
#   --mod-accordion-item-header-bottom-to-text-space
#   --mod-accordion-item-header-color-default
#   --mod-accordion-item-header-color-down
#   --mod-accordion-item-header-color-hover
#   --mod-accordion-item-header-color-key-focus
#   --mod-accordion-item-header-disabled-color
#   --mod-accordion-item-header-font
#   --mod-accordion-item-header-font-size
#   --mod-accordion-item-header-font-style
#   --mod-accordion-item-header-font-weight
#   --mod-accordion-item-header-line-height
#   --mod-accordion-item-header-top-to-text-space
#   --mod-accordion-item-height
#   --mod-accordion-item-width
#   --mod-accordion-min-block-size
