# Spectrum coach mark
#
# Copied from @spectrum-css/coachmark@9.2.0 (dist/index.css) and converted
# to Imba css by tools/spectrum-to-imba.ts. Regenerate with `bun run styles` after
# updating the package instead of editing this part. A component's own rules go in the
# "# ==== Local styles" section at the end, if the file has one: regenerating keeps it.
#
# Copyright Adobe. Licensed under the Apache License, Version 2.0
# <http://www.apache.org/licenses/LICENSE-2.0>. Distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND.

# ---- @spectrum-css/coachmark/dist/index.css

global css .spectrum-CoachMark
	--spectrum-coachmark-border-size: var(--mod-coachmark-border-size, var(--mod-popover-border-width))
	--spectrum-coachmark-border-radius: var(--mod-coachmark-border-radius, var(--mod-popover-corner-radius))
	--mod-buttongroup-justify-content: flex-end
	--mod-popover-border-width: var(--spectrum-border-width-100)
	--mod-popover-corner-radius: var(--spectrum-corner-radius-100)
	--mod-popover-content-area-spacing-vertical: 0
	--mod-button-edge-to-visual-only: 9px
	position: relative
	min-inline-size: var(--mod-coachmark-min-width, var(--spectrum-coach-mark-minimum-width))
	max-inline-size: var(--mod-coachmark-max-width, var(--spectrum-coach-mark-maximum-width))
	inline-size: var(--mod-coachmark-width, var(--spectrum-coach-mark-width))

global css .spectrum-CoachMark-image-wrapper
	block-size: var(--mod-coachmark-media-height, var(--spectrum-coach-mark-media-height))
	min-block-size: var(--mod-coachmark-media-min-height, var(--spectrum-coach-mark-media-minimum-height))
	inline-size: calc(var(--mod-coachmark-width, var(--spectrum-coach-mark-width)) - var(--spectrum-coachmark-border-size) * 2)
	object-fit: cover
	object-position: center
	border-start-start-radius: inherit
	border-start-end-radius: inherit

global css .spectrum-CoachMark-image
	display: block
	inline-size: 100%
	block-size: 100%
	object-fit: cover
	border-start-start-radius: calc(var(--spectrum-coachmark-border-radius) - var(--spectrum-coachmark-border-size))
	border-start-end-radius: calc(var(--spectrum-coachmark-border-radius) - var(--spectrum-coachmark-border-size))

global css .spectrum-CoachMark-content, .spectrum-CoachMark-footer, .spectrum-CoachMark-header
	padding-block: 0
	padding-inline: var(--mod-coachmark-padding, var(--spectrum-coach-mark-edge-to-content))

global css .spectrum-CoachMark-header
	padding-block-start: var(--mod-coachmark-padding, var(--spectrum-coach-mark-edge-to-content))
	display: flex
	justify-content: space-between
	align-items: center
	margin-block-end: var(--mod-coachmark-header-to-body, var(--spectrum-spacing-200))

global css .spectrum-CoachMark-title
	color: var(--mod-coachmark-title-color, var(--spectrum-heading-color))
	font-size: var(--mod-coachmark-title-font-size, var(--spectrum-coach-mark-title-size))
	font-weight: var(--mod-coachmark-title-text-font-weight, var(--spectrum-heading-sans-serif-font-weight))
	font-family: var(--mod-coachmark-title-font-family, var(--spectrum-sans-serif-font))
	font-style: var(--mod-coachmark-title-font-style, var(--spectrum-heading-serif-font-style))
	line-height: var(--mod-coachmark-title-text-line-height, var(--spectrum-heading-line-height))
	margin-block-end: 0

global css .spectrum-CoachMark-action-menu
	white-space: nowrap
	z-index: 1
	margin-inline-start: var(--mod-coachmark-heading-to-action-button, var(--spectrum-spacing-300))

global css .spectrum-CoachMark-menu
	display: var(--spectrum-coachmark-menu-display)

global css .spectrum-CoachMark-menu--mobile
	--spectrum-coachmark-menu-display: var(--spectrum-coachmark-menu-mobile-display)

global css .spectrum-CoachMark-content
	margin-block-end: var(--mod-coachmark-body-to-footer, var(--spectrum-spacing-300))
	color: var(--mod-coachmark-content-font-color, var(--spectrum-body-color))
	font-size: var(--mod-coachmark-content-font-size, var(--spectrum-coach-mark-body-size))
	font-weight: var(--mod-coachmark-content-font-weight, var(--spectrum-body-sans-serif-font-weight))
	font-family: var(--mod-coachmark-content-font-family, var(--spectrum-sans-serif-font))
	font-style: var(--mod-coachmark-content-font-style, var(--spectrum-body-sans-serif-font-style))
	line-height: var(--mod-coachmark-content-line-height, var(--spectrum-body-line-height))

