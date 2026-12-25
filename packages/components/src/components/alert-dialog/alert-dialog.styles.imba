# Spectrum alert dialog
#
# Copied from @spectrum-css/alertdialog@4.2.0 (dist/index.css) and converted
# to Imba css by tools/spectrum-to-imba.ts. Regenerate with `bun run styles` after
# updating the package instead of editing this part. A component's own rules go in the
# "# ==== Local styles" section at the end, if the file has one: regenerating keeps it.
#
# Copyright Adobe. Licensed under the Apache License, Version 2.0
# <http://www.apache.org/licenses/LICENSE-2.0>. Distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND.

# ---- @spectrum-css/alertdialog/dist/index.css

global css .spectrum-AlertDialog
	--spectrum-alert-dialog-min-width: var(--spectrum-alert-dialog-minimum-width)
	--spectrum-alert-dialog-max-width: var(--spectrum-alert-dialog-maximum-width)
	--spectrum-alert-dialog-icon-size: var(--spectrum-workflow-icon-size-100)
	--spectrum-alert-dialog-warning-icon-color: var(--spectrum-notice-visual-color)
	--spectrum-alert-dialog-error-icon-color: var(--spectrum-negative-visual-color)
	--spectrum-alert-dialog-title-font-family: var(--spectrum-sans-font-family-stack)
	--spectrum-alert-dialog-title-font-weight: var(--spectrum-heading-sans-serif-font-weight)
	--spectrum-alert-dialog-title-font-style: var(--spectrum-heading-sans-serif-font-style)
	--spectrum-alert-dialog-title-font-size: var(--spectrum-alert-dialog-title-size)
	--spectrum-alert-dialog-title-line-height: var(--spectrum-heading-line-height)
	--spectrum-alert-dialog-title-color: var(--spectrum-heading-color)
	--spectrum-alert-dialog-body-font-family: var(--spectrum-sans-font-family-stack)
	--spectrum-alert-dialog-body-font-weight: var(--spectrum-body-sans-serif-font-weight)
	--spectrum-alert-dialog-body-font-style: var(--spectrum-body-sans-serif-font-style)
	--spectrum-alert-dialog-body-font-size: var(--spectrum-alert-dialog-description-size)
	--spectrum-alert-dialog-body-line-height: var(--spectrum-line-height-100)
	--spectrum-alert-dialog-body-color: var(--spectrum-body-color)
	--spectrum-alert-dialog-title-to-divider: var(--spectrum-spacing-200)
	--spectrum-alert-dialog-divider-to-description: var(--spectrum-spacing-300)
	--spectrum-alert-dialog-title-to-icon: var(--spectrum-spacing-300)
	--mod-buttongroup-justify-content: flex-end
	display: flex
	box-sizing: border-box
	inline-size: fit-content
	min-inline-size: var(--mod-alert-dialog-min-width, var(--spectrum-alert-dialog-min-width))
	max-inline-size: var(--mod-alert-dialog-max-width, var(--spectrum-alert-dialog-max-width))
	max-block-size: inherit
	outline: none
	padding: var(--mod-alert-dialog-padding, var(--spectrum-alert-dialog-padding))

global css .spectrum-AlertDialog .spectrum-Icon
	inline-size: var(--mod-alert-dialog-icon-size, var(--spectrum-alert-dialog-icon-size))
	block-size: var(--mod-alert-dialog-icon-size, var(--spectrum-alert-dialog-icon-size))
	margin-inline-start: var(--mod-alert-dialog-title-to-icon, var(--spectrum-alert-dialog-title-to-icon))
	flex-shrink: 0

global css .spectrum-AlertDialog--warning
	--mod-icon-color: var(--mod-alert-dialog-warning-icon-color, var(--spectrum-alert-dialog-warning-icon-color))

global css .spectrum-AlertDialog--error
	--mod-icon-color: var(--mod-alert-dialog-error-icon-color, var(--spectrum-alert-dialog-error-icon-color))

global css .spectrum-AlertDialog-grid
	display: grid

global css .spectrum-AlertDialog-header
	display: flex
	justify-content: space-between
	align-items: baseline

