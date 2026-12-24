# Spectrum popover
#
# Every rule this component is drawn with. It started as @spectrum-css/popover, converted to
# Imba css by tools/spectrum-to-imba.ts, and is now the component's own: the package is no
# longer read and `bun run styles` no longer rewrites this file. Edit it here.
#
# Copyright Adobe. Licensed under the Apache License, Version 2.0
# <http://www.apache.org/licenses/LICENSE-2.0>. Distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND.

# ---- @spectrum-css/popover/dist/index.css

global css .spectrum-Popover
	--spectrum-popover-border-width: var(--spectrum-border-width-100)
	pointer-events: none
	visibility: hidden
	opacity: 0
	transition-property: transform, opacity, visibility
	transition-duration: var(--mod-overlay-animation-duration, var(--spectrum-animation-duration-100, 0.13s)), var(--mod-overlay-animation-duration, var(--spectrum-animation-duration-100, 0.13s)), 0s
	transition-timing-function: ease-in-out, ease-in-out, linear
	transition-delay: 0s, 0s, var(--mod-overlay-animation-duration, var(--spectrum-animation-duration-100, 0.13s))

global css .spectrum-Popover.is-open
	pointer-events: auto
	visibility: visible
	opacity: 1
	transition-delay: var(--mod-overlay-animation-duration-opened, var(--spectrum-animation-duration-0, 0s))

global css .spectrum-Popover
	--spectrum-popover-animation-distance: var(--spectrum-spacing-100)
	--spectrum-popover-background-color: var(--spectrum-background-layer-2-color)
	--spectrum-popover-border-color: var(--spectrum-gray-400)
	--spectrum-popover-content-area-spacing-vertical: var(--spectrum-popover-top-to-content-area)
	--spectrum-popover-shadow-horizontal: var(--spectrum-drop-shadow-x)
	--spectrum-popover-shadow-vertical: var(--spectrum-drop-shadow-y)
	--spectrum-popover-shadow-blur: var(--spectrum-drop-shadow-blur)
	--spectrum-popover-shadow-color: var(--spectrum-drop-shadow-color)
	--spectrum-popover-corner-radius: var(--spectrum-corner-radius-100)
	--spectrum-popover-pointer-width: var(--spectrum-popover-tip-width)
	--spectrum-popover-pointer-height: var(--spectrum-popover-tip-height)
	--spectrum-popover-pointer-edge-offset: calc(var(--spectrum-corner-radius-100) + var(--spectrum-popover-tip-width) / 2)
	--spectrum-popover-pointer-edge-spacing: calc(var(--spectrum-popover-pointer-edge-offset) - var(--spectrum-popover-tip-width) / 2)

global css @media(forced-colors: active)
	.spectrum-Popover
		--highcontrast-popover-border-color: CanvasText

global css .spectrum-Popover
	--spectrum-popover-filter: drop-shadow(var(--mod-popover-shadow-horizontal, var(--spectrum-popover-shadow-horizontal)) var(--mod-popover-shadow-vertical, var(--spectrum-popover-shadow-vertical)) var(--mod-popover-shadow-blur, var(--spectrum-popover-shadow-blur)) var(--mod-popover-shadow-color, var(--spectrum-popover-shadow-color)))
	box-sizing: border-box
	position: absolute
	outline: none
	padding: var(--mod-popover-content-area-spacing-vertical, var(--spectrum-popover-content-area-spacing-vertical)) 0
	display: inline-flex
	flex-direction: column
	border-style: solid
	border-radius: var(--mod-popover-corner-radius, var(--spectrum-popover-corner-radius))
	border-color: var(--highcontrast-popover-border-color, var(--mod-popover-border-color, var(--spectrum-popover-border-color)))
	border-width: var(--mod-popover-border-width, var(--spectrum-popover-border-width))
	background-color: var(--mod-popover-background-color, var(--spectrum-popover-background-color))
	filter: var(--mod-popover-filter, var(--spectrum-popover-filter))

global css .spectrum-Popover.spectrum-Popover--withTip
	overflow: visible

