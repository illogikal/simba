# Spectrum illustrated message
#
# Copied from @spectrum-css/illustratedmessage@9.2.0 (dist/index.css) and converted
# to Imba css by tools/spectrum-to-imba.ts. Regenerate with `bun run styles` after
# updating the package instead of editing this part. A component's own rules go in the
# "# ==== Local styles" section at the end, if the file has one: regenerating keeps it.
#
# Copyright Adobe. Licensed under the Apache License, Version 2.0
# <http://www.apache.org/licenses/LICENSE-2.0>. Distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND.

# ---- @spectrum-css/illustratedmessage/dist/index.css

global css @media(forced-colors: active)
	.spectrum-IllustratedMessage
		--highcontrast-illustrated-message-illustration-color: CanvasText
		--highcontrast-illustrated-message-illustration-accent-color: Highlight

global css .spectrum-IllustratedMessage
	--spectrum-illustrated-message-description-max-inline-size: var(--spectrum-illustrated-message-maximum-width)
	--spectrum-illustrated-message-heading-max-inline-size: var(--spectrum-illustrated-message-maximum-width)
	--spectrum-illustrated-message-title-to-heading: var(--spectrum-spacing-400)
	--spectrum-illustrated-message-heading-to-description: var(--spectrum-spacing-75)
	--spectrum-illustrated-message-illustration-color: var(--spectrum-neutral-visual-color)
	--spectrum-illustrated-message-illustration-accent-color: var(--spectrum-accent-visual-color)
	--spectrum-illustrated-message-title-font-family: var(--spectrum-sans-font-family-stack)
	--spectrum-illustrated-message-title-font-weight: var(--spectrum-heading-sans-serif-font-weight)
	--spectrum-illustrated-message-title-font-style: var(--spectrum-heading-sans-serif-font-style)
	--spectrum-illustrated-message-title-font-size: var(--spectrum-illustrated-message-title-size)
	--spectrum-illustrated-message-title-line-height: var(--spectrum-heading-line-height)
	--spectrum-illustrated-message-title-color: var(--spectrum-heading-color)
	--spectrum-illustrated-message-description-font-family: var(--spectrum-sans-font-family-stack)
	--spectrum-illustrated-message-description-font-weight: var(--spectrum-body-sans-serif-font-weight)
	--spectrum-illustrated-message-description-font-style: var(--spectrum-body-sans-serif-font-style)
	--spectrum-illustrated-message-description-font-size: var(--spectrum-illustrated-message-body-size)
	--spectrum-illustrated-message-description-line-height: var(--spectrum-body-line-height)
	--spectrum-illustrated-message-description-color: var(--spectrum-body-color)
	block-size: 100%
	display: var(--mod-illustrated-message-display, flex)
	flex-direction: column
	align-items: center
	justify-content: center
	text-align: center
	pointer-events: var(--mod-illustrated-message-pointer-events, auto)
	max-inline-size: var(--mod-illustrated-message-content-maximum-width)

global css .spectrum-IllustratedMessage@lang(ja), .spectrum-IllustratedMessage@lang(ko), .spectrum-IllustratedMessage@lang(zh)
	--spectrum-illustrated-message-title-font-size: var(--spectrum-illustrated-message-cjk-title-size)

global css .spectrum-IllustratedMessage-illustration
	margin-block-end: var(--mod-illustrated-message-title-to-heading, var(--spectrum-illustrated-message-title-to-heading))
	color: var(--highcontrast-illustrated-message-illustration-color, var(--mod-illustrated-message-illustration-color, var(--spectrum-illustrated-message-illustration-color)))
	fill: currentColor
	stroke: currentColor

global css .spectrum-IllustratedMessage-accent
	color: var(--highcontrast-illustrated-message-illustration-accent-color, var(--mod-illustrated-message-illustration-accent-color, var(--spectrum-illustrated-message-illustration-accent-color)))
	fill: currentColor
	stroke: currentColor

global css .spectrum-IllustratedMessage-heading
	font-family: var(--mod-illustrated-message-title-font-family, var(--spectrum-illustrated-message-title-font-family))
	font-weight: var(--mod-illustrated-message-title-font-weight, var(--spectrum-illustrated-message-title-font-weight))
	font-style: var(--mod-illustrated-message-title-font-style, var(--spectrum-illustrated-message-title-font-style))
	font-size: var(--mod-illustrated-message-title-font-size, var(--spectrum-illustrated-message-title-font-size))
	line-height: var(--mod-illustrated-message-title-line-height, var(--spectrum-illustrated-message-title-line-height))
	color: var(--mod-illustrated-message-title-color, var(--spectrum-illustrated-message-title-color))
	max-inline-size: var(--mod-illustrated-message-heading-max-inline-size, var(--spectrum-illustrated-message-heading-max-inline-size))
	margin-block-start: 0
	margin-block-end: var(--mod-illustrated-message-heading-to-body, 0)

