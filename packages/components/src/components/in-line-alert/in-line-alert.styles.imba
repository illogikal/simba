# Spectrum in line alert
#
# Copied from @spectrum-css/inlinealert@10.2.0 (dist/index.css) and converted
# to Imba css by tools/spectrum-to-imba.ts. Regenerate with `bun run styles` after
# updating the package instead of editing this part. A component's own rules go in the
# "# ==== Local styles" section at the end, if the file has one: regenerating keeps it.
#
# Copyright Adobe. Licensed under the Apache License, Version 2.0
# <http://www.apache.org/licenses/LICENSE-2.0>. Distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND.

# ---- @spectrum-css/inlinealert/dist/index.css

global css .spectrum-InLineAlert
	--spectrum-inlinealert-heading-font-family: var(--spectrum-sans-font-family-stack)
	--spectrum-inlinealert-heading-font-weight: var(--spectrum-heading-sans-serif-font-weight)
	--spectrum-inlinealert-heading-font-style: var(--spectrum-heading-sans-serif-font-style)
	--spectrum-inlinealert-heading-font-size: var(--spectrum-heading-size-xxs)
	--spectrum-inlinealert-heading-line-height: var(--spectrum-heading-line-height)
	--spectrum-inlinealert-content-font-family: var(--spectrum-sans-font-family-stack)
	--spectrum-inlinealert-content-font-weight: var(--spectrum-body-sans-serif-font-weight)
	--spectrum-inlinealert-content-font-style: var(--spectrum-body-sans-serif-font-style)
	--spectrum-inlinealert-content-font-size: var(--spectrum-body-size-s)
	--spectrum-inlinealert-content-line-height: var(--spectrum-body-line-height)
	--spectrum-inlinealert-border-width: var(--spectrum-border-width-200)
	--spectrum-inlinealert-border-radius: var(--spectrum-corner-radius-100)
	--spectrum-inlinealert-icon-size: var(--spectrum-workflow-icon-size-100)
	--spectrum-inlinealert-min-inline-size: var(--spectrum-in-line-alert-minimum-width)
	--spectrum-inlinealert-header-min-block-size: var(--spectrum-component-height-50)
	--spectrum-inlinealert-spacing-edge-to-text: var(--spectrum-spacing-400)
	--spectrum-inlinealert-spacing-header-to-icon: var(--spectrum-spacing-400)
	--spectrum-inlinealert-spacing-header-content-button: var(--spectrum-spacing-300)
	--spectrum-inlinealert-background-color: var(--spectrum-background-layer-2-color)
	--spectrum-inlinealert-border-and-icon-color: var(--spectrum-neutral-visual-color)
	--spectrum-inlinealert-header-color: var(--spectrum-heading-color)
	--spectrum-inlinealert-content-color: var(--spectrum-body-color)
	--spectrum-inlinealert-border-and-icon-color-info: var(--spectrum-informative-visual-color)
	--spectrum-inlinealert-border-and-icon-color-positive: var(--spectrum-positive-visual-color)
	--spectrum-inlinealert-border-and-icon-color-notice: var(--spectrum-notice-visual-color)
	--spectrum-inlinealert-border-and-icon-color-negative: var(--spectrum-negative-visual-color)
	position: relative
	display: inline-block
	box-sizing: border-box
	min-inline-size: var(--mod-inlinealert-min-inline-size, var(--spectrum-inlinealert-min-inline-size))
	padding-block: var(--mod-inlinealert-spacing-edge-to-text, var(--spectrum-inlinealert-spacing-edge-to-text))
	padding-inline: var(--mod-inlinealert-spacing-edge-to-text, var(--spectrum-inlinealert-spacing-edge-to-text))
	border-block-width: var(--mod-inlinealert-border-width, var(--spectrum-inlinealert-border-width))
	border-inline-width: var(--mod-inlinealert-border-width, var(--spectrum-inlinealert-border-width))
	border-style: solid
	border-radius: var(--mod-inlinealert-border-radius, var(--spectrum-inlinealert-border-radius))
	background-color: var(--highcontrast-inlinealert-background-color, var(--mod-inlinealert-background-color, var(--spectrum-inlinealert-background-color)))
	border-color: var(--highcontrast-inlinealert-border-and-icon-color, var(--mod-inlinealert-border-and-icon-color, var(--spectrum-inlinealert-border-and-icon-color)))

global css @media(forced-colors: active)
	.spectrum-InLineAlert
		--highcontrast-inlinealert-background-color: Background
		--highcontrast-inlinealert-header-color: CanvasText
		--highcontrast-inlinealert-content-color: CanvasText
		--highcontrast-inlinealert-border-and-icon-color: ButtonBorder

global css .spectrum-InLineAlert-icon
	inline-size: var(--mod-inlinealert-icon-size, var(--spectrum-inlinealert-icon-size))
	block-size: var(--mod-inlinealert-icon-size, var(--spectrum-inlinealert-icon-size))

global css .spectrum-InLineAlert-header
	display: flex
	align-items: center
	justify-content: space-between
	gap: var(--mod-inlinealert-spacing-header-to-icon, var(--spectrum-inlinealert-spacing-header-to-icon))
	font-weight: var(--mod-inlinealert-heading-font-weight, var(--spectrum-inlinealert-heading-font-weight))
	font-family: var(--mod-inlinealert-heading-font-family, var(--spectrum-inlinealert-heading-font-family))
	font-style: var(--mod-inlinealert-heading-font-style, var(--spectrum-inlinealert-heading-font-style))
	font-size: var(--mod-inlinealert-heading-font-size, var(--spectrum-inlinealert-heading-font-size))
	line-height: var(--mod-inlinealert-heading-line-height, var(--spectrum-inlinealert-heading-line-height))
	text-transform: none
	min-block-size: var(--mod-inlinealert-header-min-block-size, var(--spectrum-inlinealert-header-min-block-size))
	color: var(--highcontrast-inlinealert-header-color, var(--mod-inlinealert-header-color, var(--spectrum-inlinealert-header-color)))