global css .spectrum-Popover.spectrum-Popover--withTip .spectrum-Popover-tip .spectrum-Popover-tip-triangle
	stroke-linecap: square
	stroke-linejoin: miter
	fill: var(--mod-popover-background-color, var(--spectrum-popover-background-color))
	stroke: var(--highcontrast-popover-border-color, var(--mod-popover-border-color, var(--spectrum-popover-border-color)))
	stroke-width: var(--mod-popover-border-width, var(--spectrum-popover-border-width))

global css .spectrum-Popover *
	--mod-popover-filter: none

global css .spectrum-Popover--top-end.spectrum-Popover--withTip, .spectrum-Popover--top-left.spectrum-Popover--withTip, .spectrum-Popover--top-right.spectrum-Popover--withTip, .spectrum-Popover--top-start.spectrum-Popover--withTip, .spectrum-Popover--top.spectrum-Popover--withTip
	margin-block-end: calc(var(--mod-popover-pointer-height, var(--spectrum-popover-pointer-height)) - var(--mod-popover-border-width, var(--spectrum-popover-border-width)))

global css .spectrum-Popover--top-end.is-open, .spectrum-Popover--top-left.is-open, .spectrum-Popover--top-right.is-open, .spectrum-Popover--top-start.is-open, .spectrum-Popover--top.is-open
	transform: translateY(calc(var(--mod-popover-animation-distance, var(--spectrum-popover-animation-distance)) * -1)) translateZ(0)

global css .spectrum-Popover--bottom-end.spectrum-Popover--withTip, .spectrum-Popover--bottom-left.spectrum-Popover--withTip, .spectrum-Popover--bottom-right.spectrum-Popover--withTip, .spectrum-Popover--bottom-start.spectrum-Popover--withTip, .spectrum-Popover--bottom.spectrum-Popover--withTip
	margin-block-start: calc(var(--mod-popover-pointer-height, var(--spectrum-popover-pointer-height)) - var(--mod-popover-border-width, var(--spectrum-popover-border-width)))

global css .spectrum-Popover--bottom-end.is-open, .spectrum-Popover--bottom-left.is-open, .spectrum-Popover--bottom-right.is-open, .spectrum-Popover--bottom-start.is-open, .spectrum-Popover--bottom.is-open
	transform: translateY(var(--mod-popover-animation-distance, var(--spectrum-popover-animation-distance))) translateZ(0)

global css .spectrum-Popover--right-bottom.spectrum-Popover--withTip, .spectrum-Popover--right-top.spectrum-Popover--withTip, .spectrum-Popover--right.spectrum-Popover--withTip
	margin-left: calc(var(--mod-popover-pointer-width, var(--spectrum-popover-pointer-width)) - var(--mod-popover-border-width, var(--spectrum-popover-border-width)))

global css .spectrum-Popover--right-bottom.is-open, .spectrum-Popover--right-top.is-open, .spectrum-Popover--right.is-open
	transform: translateX(var(--mod-popover-animation-distance, var(--spectrum-popover-animation-distance))) translateZ(0)

global css .spectrum-Popover--left-bottom.spectrum-Popover--withTip, .spectrum-Popover--left-top.spectrum-Popover--withTip, .spectrum-Popover--left.spectrum-Popover--withTip
	margin-right: calc(var(--mod-popover-pointer-width, var(--spectrum-popover-pointer-width)) - var(--mod-popover-border-width, var(--spectrum-popover-border-width)))

global css .spectrum-Popover--left-bottom.is-open, .spectrum-Popover--left-top.is-open, .spectrum-Popover--left.is-open
	transform: translateX(calc(var(--mod-popover-animation-distance, var(--spectrum-popover-animation-distance)) * -1)) translateZ(0)

global css .spectrum-Popover--start-bottom.spectrum-Popover--withTip, .spectrum-Popover--start-top.spectrum-Popover--withTip, .spectrum-Popover--start.spectrum-Popover--withTip
	margin-inline-end: calc(var(--mod-popover-pointer-width, var(--spectrum-popover-pointer-width)) - var(--mod-popover-border-width, var(--spectrum-popover-border-width)))

