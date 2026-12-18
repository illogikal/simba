# Spectrum floating action button
#
# Copied from @spectrum-css/floatingactionbutton@4.2.0 (dist/index.css) and converted
# to Imba css by tools/spectrum-to-imba.ts. Regenerate with `bun run styles` after
# updating the package instead of editing this part. A component's own rules go in the
# "# ==== Local styles" section at the end, if the file has one: regenerating keeps it.
#
# Copyright Adobe. Licensed under the Apache License, Version 2.0
# <http://www.apache.org/licenses/LICENSE-2.0>. Distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND.

# ---- @spectrum-css/floatingactionbutton/dist/index.css

global css @media(forced-colors: active)
	.spectrum-FloatingActionButton
		--highcontrast-floating-action-button-background-color: ButtonText
		--highcontrast-floating-action-button-background-color-hover: Highlight
		--highcontrast-floating-action-button-background-color-down: Highlight
		--highcontrast-floating-action-button-background-color-key-focus: Highlight
		--highcontrast-floating-action-button-icon-color: ButtonFace
		--highcontrast-floating-action-button-icon-color-hover: ButtonFace
		--highcontrast-floating-action-button-icon-color-down: ButtonFace
		--highcontrast-floating-action-button-icon-color-key-focus: ButtonFace
	.spectrum-FloatingActionButton@after
		forced-color-adjust: none

global css .spectrum-FloatingActionButton
	--spectrum-floating-action-button-size: var(--spectrum-component-height-200)
	--spectrum-floating-action-button-icon-size: var(--spectrum-workflow-icon-size-200)
	--spectrum-floating-action-button-padding: var(--spectrum-component-pill-edge-to-visual-only-200)
	--spectrum-floating-action-button-margin: var(--spectrum-spacing-200)
	--spectrum-floating-action-button-background-color: var(--spectrum-accent-background-color-default)
	--spectrum-floating-action-button-background-color-hover: var(--spectrum-accent-background-color-hover)
	--spectrum-floating-action-button-background-color-down: var(--spectrum-accent-background-color-down)
	--spectrum-floating-action-button-background-color-key-focus: var(--spectrum-accent-background-color-key-focus)
	--spectrum-floating-action-button-icon-color: var(--spectrum-white)
	--spectrum-floating-action-button-icon-color-hover: var(--spectrum-white)
	--spectrum-floating-action-button-icon-color-down: var(--spectrum-white)
	--spectrum-floating-action-button-icon-color-key-focus: var(--spectrum-white)

global css .spectrum-FloatingActionButton--secondary
	--spectrum-floating-action-button-background-color: var(--spectrum-background-layer-2-color)
	--spectrum-floating-action-button-background-color-hover: var(--spectrum-background-layer-2-color)
	--spectrum-floating-action-button-background-color-down: var(--spectrum-background-layer-2-color)
	--spectrum-floating-action-button-background-color-key-focus: var(--spectrum-background-layer-2-color)
	--spectrum-floating-action-button-icon-color: var(--spectrum-neutral-subdued-content-color-default)
	--spectrum-floating-action-button-icon-color-hover: var(--spectrum-neutral-subdued-content-color-hover)
	--spectrum-floating-action-button-icon-color-down: var(--spectrum-neutral-subdued-content-color-down)
	--spectrum-floating-action-button-icon-color-key-focus: var(--spectrum-neutral-subdued-content-color-key-focus)

global css .spectrum-FloatingActionButton
	cursor: pointer
	block-size: var(--mod-floating-action-button-size, var(--spectrum-floating-action-button-size))
	inline-size: var(--mod-floating-action-button-size, var(--spectrum-floating-action-button-size))
	border-radius: var(--mod-floating-action-button-border-radius, 50%)
	padding-inline: var(--mod-floating-action-button-padding, var(--spectrum-floating-action-button-padding))
	padding-block: var(--mod-floating-action-button-padding, var(--spectrum-floating-action-button-padding))
	margin-inline-end: var(--mod-floating-action-button-margin, var(--spectrum-floating-action-button-margin))
	margin-block-end: var(--mod-floating-action-button-margin, var(--spectrum-floating-action-button-margin))
	border: none
	box-shadow: var(--mod-floating-action-button-drop-shadow-x, var(--spectrum-drop-shadow-x)) var(--mod-floating-action-button-drop-shadow-y, var(--spectrum-floating-action-button-drop-shadow-y)) var(--mod-floating-action-button-drop-shadow-blur, var(--spectrum-floating-action-button-drop-shadow-blur)) var(--mod-floating-action-button-drop-shadow-color, var(--spectrum-floating-action-button-drop-shadow-color))
	position: relative
	background-color: var(--highcontrast-floating-action-button-background-color, var(--mod-floating-action-button-background-color, var(--spectrum-floating-action-button-background-color)))

