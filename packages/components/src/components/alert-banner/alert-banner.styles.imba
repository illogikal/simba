# Spectrum alert banner
#
# Copied from @spectrum-css/alertbanner@3.2.0 (dist/index.css, dist/themes/express.css) and converted
# to Imba css by tools/spectrum-to-imba.ts. Regenerate with `bun run styles` after
# updating the package instead of editing this part. A component's own rules go in the
# "# ==== Local styles" section at the end, if the file has one: regenerating keeps it.
#
# Copyright Adobe. Licensed under the Apache License, Version 2.0
# <http://www.apache.org/licenses/LICENSE-2.0>. Distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND.

# ---- @spectrum-css/alertbanner/dist/index.css

global css .spectrum-AlertBanner
	--spectrum-alert-banner-neutral-background: var(--spectrum-neutral-subdued-background-color-default)
	--spectrum-alert-banner-min-height: var(--spectrum-alert-banner-minimum-height)
	--spectrum-alert-banner-max-inline-size: var(--spectrum-alert-banner-width)
	--spectrum-alert-banner-size: auto
	--spectrum-alert-banner-font-size: var(--spectrum-font-size-100)
	--spectrum-alert-banner-icon-size: var(--spectrum-workflow-icon-size-100)
	--spectrum-alert-banner-icon-to-text: var(--spectrum-text-to-visual-300)
	--spectrum-alert-banner-start-edge: var(--spectrum-spacing-300)
	--spectrum-alert-banner-text-to-button-horizontal: var(--spectrum-spacing-300)
	--spectrum-alert-banner-text-to-divider: var(--spectrum-spacing-300)
	--spectrum-alert-banner-top-icon: var(--spectrum-alert-banner-top-to-workflow-icon)
	--spectrum-alert-banner-top-text: var(--spectrum-alert-banner-top-to-text)
	--spectrum-alert-banner-bottom-text: var(--spectrum-alert-banner-bottom-to-text)
	--spectrum-alert-banner-informative-background: var(--spectrum-informative-background-color-default)
	--spectrum-alert-banner-negative-background: var(--spectrum-negative-background-color-default)
	--spectrum-alert-banner-font-color: var(--spectrum-white)
	--mod-divider-vertical-margin: var(--mod-alert-banner-edge-to-divider, var(--spectrum-alert-banner-edge-to-divider))
	--mod-divider-vertical-height: auto
	--mod-divider-vertical-align: stretch
	--mod-button-margin-block: var(--mod-alert-banner-edge-to-button, var(--spectrum-alert-banner-edge-to-button))
	--mod-button-margin-right: var(--mod-alert-banner-text-to-divider, var(--spectrum-alert-banner-text-to-divider))
	--mod-button-margin-left: auto
	--mod-closebutton-margin-inline: var(--mod-alert-banner-close-button-spacing, var(--spectrum-alert-banner-close-button-spacing))
	--mod-closebutton-margin-top: var(--mod-alert-banner-close-button-spacing, var(--spectrum-alert-banner-close-button-spacing))
	--mod-closebutton-align-self: flex-start
	display: none
	justify-content: space-between
	inline-size: var(--mod-alert-banner-size, var(--spectrum-alert-banner-size))
	max-inline-size: var(--mod-alert-banner-max-inline-size, var(--spectrum-alert-banner-max-inline-size))
	min-block-size: var(--mod-alert-banner-min-height, var(--spectrum-alert-banner-min-height))
	font-size: var(--mod-alert-banner-font-size, var(--spectrum-alert-banner-font-size))
	color: var(--mod-alert-banner-font-color, var(--spectrum-alert-banner-font-color))
	background-color: var(--mod-alert-banner-neutral-background, var(--spectrum-alert-banner-neutral-background))
	border: var(--highcontrast-alert-banner-border-width, 0) solid var(--highcontrast-alert-banner-border-color, rgb(0 0 0 / 0%))

global css .spectrum-AlertBanner.is-open
	display: flex

global css .spectrum-AlertBanner--info
	background-color: var(--mod-alert-banner-informative-background, var(--spectrum-alert-banner-informative-background))

global css .spectrum-AlertBanner--negative
	background-color: var(--mod-alert-banner-negative-background, var(--spectrum-alert-banner-negative-background))

global css .spectrum-AlertBanner-body
	inline-size: 100%
	display: flex
	gap: max(calc(var(--mod-alert-banner-text-to-button-vertical, var(--spectrum-alert-banner-text-to-button-vertical)) - var(--mod-alert-banner-edge-to-button, var(--spectrum-alert-banner-edge-to-button))), 0px)
	flex-wrap: wrap
	align-items: center
	margin-inline-start: var(--mod-alert-banner-start-edge, var(--spectrum-alert-banner-start-edge))

global css .spectrum-AlertBanner-content
	display: flex

global css .spectrum-AlertBanner-end
	display: flex
	align-items: center