global css .spectrum-Popover--start-bottom.is-open, .spectrum-Popover--start-top.is-open, .spectrum-Popover--start.is-open
	transform: translateX(calc(var(--mod-popover-animation-distance, var(--spectrum-popover-animation-distance)) * -1)) translateZ(0)

global css .spectrum-Popover--start-bottom.is-open@dir(rtl), .spectrum-Popover--start-top.is-open@dir(rtl), .spectrum-Popover--start.is-open@dir(rtl), [dir="rtl"] .spectrum-Popover--start-bottom.is-open, [dir="rtl"] .spectrum-Popover--start-top.is-open, [dir="rtl"] .spectrum-Popover--start.is-open
	transform: translateX(var(--mod-popover-animation-distance, var(--spectrum-popover-animation-distance))) translateZ(0)

global css .spectrum-Popover--end-bottom.spectrum-Popover--withTip, .spectrum-Popover--end-top.spectrum-Popover--withTip, .spectrum-Popover--end.spectrum-Popover--withTip
	margin-inline-start: calc(var(--mod-popover-pointer-width, var(--spectrum-popover-pointer-width)) - var(--mod-popover-border-width, var(--spectrum-popover-border-width)))

global css .spectrum-Popover--end-bottom.is-open, .spectrum-Popover--end-top.is-open, .spectrum-Popover--end.is-open
	transform: translateX(var(--mod-popover-animation-distance, var(--spectrum-popover-animation-distance))) translateZ(0)

global css .spectrum-Popover--end-bottom.is-open@dir(rtl), .spectrum-Popover--end-top.is-open@dir(rtl), .spectrum-Popover--end.is-open@dir(rtl), [dir="rtl"] .spectrum-Popover--end-bottom.is-open, [dir="rtl"] .spectrum-Popover--end-top.is-open, [dir="rtl"] .spectrum-Popover--end.is-open
	transform: translateX(calc(var(--mod-popover-animation-distance, var(--spectrum-popover-animation-distance)) * -1)) translateZ(0)

global css .spectrum-Popover--withTip.spectrum-Popover .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--bottom .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--bottom-end .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--bottom-left .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--bottom-right .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--bottom-start .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--top .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--top-end .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--top-left .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--top-right .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--top-start .spectrum-Popover-tip
	inline-size: var(--mod-popover-pointer-width, var(--spectrum-popover-pointer-width))
	block-size: var(--mod-popover-pointer-height, var(--spectrum-popover-pointer-height))
	position: absolute
	inset-block-start: 100%
	inset-inline: 0
	margin: auto
	transform: translate(0)

global css .spectrum-Popover--withTip.spectrum-Popover--top-left .spectrum-Popover-tip
	inset-inline: var(--mod-popover-pointer-edge-spacing, var(--spectrum-popover-pointer-edge-spacing)) auto

global css .spectrum-Popover--withTip.spectrum-Popover--top-right .spectrum-Popover-tip
	inset-inline: auto var(--mod-popover-pointer-edge-spacing, var(--spectrum-popover-pointer-edge-spacing))

global css .spectrum-Popover--withTip.spectrum-Popover--top-start .spectrum-Popover-tip
	margin-inline-start: var(--mod-popover-pointer-edge-spacing, var(--spectrum-popover-pointer-edge-spacing))

global css .spectrum-Popover--withTip.spectrum-Popover--top-end .spectrum-Popover-tip
	margin-inline-end: var(--mod-popover-pointer-edge-spacing, var(--spectrum-popover-pointer-edge-spacing))

global css .spectrum-Popover--withTip.spectrum-Popover--bottom .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--bottom-end .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--bottom-left .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--bottom-right .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--bottom-start .spectrum-Popover-tip
	inset-block: auto 100%
	transform: scaleY(-1)

global css .spectrum-Popover--withTip.spectrum-Popover--bottom-left .spectrum-Popover-tip
	inset-inline: var(--mod-popover-pointer-edge-spacing, var(--spectrum-popover-pointer-edge-spacing)) auto