global css .spectrum-InLineAlert-content
	display: block
	margin-block-end: 0
	margin-inline-start: 0
	margin-inline-end: 0
	padding: 0
	overflow-wrap: break-word
	font-weight: var(--mod-inlinealert-content-font-weight, var(--spectrum-inlinealert-content-font-weight))
	font-family: var(--mod-inlinealert-content-font-family, var(--spectrum-inlinealert-content-font-family))
	font-style: var(--mod-inlinealert-content-font-style, var(--spectrum-inlinealert-content-font-style))
	font-size: var(--mod-inlinealert-content-font-size, var(--spectrum-inlinealert-content-font-size))
	line-height: var(--mod-inlinealert-content-line-height, var(--spectrum-inlinealert-content-line-height))
	color: var(--highcontrast-inlinealert-content-color, var(--mod-inlinealert-content-color, var(--spectrum-inlinealert-content-color)))

global css .spectrum-InLineAlert-content, .spectrum-InLineAlert-footer
	margin-block-start: var(--mod-inlinealert-spacing-header-content-button, var(--spectrum-inlinealert-spacing-header-content-button))

global css .spectrum-InLineAlert-footer
	display: flex
	justify-content: flex-end

global css .spectrum-InLineAlert-footer@empty
	display: none

global css .spectrum-InLineAlert--info
	border-color: var(--highcontrast-inlinealert-border-and-icon-color, var(--mod-inlinealert-border-and-icon-color-info, var(--spectrum-inlinealert-border-and-icon-color-info)))

global css .spectrum-InLineAlert--info .spectrum-InLineAlert-icon
	color: var(--highcontrast-inlinealert-border-and-icon-color, var(--mod-inlinealert-border-and-icon-color-info, var(--spectrum-inlinealert-border-and-icon-color-info)))

global css .spectrum-InLineAlert--notice
	border-color: var(--highcontrast-inlinealert-border-and-icon-color, var(--mod-inlinealert-border-and-icon-color-notice, var(--spectrum-inlinealert-border-and-icon-color-notice)))

global css .spectrum-InLineAlert--notice .spectrum-InLineAlert-icon
	color: var(--highcontrast-inlinealert-border-and-icon-color, var(--mod-inlinealert-border-and-icon-color-notice, var(--spectrum-inlinealert-border-and-icon-color-notice)))

global css .spectrum-InLineAlert--positive
	border-color: var(--highcontrast-inlinealert-border-and-icon-color, var(--mod-inlinealert-border-and-icon-color-positive, var(--spectrum-inlinealert-border-and-icon-color-positive)))

global css .spectrum-InLineAlert--positive .spectrum-InLineAlert-icon
	color: var(--highcontrast-inlinealert-border-and-icon-color, var(--mod-inlinealert-border-and-icon-color-positive, var(--spectrum-inlinealert-border-and-icon-color-positive)))

global css .spectrum-InLineAlert--negative
	border-color: var(--highcontrast-inlinealert-border-and-icon-color, var(--mod-inlinealert-border-and-icon-color-negative, var(--spectrum-inlinealert-border-and-icon-color-negative)))

global css .spectrum-InLineAlert--negative .spectrum-InLineAlert-icon
	color: var(--highcontrast-inlinealert-border-and-icon-color, var(--mod-inlinealert-border-and-icon-color-negative, var(--spectrum-inlinealert-border-and-icon-color-negative)))

# ==== Local styles of the InLineAlert tag (kept by `bun run styles`) ====
#
# Everything the InLineAlert adds to Spectrum. Spectrum's own rules are above.

global css .isn-InLineAlert
	display: inline-block

# ==== Mod hooks read by this file (generated by `bun run styles`) ====
#
# Spectrum's --mod-* custom properties are override hooks: nothing declares them, so every
# read here falls through to the --spectrum-* token behind it until an app — or the docs Mods
# panel, which sets them on the wrapper — gives one a value on the element or an ancestor.
# Declaring them here with a value of their own would shadow those overrides, so this is a
# list of what the file reads, not a declaration of it.
#
# Its own:
#   --mod-inlinealert-background-color
#   --mod-inlinealert-border-and-icon-color
#   --mod-inlinealert-border-and-icon-color-info
#   --mod-inlinealert-border-and-icon-color-negative
#   --mod-inlinealert-border-and-icon-color-notice
#   --mod-inlinealert-border-and-icon-color-positive
#   --mod-inlinealert-border-radius
#   --mod-inlinealert-border-width
#   --mod-inlinealert-content-color
#   --mod-inlinealert-content-font-family
#   --mod-inlinealert-content-font-size
#   --mod-inlinealert-content-font-style
#   --mod-inlinealert-content-font-weight
#   --mod-inlinealert-content-line-height
#   --mod-inlinealert-header-color
#   --mod-inlinealert-header-min-block-size
#   --mod-inlinealert-heading-font-family
#   --mod-inlinealert-heading-font-size
#   --mod-inlinealert-heading-font-style
#   --mod-inlinealert-heading-font-weight
#   --mod-inlinealert-heading-line-height
#   --mod-inlinealert-icon-size
#   --mod-inlinealert-min-inline-size
#   --mod-inlinealert-spacing-edge-to-text
#   --mod-inlinealert-spacing-header-content-button
#   --mod-inlinealert-spacing-header-to-icon