global css @media(hover: hover)
	.spectrum-FloatingActionButton@hover
		background-color: var(--highcontrast-floating-action-button-background-color-hover, var(--mod-floating-action-button-background-color-hover, var(--spectrum-floating-action-button-background-color-hover)))
	.spectrum-FloatingActionButton@hover .spectrum-FloatingActionButton-icon
		fill: var(--highcontrast-floating-action-button-icon-color-hover, var(--mod-floating-action-button-icon-color-hover, var(--spectrum-floating-action-button-icon-color-hover)))

global css .spectrum-FloatingActionButton@active
	background-color: var(--highcontrast-floating-action-button-background-color-down, var(--mod-floating-action-button-background-color-down, var(--spectrum-floating-action-button-background-color-down)))

global css .spectrum-FloatingActionButton@active .spectrum-FloatingActionButton-icon
	fill: var(--highcontrast-floating-action-button-icon-color-down, var(--mod-floating-action-button-icon-color-down, var(--spectrum-floating-action-button-icon-color-down)))

global css .spectrum-FloatingActionButton@focus-visible
	background-color: var(--highcontrast-floating-action-button-background-color-key-focus, var(--mod-floating-action-button-background-color-key-focus, var(--spectrum-floating-action-button-background-color-key-focus)))
	outline: 0

global css .spectrum-FloatingActionButton@focus-visible .spectrum-FloatingActionButton-icon
	fill: var(--highcontrast-floating-action-button-icon-color-key-focus, var(--mod-floating-action-button-icon-color-key-focus, var(--spectrum-floating-action-button-icon-color-key-focus)))

global css .spectrum-FloatingActionButton@focus-visible@after
	position: absolute
	inset-block: 0
	inset-inline: 0
	margin: calc(var(--mod-floating-action-button-focus-ring-gap, var(--spectrum-focus-indicator-gap)) * -1)
	box-shadow: 0 0 0 var(--mod-floating-action-button-focus-ring-width, var(--spectrum-focus-indicator-thickness)) var(--mod-afloating-action-button-focus-ring-color, var(--spectrum-focus-indicator-color))
	border-radius: var(--mod-floating-action-button-border-radius, 50%)
	pointer-events: none
	content: ""

global css .spectrum-Icon.spectrum-FloatingActionButton-icon
	block-size: var(--mod-floating-action-button-icon-size, var(--spectrum-floating-action-button-icon-size))
	inline-size: var(--mod-floating-action-button-icon-size, var(--spectrum-floating-action-button-icon-size))
	fill: var(--highcontrast-floating-action-button-icon-color, var(--mod-floating-action-button-icon-color, var(--spectrum-floating-action-button-icon-color)))

# ==== Local styles of the FloatingActionButton tag (kept by `bun run styles`) ====
#
# Everything the FloatingActionButton adds to Spectrum. Spectrum's own rules are above.

global css .isn-FloatingActionButton
	display: inline-block

# The variants Spectrum does not draw. Each one sets the eight custom properties its own rules
# read — four backgrounds and four icon colours — rather than writing `background-color`
# anywhere, so hover, press and keyboard focus keep working as Spectrum wrote them.
global css .isn-FloatingActionButton--success
	--spectrum-floating-action-button-background-color: var(--spectrum-positive-background-color-default)
	--spectrum-floating-action-button-background-color-hover: var(--spectrum-positive-background-color-hover)
	--spectrum-floating-action-button-background-color-down: var(--spectrum-positive-background-color-down)
	--spectrum-floating-action-button-background-color-key-focus: var(--spectrum-positive-background-color-key-focus)

global css .isn-FloatingActionButton--danger
	--spectrum-floating-action-button-background-color: var(--spectrum-negative-background-color-default)
	--spectrum-floating-action-button-background-color-hover: var(--spectrum-negative-background-color-hover)
	--spectrum-floating-action-button-background-color-down: var(--spectrum-negative-background-color-down)
	--spectrum-floating-action-button-background-color-key-focus: var(--spectrum-negative-background-color-key-focus)

global css .isn-FloatingActionButton--warning
	--spectrum-floating-action-button-background-color: var(--spectrum-notice-background-color-default)
	--spectrum-floating-action-button-background-color-hover: var(--spectrum-notice-background-color-hover)
	--spectrum-floating-action-button-background-color-down: var(--spectrum-notice-background-color-down)
	--spectrum-floating-action-button-background-color-key-focus: var(--spectrum-notice-background-color-key-focus)

global css .isn-FloatingActionButton--info
	--spectrum-floating-action-button-background-color: var(--spectrum-informative-background-color-default)
	--spectrum-floating-action-button-background-color-hover: var(--spectrum-informative-background-color-hover)
	--spectrum-floating-action-button-background-color-down: var(--spectrum-informative-background-color-down)
	--spectrum-floating-action-button-background-color-key-focus: var(--spectrum-informative-background-color-key-focus)