global css .spectrum-IllustratedMessage-description
	position: var(--mod-illustrated-message-description-position)
	z-index: var(--mod-illustrated-message-description-z-index)
	pointer-events: var(--mod-illustrated-message-description-pointer-events, auto)
	font-family: var(--mod-illustrated-message-description-font-family, var(--spectrum-illustrated-message-description-font-family))
	font-weight: var(--mod-illustrated-message-description-font-weight, var(--spectrum-illustrated-message-description-font-weight))
	font-style: var(--mod-illustrated-message-description-font-style, var(--spectrum-illustrated-message-description-font-style))
	font-size: var(--mod-illustrated-message-description-font-size, var(--spectrum-illustrated-message-description-font-size))
	line-height: var(--mod-illustrated-message-description-line-height, var(--spectrum-illustrated-message-description-line-height))
	color: var(--mod-illustrated-message-description-color, var(--spectrum-illustrated-message-description-color))
	max-inline-size: var(--mod-illustrated-message-description-max-inline-size, var(--spectrum-illustrated-message-description-max-inline-size))
	margin-block-start: var(--mod-illustrated-message-heading-to-description, var(--spectrum-illustrated-message-heading-to-description))
	margin-block-end: 0

# ==== Local styles of the IllustratedMessage tag (kept by `bun run styles`) ====
#
# Everything the IllustratedMessage adds to Spectrum. Spectrum's own rules are above.

# The tag is the message, so it takes Spectrum's own layout rather than wrapping it in a box
# of its own. `display` is left to Spectrum's rule above, which reads
# --mod-illustrated-message-display: a drop zone with a file on it hides its message that way,
# and a rule here would quietly win over it.
global css .isn-IllustratedMessage
	max-inline-size: 100%

# The drawing is the <svg> inside this, which carries Spectrum's illustration class itself, so
# the wrapper is not a box in the middle of the message's layout.
global css .isn-Illustration
	display: contents

# A drawing of ours is 200 by 100 and shrinks with the message rather than pushing it wider.
# Spectrum fills whatever carries its illustration class, which is this <svg> — and a fill on
# the svg itself beats the `fill='none'` written on it, so every closed shape in a line
# drawing comes out as a solid block. The lines are strokes; nothing in them is filled.
global css .isn-IllustratedMessage .spectrum-IllustratedMessage-illustration
	max-inline-size: 100%
	block-size: auto
	fill: none
	stroke: currentColor

# ==== Mod hooks read by this file (generated by `bun run styles`) ====
#
# Spectrum's --mod-* custom properties are override hooks: nothing declares them, so every
# read here falls through to the --spectrum-* token behind it until an app — or the docs Mods
# panel, which sets them on the wrapper — gives one a value on the element or an ancestor.
# Declaring them here with a value of their own would shadow those overrides, so this is a
# list of what the file reads, not a declaration of it.
#
# Its own:
#   --mod-illustrated-message-content-maximum-width
#   --mod-illustrated-message-description-color
#   --mod-illustrated-message-description-font-family
#   --mod-illustrated-message-description-font-size
#   --mod-illustrated-message-description-font-style
#   --mod-illustrated-message-description-font-weight
#   --mod-illustrated-message-description-line-height
#   --mod-illustrated-message-description-max-inline-size
#   --mod-illustrated-message-description-pointer-events
#   --mod-illustrated-message-description-position
#   --mod-illustrated-message-description-z-index
#   --mod-illustrated-message-display
#   --mod-illustrated-message-heading-max-inline-size
#   --mod-illustrated-message-heading-to-body
#   --mod-illustrated-message-heading-to-description
#   --mod-illustrated-message-illustration-accent-color
#   --mod-illustrated-message-illustration-color
#   --mod-illustrated-message-pointer-events
#   --mod-illustrated-message-title-color
#   --mod-illustrated-message-title-font-family
#   --mod-illustrated-message-title-font-size
#   --mod-illustrated-message-title-font-style
#   --mod-illustrated-message-title-font-weight
#   --mod-illustrated-message-title-line-height
#   --mod-illustrated-message-title-to-heading