global css .spectrum-Popover--withTip.spectrum-Popover--bottom-right .spectrum-Popover-tip
	inset-inline: auto var(--mod-popover-pointer-edge-spacing, var(--spectrum-popover-pointer-edge-spacing))

global css .spectrum-Popover--withTip.spectrum-Popover--bottom-start .spectrum-Popover-tip
	margin-inline-start: var(--mod-popover-pointer-edge-spacing, var(--spectrum-popover-pointer-edge-spacing))

global css .spectrum-Popover--withTip.spectrum-Popover--bottom-end .spectrum-Popover-tip
	margin-inline-end: var(--mod-popover-pointer-edge-spacing, var(--spectrum-popover-pointer-edge-spacing))

global css .spectrum-Popover--withTip.spectrum-Popover--end .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--end-bottom .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--end-top .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--left .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--left-bottom .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--left-top .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--right .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--right-bottom .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--right-top .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--start .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--start-bottom .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--start-top .spectrum-Popover-tip
	inline-size: var(--mod-popover-pointer-height, var(--spectrum-popover-pointer-height))
	block-size: var(--mod-popover-pointer-width, var(--spectrum-popover-pointer-width))
	inset-block: 0

global css .spectrum-Popover--withTip.spectrum-Popover--left .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--left-bottom .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--left-top .spectrum-Popover-tip
	left: 100%
	right: auto

global css .spectrum-Popover--withTip.spectrum-Popover--right .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--right-bottom .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--right-top .spectrum-Popover-tip
	right: 100%
	left: auto
	transform: scaleX(-1)

global css .spectrum-Popover--withTip.spectrum-Popover--end-top .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--left-top .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--right-top .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--start-top .spectrum-Popover-tip
	inset-block: var(--mod-popover-pointer-edge-spacing, var(--spectrum-popover-pointer-edge-spacing)) auto

global css .spectrum-Popover--withTip.spectrum-Popover--end-bottom .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--left-bottom .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--right-bottom .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--start-bottom .spectrum-Popover-tip
	inset-block: auto var(--mod-popover-pointer-edge-spacing, var(--spectrum-popover-pointer-edge-spacing))

global css .spectrum-Popover--withTip.spectrum-Popover--start .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--start-bottom .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--start-top .spectrum-Popover-tip
	margin-inline-start: 100%

global css .spectrum-Popover--withTip.spectrum-Popover--start .spectrum-Popover-tip@dir(rtl), .spectrum-Popover--withTip.spectrum-Popover--start-bottom .spectrum-Popover-tip@dir(rtl), .spectrum-Popover--withTip.spectrum-Popover--start-top .spectrum-Popover-tip@dir(rtl), [dir="rtl"] .spectrum-Popover--withTip.spectrum-Popover--start .spectrum-Popover-tip, [dir="rtl"] .spectrum-Popover--withTip.spectrum-Popover--start-bottom .spectrum-Popover-tip, [dir="rtl"] .spectrum-Popover--withTip.spectrum-Popover--start-top .spectrum-Popover-tip
	transform: none
	transform: scaleX(-1)

global css .spectrum-Popover--withTip.spectrum-Popover--end .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--end-bottom .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--end-top .spectrum-Popover-tip
	margin-inline-end: 100%
	transform: scaleX(-1)

global css .spectrum-Popover--withTip.spectrum-Popover--end .spectrum-Popover-tip@dir(rtl), .spectrum-Popover--withTip.spectrum-Popover--end-bottom .spectrum-Popover-tip@dir(rtl), .spectrum-Popover--withTip.spectrum-Popover--end-top .spectrum-Popover-tip@dir(rtl), [dir="rtl"] .spectrum-Popover--withTip.spectrum-Popover--end .spectrum-Popover-tip, [dir="rtl"] .spectrum-Popover--withTip.spectrum-Popover--end-bottom .spectrum-Popover-tip, [dir="rtl"] .spectrum-Popover--withTip.spectrum-Popover--end-top .spectrum-Popover-tip
	transform: scaleX(1)

# ---- @spectrum-css/popover/dist/themes/express.css

global css .spectrum.spectrum--express
	--system-popover-border-width: 0