global css .spectrum-AlertBanner-icon
	inline-size: var(--mod-alert-banner-icon-size, var(--spectrum-alert-banner-icon-size))
	block-size: var(--mod-alert-banner-icon-size, var(--spectrum-alert-banner-icon-size))
	margin-block-start: var(--mod-alert-banner-top-icon, var(--spectrum-alert-banner-top-icon))
	margin-inline-end: var(--mod-alert-banner-icon-to-text, var(--spectrum-alert-banner-icon-to-text))
	flex-shrink: 0

global css .spectrum-AlertBanner-text
	margin-block-start: var(--mod-alert-banner-top-text, var(--spectrum-alert-banner-top-text))
	margin-block-end: var(--mod-alert-banner-bottom-text, var(--spectrum-alert-banner-bottom-text))
	margin-inline-end: var(--mod-alert-banner-text-to-button-horizontal, var(--spectrum-alert-banner-text-to-button-horizontal))

global css @media(forced-colors: active)
	.spectrum-AlertBanner
		--highcontrast-alert-banner-border-color: CanvasText
		--highcontrast-alert-banner-border-width: var(--spectrum-border-width-100)

# ---- @spectrum-css/alertbanner/dist/themes/express.css

global css .spectrum.spectrum--express
	--system-alert-banner-neutral-background: var(--spectrum-neutral-background-color-default)

# ==== Local styles of the AlertBanner tag (kept by `bun run styles`) ====
#
# Everything the AlertBanner adds to Spectrum. Spectrum's own rules are above.

# the tag's own element stays out of the layout; Spectrum's bar is the block
global css .spectrum-AlertBanner-host
	display: contents

# simba's two extra variants, on Spectrum's positive and notice background colors
global css .spectrum-AlertBanner--positive
	background-color: var(--mod-alert-banner-positive-background, var(--spectrum-positive-background-color-default))

global css .spectrum-AlertBanner--warning
	background-color: var(--mod-alert-banner-warning-background, var(--spectrum-notice-background-color-default))

# The notice background is a light orange in both themes, made for dark text: black words and
# a black mark (8:1 light, 6:1 dark, where white would be 2.6:1).
global css .spectrum-AlertBanner--onLight
	--spectrum-alert-banner-font-color: var(--spectrum-black)

# The outline button is Button's, told what to look like here through its own hooks, the way
# Spectrum's banner already sets `--mod-button-margin-block` on it. Each goes through a banner
# hook first, so a page can still restyle it. Words and edge are solid white, or black on the
# orange warning: the static buttons draw them at 85%, which on the green and red banners is
# just under 4.5:1.
global css .spectrum-AlertBanner
	--spectrum-alert-banner-button-content-color: var(--mod-alert-banner-button-content-color, var(--spectrum-white))
	--mod-button-content-color-default: var(--spectrum-alert-banner-button-content-color)
	--mod-button-content-color-hover: var(--spectrum-alert-banner-button-content-color)
	--mod-button-content-color-down: var(--spectrum-alert-banner-button-content-color)
	--mod-button-content-color-focus: var(--spectrum-alert-banner-button-content-color)
	--mod-button-border-color-default: var(--mod-alert-banner-button-border-color, var(--spectrum-alert-banner-button-content-color))

global css .spectrum-AlertBanner--onLight
	--spectrum-alert-banner-button-content-color: var(--mod-alert-banner-button-content-color, var(--spectrum-black))

# Spectrum leaves the mark's color to the icon; it follows the text so it reads on every variant
global css .spectrum-AlertBanner-icon
	color: inherit
	fill: currentColor

# ==== Mod hooks read by this file (generated by `bun run styles`) ====
#
# Spectrum's --mod-* custom properties are override hooks: nothing declares them, so every
# read here falls through to the --spectrum-* token behind it until an app — or the docs Mods
# panel, which sets them on the wrapper — gives one a value on the element or an ancestor.
# Declaring them here with a value of their own would shadow those overrides, so this is a
# list of what the file reads, not a declaration of it.
#
# Its own:
#   --mod-alert-banner-bottom-text
#   --mod-alert-banner-button-border-color
#   --mod-alert-banner-button-content-color
#   --mod-alert-banner-close-button-spacing
#   --mod-alert-banner-edge-to-button
#   --mod-alert-banner-edge-to-divider
#   --mod-alert-banner-font-color
#   --mod-alert-banner-font-size
#   --mod-alert-banner-icon-size
#   --mod-alert-banner-icon-to-text
#   --mod-alert-banner-informative-background
#   --mod-alert-banner-max-inline-size
#   --mod-alert-banner-min-height
#   --mod-alert-banner-negative-background
#   --mod-alert-banner-neutral-background
#   --mod-alert-banner-positive-background
#   --mod-alert-banner-size
#   --mod-alert-banner-start-edge
#   --mod-alert-banner-text-to-button-horizontal
#   --mod-alert-banner-text-to-button-vertical
#   --mod-alert-banner-text-to-divider
#   --mod-alert-banner-top-icon
#   --mod-alert-banner-top-text
#   --mod-alert-banner-warning-background