# The two static ones, for a button over a photograph or a block of colour where the page's own
# colours would be lost. They are the only pair whose icon colour has to move with the
# background, since a white button with a white icon is a white circle.
global css .isn-FloatingActionButton--light
	--spectrum-floating-action-button-background-color: var(--spectrum-white)
	--spectrum-floating-action-button-background-color-hover: var(--spectrum-gray-100)
	--spectrum-floating-action-button-background-color-down: var(--spectrum-gray-200)
	--spectrum-floating-action-button-background-color-key-focus: var(--spectrum-gray-100)
	--spectrum-floating-action-button-icon-color: var(--spectrum-black)
	--spectrum-floating-action-button-icon-color-hover: var(--spectrum-black)
	--spectrum-floating-action-button-icon-color-down: var(--spectrum-black)
	--spectrum-floating-action-button-icon-color-key-focus: var(--spectrum-black)

global css .isn-FloatingActionButton--dark
	--spectrum-floating-action-button-background-color: var(--spectrum-black)
	--spectrum-floating-action-button-background-color-hover: var(--spectrum-gray-800)
	--spectrum-floating-action-button-background-color-down: var(--spectrum-gray-700)
	--spectrum-floating-action-button-background-color-key-focus: var(--spectrum-gray-800)
	--spectrum-floating-action-button-icon-color: var(--spectrum-white)
	--spectrum-floating-action-button-icon-color-hover: var(--spectrum-white)
	--spectrum-floating-action-button-icon-color-down: var(--spectrum-white)
	--spectrum-floating-action-button-icon-color-key-focus: var(--spectrum-white)

# Spectrum centres the icon with padding alone — there is no `display` on the button at all,
# so the icon sits in normal flow and lands in the middle only while the padding is exactly
# half of what is left over. That holds at Spectrum's own size and nowhere else: at S the
# icon was 9px from the top and 3px from the bottom, hanging out of its circle. Centring it
# properly costs two declarations and then no size can put it off centre again.
global css .spectrum-FloatingActionButton
	display: inline-grid
	place-items: center

# The sizes. Spectrum draws one, which is M here; the other two are the steps either side of
# it. All three numbers move together — circle, icon and the padding between them — because
# that padding is the hit area around the icon, and a size that changed two of the three
# would be the off-centre button again in a different place.
global css .isn-FloatingActionButton--sizeS
	--spectrum-floating-action-button-size: var(--spectrum-component-height-100)
	--spectrum-floating-action-button-icon-size: var(--spectrum-workflow-icon-size-100)
	--spectrum-floating-action-button-padding: var(--spectrum-component-pill-edge-to-visual-only-100)

global css .isn-FloatingActionButton--sizeL
	--spectrum-floating-action-button-size: var(--spectrum-component-height-300)
	--spectrum-floating-action-button-icon-size: var(--spectrum-workflow-icon-size-300)
	--spectrum-floating-action-button-padding: var(--spectrum-component-pill-edge-to-visual-only-300)

# Spectrum's package draws the rest, hover and press included, but says nothing about a
# disabled one: it keeps the accent background and only the icon goes pale, which reads as a
# button that works. These are the two declarations that make it look like what it is.
global css .spectrum-FloatingActionButton@disabled
	background-color: var(--mod-floating-action-button-background-color-disabled, var(--spectrum-disabled-background-color))
	box-shadow: none
	cursor: default

global css .spectrum-FloatingActionButton@disabled .spectrum-FloatingActionButton-icon
	color: var(--spectrum-disabled-content-color)

# ==== Mod hooks read by this file (generated by `bun run styles`) ====
#
# Spectrum's --mod-* custom properties are override hooks: nothing declares them, so every
# read here falls through to the --spectrum-* token behind it until an app — or the docs Mods
# panel, which sets them on the wrapper — gives one a value on the element or an ancestor.
# Declaring them here with a value of their own would shadow those overrides, so this is a
# list of what the file reads, not a declaration of it.
#
# Its own:
#   --mod-floating-action-button-background-color
#   --mod-floating-action-button-background-color-disabled
#   --mod-floating-action-button-background-color-down
#   --mod-floating-action-button-background-color-hover
#   --mod-floating-action-button-background-color-key-focus
#   --mod-floating-action-button-border-radius
#   --mod-floating-action-button-drop-shadow-blur
#   --mod-floating-action-button-drop-shadow-color
#   --mod-floating-action-button-drop-shadow-x
#   --mod-floating-action-button-drop-shadow-y
#   --mod-floating-action-button-focus-ring-gap
#   --mod-floating-action-button-focus-ring-width
#   --mod-floating-action-button-icon-color
#   --mod-floating-action-button-icon-color-down
#   --mod-floating-action-button-icon-color-hover
#   --mod-floating-action-button-icon-color-key-focus
#   --mod-floating-action-button-icon-size
#   --mod-floating-action-button-margin
#   --mod-floating-action-button-padding
#   --mod-floating-action-button-size
#
# Global, for a token of the same name (see theme/tokens.styles.imba):
#   --mod-afloating-action-button-focus-ring-color