# ---- What the Popover tag adds to the rules above ----
#
# Everything the Popover adds to Spectrum. Spectrum's own rules are above.
#
# ---------------------------------------------------------------------------------------------
# There is no `display` here, and there must not be one.
#
# The element is a native popover, and what hides a closed one is the browser's own
# `[popover]:not(:popover-open) { display: none }`. A page author's rule beats the UA's, so the
# `display: inline-block` the scaffold starts with left every closed popover drawn in the page:
# the date picker's calendar sat under its field with the field shut, and `:popover-open` read
# false while 31 days were on screen. Position, size and layout of the content belong to the
# card inside; the popover element itself is laid out by the browser.
# ---------------------------------------------------------------------------------------------

# The tag element around the popover adds nothing to the layout: the popover inside it is in
# the top layer, and the host would otherwise be an empty block in the page's flow.
global css .spectrum-Popover-host
	display: contents

# Spectrum draws the card `position: absolute`, which is how a popover used to be placed
# against its trigger. Here the popup element is what gets placed, and an absolutely positioned
# only child gives its parent no size at all: the popover opened as an empty 8px square with
# the card hanging out of it. `relative` puts it back in the flow — and keeps the tip, which
# Spectrum positions against the card, anchored to it.
#
# The second selector is for a component that writes its own card instead of taking this one
# (`card: no` — the color, spacing and font fields all do). Without it the wrapper still
# collapsed for those three, and the damage is quieter than an 8px square: `placePopover`
# measures the wrapper to decide whether the list fits below, so with no height to measure it
# flipped on the anchor's position alone and then placed the card's *top* where its bottom
# belonged. On a 420px-tall viewport that left 2 of 12 rows on screen.
global css .spectrum-Popover-card, .spectrum-Popup > .spectrum-Popover
	position: relative
	max-inline-size: 100%

# Beside its anchor, a tipped card makes room for its tip by the tip's *width* (16px), where
# above and below it uses the tip's height (8px). The sideways tip is drawn 8px wide, so the
# card sat 8px further out than its tip reached, and the tip's point stopped 16px short of the
# anchor instead of Spectrum's 8. Room for the tip that is actually there, on every side.
global css .spectrum-Popover--start-bottom.spectrum-Popover--withTip, .spectrum-Popover--start-top.spectrum-Popover--withTip, .spectrum-Popover--start.spectrum-Popover--withTip
	margin-inline-end: calc(var(--mod-popover-pointer-height, var(--spectrum-popover-pointer-height)) - var(--mod-popover-border-width, var(--spectrum-popover-border-width)))

global css .spectrum-Popover--end-bottom.spectrum-Popover--withTip, .spectrum-Popover--end-top.spectrum-Popover--withTip, .spectrum-Popover--end.spectrum-Popover--withTip
	margin-inline-start: calc(var(--mod-popover-pointer-height, var(--spectrum-popover-pointer-height)) - var(--mod-popover-border-width, var(--spectrum-popover-border-width)))

# ==== Mod hooks read by this file (generated by `bun run styles`) ====
#
# Spectrum's --mod-* custom properties are override hooks: nothing declares them, so every
# read here falls through to the --spectrum-* token behind it until an app — or the docs Mods
# panel, which sets them on the wrapper — gives one a value on the element or an ancestor.
# Declaring them here with a value of their own would shadow those overrides, so this is a
# list of what the file reads, not a declaration of it.
#
# Its own:
#   --mod-popover-animation-distance
#   --mod-popover-background-color
#   --mod-popover-border-color
#   --mod-popover-border-width
#   --mod-popover-content-area-spacing-vertical
#   --mod-popover-corner-radius
#   --mod-popover-filter
#   --mod-popover-pointer-edge-spacing
#   --mod-popover-pointer-height
#   --mod-popover-pointer-width
#   --mod-popover-shadow-blur
#   --mod-popover-shadow-color
#   --mod-popover-shadow-horizontal
#   --mod-popover-shadow-vertical
#
# Global, for a token of the same name (see theme/tokens.styles.imba):
#   --mod-overlay-animation-duration
#   --mod-overlay-animation-duration-opened