global css .spectrum-AlertDialog-heading
	font-family: var(--mod-alert-dialog-title-font-family, var(--spectrum-alert-dialog-title-font-family))
	font-weight: var(--mod-alert-dialog-title-font-weight, var(--spectrum-alert-dialog-title-font-weight))
	font-style: var(--mod-alert-dialog-title-font-style, var(--spectrum-alert-dialog-title-font-style))
	font-size: var(--mod-alert-dialog-title-font-size, var(--spectrum-alert-dialog-title-font-size))
	line-height: var(--mod-alert-dialog-title-line-height, var(--spectrum-alert-dialog-title-line-height))
	color: var(--mod-alert-dialog-title-color, var(--spectrum-alert-dialog-title-color))
	margin: 0
	margin-block-end: var(--mod-alert-dialog-title-to-divider, var(--spectrum-alert-dialog-title-to-divider))

global css .spectrum-AlertDialog-content
	font-family: var(--mod-alert-dialog-body-font-family, var(--spectrum-alert-dialog-body-font-family))
	font-weight: var(--mod-alert-dialog-body-font-weight, var(--spectrum-alert-dialog-body-font-weight))
	font-style: var(--mod-alert-dialog-body-font-style, var(--spectrum-alert-dialog-body-font-style))
	font-size: var(--mod-alert-dialog-body-font-size, var(--spectrum-alert-dialog-body-font-size))
	line-height: var(--mod-alert-dialog-body-line-height, var(--spectrum-alert-dialog-body-line-height))
	color: var(--mod-alert-dialog-body-color, var(--spectrum-alert-dialog-body-color))
	margin: 0
	margin-block-start: var(--mod-alert-dialog-divider-to-description, var(--spectrum-alert-dialog-divider-to-description))
	margin-block-end: var(--mod-alert-dialog-description-to-buttons, var(--spectrum-alert-dialog-description-to-buttons))
	overflow-y: auto
	-webkit-overflow-scrolling: touch

global css @media(forced-colors: active)
	.spectrum-AlertDialog
		border: solid

# ==== Local styles of the AlertDialog tag (kept by `bun run styles`) ====
#
# Everything the AlertDialog adds to Spectrum. Spectrum's own rules are above.

# the tag's own element stays out of the layout: the dialog is in the top layer
global css .spectrum-AlertDialog-host
	display: contents

# The box is as wide as the alert dialog in it, which Spectrum gives a minimum and a maximum.
global css .spectrum-AlertDialog-panel
	inline-size: fit-content

# Spectrum lays the dialog out as a grid in one column; the divider spans it and the buttons
# sit at its end, under the words.
global css .spectrum-AlertDialog-grid
	inline-size: 100%

global css .spectrum-AlertDialog-divider
	margin: 0

# the mark beside the heading: Spectrum sizes it and gives it its color through a hook
global css .spectrum-AlertDialog .spectrum-Icon
	color: var(--mod-icon-color)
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
#   --mod-alert-dialog-body-color
#   --mod-alert-dialog-body-font-family
#   --mod-alert-dialog-body-font-size
#   --mod-alert-dialog-body-font-style
#   --mod-alert-dialog-body-font-weight
#   --mod-alert-dialog-body-line-height
#   --mod-alert-dialog-description-to-buttons
#   --mod-alert-dialog-divider-to-description
#   --mod-alert-dialog-error-icon-color
#   --mod-alert-dialog-icon-size
#   --mod-alert-dialog-max-width
#   --mod-alert-dialog-min-width
#   --mod-alert-dialog-padding
#   --mod-alert-dialog-title-color
#   --mod-alert-dialog-title-font-family
#   --mod-alert-dialog-title-font-size
#   --mod-alert-dialog-title-font-style
#   --mod-alert-dialog-title-font-weight
#   --mod-alert-dialog-title-line-height
#   --mod-alert-dialog-title-to-divider
#   --mod-alert-dialog-title-to-icon
#   --mod-alert-dialog-warning-icon-color
#
# Another component's, read through this one:
#   --mod-icon-color