global css .spectrum-CoachMark-footer
	display: grid
	align-items: end
	margin-block-start: 0
	padding-block-end: var(--mod-coachmark-padding, var(--spectrum-coach-mark-edge-to-content))

global css .spectrum-CoachMark-step
	justify-self: start
	margin-block-end: calc(var(--mod-coachmark-step-to-bottom, var(--spectrum-coach-mark-pagination-text-to-bottom-edge)) - var(--mod-coachmark-padding, var(--spectrum-coach-mark-edge-to-content)))
	color: var(--mod-coachmark-step-color, var(--spectrum-coach-mark-pagination-color))
	font-size: var(--mod-coachmark-step-font-size, var(--spectrum-coach-mark-pagination-body-size))
	font-weight: var(--mod-coachmark-step-text-font-weight, var(--spectrum-body-sans-serif-font-weight))
	font-family: var(--spectrum-sans-serif-font)
	font-style: var(--mod-coachmark-step-font-style, var(--spectrum-body-sans-serif-font-style))
	line-height: var(--mod-coachmark-step-text-line-height, var(--spectrum-body-line-height))
	white-space: nowrap

global css .spectrum-CoachMark-buttongroup
	display: var(--spectrum-coachmark-buttongroup-display)
	grid-column-start: 2

global css .spectrum-CoachMark-buttongroup--mobile
	--spectrum-coachmark-buttongroup-display: var(--spectrum-coachmark-buttongroup-mobile-display)
	--mod-buttongroup-spacing: var(--spectrum-spacing-100)

# ==== Local styles of the CoachMark tag (kept by `bun run styles`) ====
#
# Everything the CoachMark adds to Spectrum. Spectrum's own rules are above.

global css .isn-CoachMark
	display: inline-block

# The card Spectrum draws its coach mark inside: it sets this popover's own border width and
# corner radius for it, and expects the popover to bring the rest.
global css .isn-CoachMark-popover
	box-sizing: border-box
	background-color: var(--spectrum-background-layer-2-color)
	border: var(--mod-popover-border-width, var(--spectrum-border-width-100)) solid var(--spectrum-gray-300)
	border-radius: var(--mod-popover-corner-radius, var(--spectrum-corner-radius-100))
	box-shadow: var(--spectrum-drop-shadow-emphasized-default-x) var(--spectrum-drop-shadow-emphasized-default-y) var(--spectrum-drop-shadow-emphasized-default-blur) var(--spectrum-drop-shadow-color)
	# Shut it is out of the page: `visibility` takes it out of the tab order as well, so a
	# tour's buttons are not reachable before the tour has got to them.
	visibility: hidden
	opacity: 0
	transform: translateY(-4px)
	transition: opacity var(--spectrum-animation-duration-100) ease-out, transform var(--spectrum-animation-duration-100) ease-out, visibility 0s linear var(--spectrum-animation-duration-100)

global css .isn-CoachMark-popover.is-open
	visibility: visible
	opacity: 1
	transform: translateY(0)
	transition-delay: 0s

global css @media(prefers-reduced-motion: reduce)
	global css .isn-CoachMark-popover
		transition: none
		transform: none

# ==== Mod hooks read by this file (generated by `bun run styles`) ====
#
# Spectrum's --mod-* custom properties are override hooks: nothing declares them, so every
# read here falls through to the --spectrum-* token behind it until an app — or the docs Mods
# panel, which sets them on the wrapper — gives one a value on the element or an ancestor.
# Declaring them here with a value of their own would shadow those overrides, so this is a
# list of what the file reads, not a declaration of it.
#
# Its own:
#   --mod-coachmark-body-to-footer
#   --mod-coachmark-border-radius
#   --mod-coachmark-border-size
#   --mod-coachmark-content-font-color
#   --mod-coachmark-content-font-family
#   --mod-coachmark-content-font-size
#   --mod-coachmark-content-font-style
#   --mod-coachmark-content-font-weight
#   --mod-coachmark-content-line-height
#   --mod-coachmark-header-to-body
#   --mod-coachmark-heading-to-action-button
#   --mod-coachmark-max-width
#   --mod-coachmark-media-height
#   --mod-coachmark-media-min-height
#   --mod-coachmark-min-width
#   --mod-coachmark-padding
#   --mod-coachmark-step-color
#   --mod-coachmark-step-font-size
#   --mod-coachmark-step-font-style
#   --mod-coachmark-step-text-font-weight
#   --mod-coachmark-step-text-line-height
#   --mod-coachmark-step-to-bottom
#   --mod-coachmark-title-color
#   --mod-coachmark-title-font-family
#   --mod-coachmark-title-font-size
#   --mod-coachmark-title-font-style
#   --mod-coachmark-title-text-font-weight
#   --mod-coachmark-title-text-line-height
#   --mod-coachmark-width
#
# Another component's, read through this one:
#   --mod-popover-border-width
#   --mod-popover-corner-radius
